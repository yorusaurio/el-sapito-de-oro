import "server-only";

import { loadGifts, loadSurprises } from "@/lib/data/catalog";
import { supabaseAdmin } from "@/lib/supabase/admin";

function fail(action: string): never {
  throw new Error(`Supabase: no se pudo ${action}.`);
}

export async function getViviRecipientId(): Promise<string> {
  const { data, error } = await supabaseAdmin().from("recipients").select("id, display_name").eq("slug", "vivi").single();
  if (error || !data) fail("encontrar a Vivi");
  return data.id;
}

export interface ProgressRow {
  surpriseId: string;
  day: number | null;
  title: string;
  firstOpenedAt: string;
  lastOpenedAt: string;
  openCount: number;
}

export interface ClaimRow {
  giftId: string;
  title: string;
  status: string;
  claimedAt: string;
}

export interface AccessLinkRow {
  id: string;
  label: string | null;
  createdAt: string;
  lastUsedAt: string | null;
  useCount: number;
  revokedAt: string | null;
  expiresAt: string | null;
}

export async function loadAdminDashboard() {
  const recipientId = await getViviRecipientId();
  const [surprises, gifts, progress, claims, links] = await Promise.all([
    loadSurprises(),
    loadGifts(),
    supabaseAdmin()
      .from("surprise_progress")
      .select("surprise_id, first_opened_at, last_opened_at, open_count")
      .eq("recipient_id", recipientId)
      .order("first_opened_at", { ascending: false }),
    supabaseAdmin()
      .from("gift_claims")
      .select("gift_id, status, claimed_at")
      .eq("recipient_id", recipientId)
      .order("claimed_at", { ascending: false }),
    supabaseAdmin()
      .from("access_links")
      .select("id, label, created_at, last_used_at, use_count, revoked_at, expires_at")
      .eq("recipient_id", recipientId)
      .order("created_at", { ascending: false }),
  ]);

  if (progress.error) fail("leer el progreso");
  if (claims.error) fail("leer reclamaciones");
  if (links.error) fail("leer enlaces");

  const opened = new Set(progress.data.map((row) => row.surprise_id));
  const placeholders = surprises.filter((s) => s.placeholder).length;
  const activeLinks = links.data.filter((link) => !link.revoked_at).length;

  return {
    surprises,
    gifts,
    openedCount: opened.size,
    placeholderCount: placeholders,
    claimedCount: claims.data.length,
    activeLinks,
    recentProgress: progress.data.slice(0, 8).map((row) => {
      const surprise = surprises.find((s) => s.id === row.surprise_id);
      return {
        surpriseId: row.surprise_id,
        day: surprise?.day ?? null,
        title: surprise?.title ?? row.surprise_id,
        firstOpenedAt: row.first_opened_at,
        lastOpenedAt: row.last_opened_at,
        openCount: row.open_count,
      } satisfies ProgressRow;
    }),
    recentClaims: claims.data.slice(0, 8).map((row) => {
      const gift = gifts.find((g) => g.id === row.gift_id);
      return {
        giftId: row.gift_id,
        title: gift?.title ?? row.gift_id,
        status: row.status,
        claimedAt: row.claimed_at,
      } satisfies ClaimRow;
    }),
  };
}

export async function loadProgressTimeline(): Promise<{ progress: ProgressRow[]; claims: ClaimRow[] }> {
  const recipientId = await getViviRecipientId();
  const [surprises, gifts, progress, claims] = await Promise.all([
    loadSurprises(),
    loadGifts(),
    supabaseAdmin()
      .from("surprise_progress")
      .select("surprise_id, first_opened_at, last_opened_at, open_count")
      .eq("recipient_id", recipientId)
      .order("first_opened_at", { ascending: false }),
    supabaseAdmin()
      .from("gift_claims")
      .select("gift_id, status, claimed_at")
      .eq("recipient_id", recipientId)
      .order("claimed_at", { ascending: false }),
  ]);
  if (progress.error) fail("leer el progreso");
  if (claims.error) fail("leer reclamaciones");

  return {
    progress: progress.data.map((row) => {
      const surprise = surprises.find((s) => s.id === row.surprise_id);
      return {
        surpriseId: row.surprise_id,
        day: surprise?.day ?? null,
        title: surprise?.title ?? row.surprise_id,
        firstOpenedAt: row.first_opened_at,
        lastOpenedAt: row.last_opened_at,
        openCount: row.open_count,
      };
    }),
    claims: claims.data.map((row) => {
      const gift = gifts.find((g) => g.id === row.gift_id);
      return {
        giftId: row.gift_id,
        title: gift?.title ?? row.gift_id,
        status: row.status,
        claimedAt: row.claimed_at,
      };
    }),
  };
}

export async function loadAccessLinks(): Promise<AccessLinkRow[]> {
  const recipientId = await getViviRecipientId();
  const { data, error } = await supabaseAdmin()
    .from("access_links")
    .select("id, label, created_at, last_used_at, use_count, revoked_at, expires_at")
    .eq("recipient_id", recipientId)
    .order("created_at", { ascending: false });
  if (error) fail("leer enlaces");
  return data.map((row) => ({
    id: row.id,
    label: row.label,
    createdAt: row.created_at,
    lastUsedAt: row.last_used_at,
    useCount: row.use_count,
    revokedAt: row.revoked_at,
    expiresAt: row.expires_at,
  }));
}

export async function issueViviAccessLink(options: {
  label?: string;
  revokeOthers?: boolean;
}): Promise<string> {
  const { generateSecretToken, hashToken } = await import("@/lib/auth/tokens");
  const token = generateSecretToken();
  const { error } = await supabaseAdmin().rpc("issue_access_link", {
    p_recipient_slug: "vivi",
    p_token_hash: hashToken(token),
    p_label: options.label,
    p_revoke_others: Boolean(options.revokeOthers),
  });
  if (error) fail("crear el enlace privado");
  return token;
}

export async function revokeViviAccess(): Promise<number> {
  const { data, error } = await supabaseAdmin().rpc("revoke_access", { p_recipient_slug: "vivi" });
  if (error) fail("revocar el acceso");
  return data ?? 0;
}

export async function updateClaimStatus(
  giftId: string,
  status: "claimed" | "redeemed" | "cancelled",
): Promise<void> {
  const recipientId = await getViviRecipientId();
  const patch =
    status === "redeemed"
      ? { status, redeemed_at: new Date().toISOString() }
      : { status, redeemed_at: null };
  const { error } = await supabaseAdmin()
    .from("gift_claims")
    .update(patch)
    .eq("recipient_id", recipientId)
    .eq("gift_id", giftId);
  if (error) fail("actualizar la reclamación");
}
