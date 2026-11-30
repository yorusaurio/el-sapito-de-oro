import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { generateSecretToken, hashToken, isWellFormedToken } from "./tokens";

const SESSION_DAYS = 120;
const secureCookies = process.env.NODE_ENV === "production";

/** El prefijo __Host- obliga a Secure, Path=/ y sin Domain (solo este sitio). */
export const SESSION_COOKIE = secureCookies ? "__Host-sapito" : "sapito";

export interface Recipient {
  id: string;
  name: string;
  welcomedAt: string | null;
}

/** Destinataria de la sesión actual, o null. Se resuelve una vez por solicitud. */
export const getRecipient = cache(async (): Promise<Recipient | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!isWellFormedToken(token)) return null;

  const { data, error } = await supabaseAdmin().rpc("resolve_session", {
    p_session_hash: hashToken(token),
  });
  if (error) throw new Error("No se pudo validar la sesión.");

  const row = data?.[0];
  return row ? { id: row.recipient_id, name: row.display_name, welcomedAt: row.welcomed_at } : null;
});

export async function requireRecipient(): Promise<Recipient> {
  const recipient = await getRecipient();
  if (!recipient) redirect("/");
  return recipient;
}

/**
 * Intercambia el token del enlace privado por una sesión nueva en este
 * dispositivo. Solo puede llamarse desde una Server Action o Route Handler.
 */
export async function startSession(accessToken: string, userAgent: string | null): Promise<boolean> {
  if (!isWellFormedToken(accessToken)) return false;

  const sessionToken = generateSecretToken();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  const { data: recipientId, error } = await supabaseAdmin().rpc("open_session", {
    p_token_hash: hashToken(accessToken),
    p_session_hash: hashToken(sessionToken),
    p_expires_at: expiresAt.toISOString(),
    p_user_agent: userAgent?.slice(0, 300) ?? undefined,
  });
  if (error) throw new Error("No se pudo abrir la sesión.");
  if (!recipientId) return false;

  (await cookies()).set(SESSION_COOKIE, sessionToken, {
    httpOnly: true,
    secure: secureCookies,
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
  return true;
}
