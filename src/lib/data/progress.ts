import "server-only";

import { supabaseAdmin } from "@/lib/supabase/admin";

export type ClaimStatus = "claimed" | "redeemed" | "cancelled";

export interface GiftClaim {
  status: ClaimStatus;
  claimedAt: string;
}

function fail(action: string): never {
  throw new Error(`Supabase: no se pudo ${action}.`);
}

/** Ids de sorpresas ya abiertas por la destinataria. */
export async function listOpenedSurpriseIds(recipientId: string): Promise<Set<string>> {
  const { data, error } = await supabaseAdmin()
    .from("surprise_progress")
    .select("surprise_id")
    .eq("recipient_id", recipientId);
  if (error) fail("leer el progreso");
  return new Set(data.map((row) => row.surprise_id));
}

export async function recordSurpriseOpened(recipientId: string, surpriseId: string): Promise<void> {
  const { error } = await supabaseAdmin().rpc("mark_surprise_opened", {
    p_recipient_id: recipientId,
    p_surprise_id: surpriseId,
  });
  if (error) fail("guardar la sorpresa descubierta");
}

export async function listGiftClaims(recipientId: string): Promise<Map<string, GiftClaim>> {
  const { data, error } = await supabaseAdmin()
    .from("gift_claims")
    .select("gift_id, status, claimed_at")
    .eq("recipient_id", recipientId);
  if (error) fail("leer las reclamaciones");
  return new Map(
    data.map((row) => [row.gift_id, { status: row.status as ClaimStatus, claimedAt: row.claimed_at }]),
  );
}

/** Reclamación atómica: devuelve null si el regalo ya pertenece a otra persona. */
export async function claimGiftOnce(
  recipientId: string,
  giftId: string,
): Promise<(GiftClaim & { newlyClaimed: boolean }) | null> {
  const { data, error } = await supabaseAdmin().rpc("claim_gift", {
    p_recipient_id: recipientId,
    p_gift_id: giftId,
  });
  if (error) fail("reclamar el regalo");
  const row = data?.[0];
  return row
    ? { status: row.status as ClaimStatus, claimedAt: row.claimed_at, newlyClaimed: row.newly_claimed }
    : null;
}

export async function markWelcomed(recipientId: string): Promise<void> {
  const { error } = await supabaseAdmin().rpc("mark_welcomed", { p_recipient_id: recipientId });
  if (error) fail("guardar la bienvenida");
}
