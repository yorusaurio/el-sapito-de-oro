"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { SiteCopy } from "@/content/site";
import type { Gift, Surprise, SurpriseType } from "@/content/types";
import { isAdmin, loginAdmin, logoutAdmin, requireAdmin } from "@/lib/auth/admin-session";
import { generateSecretToken } from "@/lib/auth/tokens";
import {
  deleteGift,
  getSurpriseForDay,
  saveGift,
  saveSiteCopy,
  saveSurprise,
} from "@/lib/data/catalog";
import {
  issueViviAccessLink,
  revokeViviAccess,
  updateClaimStatus,
} from "@/lib/data/admin";
import { MEDIA_BUCKET, supabaseAdmin } from "@/lib/supabase/admin";

export async function adminLoginAction(
  _prev: { error?: string; ok?: boolean } | null,
  formData: FormData,
): Promise<{ error?: string; ok?: boolean }> {
  const password = String(formData.get("password") ?? "");
  if (!password.trim()) return { error: "Escribe la contraseña." };

  const result = await loginAdmin(password);
  if (result === "misconfigured") {
    return {
      error: "Falta ADMIN_PASSWORD_HASH en el servidor. Reinicia npm run dev tras editar .env.local.",
    };
  }
  if (result === "bad-password") return { error: "Contraseña incorrecta." };
  // Evita redirect() dentro de useActionState (a veces no aplica la cookie).
  return { ok: true };
}

export async function adminLogoutAction(): Promise<void> {
  await logoutAdmin();
  redirect("/admin/login");
}

function revalidateAdmin() {
  revalidatePath("/admin", "layout");
  revalidatePath("/calendario");
  revalidatePath("/");
}

export async function saveSurpriseAction(
  _prev: { ok?: boolean; error?: string; problems?: string[] } | null,
  formData: FormData,
): Promise<{ ok?: boolean; error?: string; problems?: string[] }> {
  await requireAdmin();

  const day = Number(formData.get("day"));
  const existing = await getSurpriseForDay(day);
  if (!existing) return { error: "No existe ese día." };

  const type = String(formData.get("type") ?? existing.type) as SurpriseType;
  const { parseSurpriseContent, parseSurpriseExtras, mergePreservedExtras } = await import(
    "@/lib/admin/surprise-form"
  );
  const parsed = parseSurpriseContent(type, formData);
  if (parsed.error) return { error: parsed.error };

  const extras = mergePreservedExtras(existing.extras, parseSurpriseExtras(type, formData));
  const surprise = {
    id: existing.id,
    day: existing.day,
    type,
    title: String(formData.get("title") ?? "").trim(),
    subtitle: String(formData.get("subtitle") ?? "").trim() || undefined,
    hint: String(formData.get("hint") ?? "").trim() || undefined,
    placeholder: formData.get("placeholder") === "on",
    content: parsed.content,
    ...(extras.length > 0 ? { extras } : {}),
  } as Surprise;

  const result = await saveSurprise(surprise);
  if (!result.ok) return { problems: result.problems };
  revalidateAdmin();
  revalidatePath(`/sorpresa/${day}`);
  return { ok: true };
}

export async function saveGiftAction(
  _prev: { ok?: boolean; error?: string; problems?: string[] } | null,
  formData: FormData,
): Promise<{ ok?: boolean; error?: string; problems?: string[] }> {
  await requireAdmin();

  const id = String(formData.get("id") ?? "")
    .trim()
    .toLowerCase();
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
    return { error: "El id debe usar minúsculas y guiones." };
  }

  let code = String(formData.get("code") ?? "").trim();
  if (!code) code = generateSecretToken().slice(0, 20);

  const description = String(formData.get("description") ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const gift: Gift = {
    id,
    code,
    kind: String(formData.get("kind") ?? "regalo") as Gift["kind"],
    title: String(formData.get("title") ?? "").trim(),
    description,
    redeem: String(formData.get("redeem") ?? "").trim() || undefined,
    availableFromDay: Number(formData.get("availableFromDay") ?? 1),
    placeholder: formData.get("placeholder") === "on",
  };

  const result = await saveGift(gift);
  if (!result.ok) return { problems: result.problems };
  revalidateAdmin();
  revalidatePath(`/regalo/${gift.code}`);
  return { ok: true };
}

