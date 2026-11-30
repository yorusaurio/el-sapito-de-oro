"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { resolveGiftAccess, resolveSurpriseAccess } from "@/domain/access";
import type { GiftClaimView } from "@/domain/views";
import { getRecipient, startSession } from "@/lib/auth/session";
import { loadGifts, loadSurprises } from "@/lib/data/catalog";
import { claimGiftOnce, markWelcomed, recordSurpriseOpened } from "@/lib/data/progress";
import { currentInstant } from "@/lib/time";

function revalidateGiftSurfaces(day?: number) {
  try {
    revalidatePath("/calendario");
    revalidatePath("/cupones");
    revalidatePath("/regalo", "layout");
    if (typeof day === "number") revalidatePath(`/sorpresa/${day}`);
  } catch {
    // Fuera de una request de Next (p. ej. tests unitarios) no hay store de cache.
  }
}

/** Intercambia el token del enlace privado por una cookie de sesión HttpOnly. */
export async function openPrivateLink(token: unknown): Promise<{ ok: boolean }> {
  if (typeof token !== "string") return { ok: false };
  const userAgent = (await headers()).get("user-agent");
  return { ok: await startSession(token, userAgent) };
}

export async function enterCalendar(): Promise<void> {
  const recipient = await getRecipient();
  if (!recipient) redirect("/");
  await markWelcomed(recipient.id);
  redirect("/calendario");
}

/** Registra una sorpresa como descubierta, solo si su día ya se desbloqueó. */
export async function markSurpriseOpened(day: unknown): Promise<{ ok: boolean }> {
  const recipient = await getRecipient();
  if (!recipient || typeof day !== "number") return { ok: false };
  const surprises = await loadSurprises();
  const access = resolveSurpriseAccess(day, currentInstant(), surprises);
  if (access.status !== "open") return { ok: false };
  await recordSurpriseOpened(recipient.id, access.surprise.id);
  revalidateGiftSurfaces(day);
  return { ok: true };
}

export type ClaimResult =
  | { status: "claimed"; claim: GiftClaimView; newlyClaimed: boolean }
  | { status: "unavailable" }
  | { status: "unauthorized" };

/** Reclama un regalo. La base de datos garantiza una sola reclamación por regalo. */
export async function claimGift(code: unknown): Promise<ClaimResult> {
  const recipient = await getRecipient();
  if (!recipient) return { status: "unauthorized" };
  if (typeof code !== "string") return { status: "unavailable" };

  const gifts = await loadGifts();
  const access = resolveGiftAccess(code, currentInstant(), gifts);
  if (access.status !== "open") return { status: "unavailable" };

  const claim = await claimGiftOnce(recipient.id, access.gift.id);
  if (!claim) return { status: "unavailable" };
  revalidateGiftSurfaces(access.gift.availableFromDay);
  return {
    status: "claimed",
    claim: { status: claim.status, claimedAt: claim.claimedAt },
    newlyClaimed: claim.newlyClaimed,
  };
}