export async function deleteGiftAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const result = await deleteGift(id);
  if (!result.ok) throw new Error(result.problems.join(" "));
  revalidateAdmin();
}

export async function saveSiteCopyAction(
  _prev: { ok?: boolean; error?: string } | null,
  formData: FormData,
): Promise<{ ok?: boolean; error?: string }> {
  await requireAdmin();
  const copy: SiteCopy = {
    name: String(formData.get("name") ?? "").trim(),
    welcome: {
      eyebrow: String(formData.get("welcome_eyebrow") ?? "").trim(),
      line: String(formData.get("welcome_line") ?? "").trim(),
      intro: String(formData.get("welcome_intro") ?? "").trim(),
      rhythm: String(formData.get("welcome_rhythm") ?? "").trim(),
      cta: String(formData.get("welcome_cta") ?? "").trim(),
    },
    calendar: {
      anticipation: String(formData.get("calendar_anticipation") ?? "").trim(),
      before: String(formData.get("calendar_before") ?? "").trim(),
      birthday: String(formData.get("calendar_birthday") ?? "").trim(),
      after: String(formData.get("calendar_after") ?? "").trim(),
    },
    gate: {
      title: String(formData.get("gate_title") ?? "").trim(),
      body: String(formData.get("gate_body") ?? "").trim(),
    },
  };
  if (!copy.name) return { error: "El nombre no puede estar vacío." };
  await saveSiteCopy(copy);
  revalidateAdmin();
  return { ok: true };
}

export async function createAccessLinkAction(
  _prev: { url?: string; error?: string } | null,
  formData: FormData,
): Promise<{ url?: string; error?: string }> {
  await requireAdmin();
  const label = String(formData.get("label") ?? "").trim() || undefined;
  const renew = formData.get("renew") === "on";
  const token = await issueViviAccessLink({ label, revokeOthers: renew });
  const site = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
  revalidateAdmin();
  return { url: `${site}/acceso#${token}` };
}

export async function revokeAccessAction(): Promise<void> {
  await requireAdmin();
  await revokeViviAccess();
  revalidateAdmin();
}

export async function updateClaimAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const giftId = String(formData.get("giftId") ?? "");
  const status = String(formData.get("status") ?? "") as "claimed" | "redeemed" | "cancelled";
  if (!giftId || !["claimed", "redeemed", "cancelled"].includes(status)) return;
  await updateClaimStatus(giftId, status);
  revalidateAdmin();
}

export async function uploadMediaAction(
  _prev: { path?: string; error?: string } | null,
  formData: FormData,
): Promise<{ path?: string; error?: string }> {
  await requireAdmin();
  const day = Number(formData.get("day") ?? 0);
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Elige un archivo." };
  if (!Number.isInteger(day) || day < 1 || day > 29) return { error: "Día inválido." };
  if (file.size > 40 * 1024 * 1024) return { error: "Máximo 40 MB." };

  const safeName = file.name
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  if (!safeName) return { error: "Nombre de archivo inválido." };

  const path = `dia-${String(day).padStart(2, "0")}/${Date.now()}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  const { error } = await supabaseAdmin().storage.from(MEDIA_BUCKET).upload(path, buffer, {
    contentType: file.type || "application/octet-stream",
    upsert: false,
  });
  if (error) return { error: error.message };
  revalidatePath(`/admin/sobres/${day}`);
  return { path };
}

export async function ensureAdminOrNull(): Promise<boolean> {
  return isAdmin();
}
