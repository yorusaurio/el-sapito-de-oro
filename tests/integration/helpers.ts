import { createClient } from "@supabase/supabase-js";
import { generateSecretToken, hashToken } from "@/lib/auth/tokens";
import type { Database } from "@/lib/supabase/database.types";

export function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Falta ${name} para las pruebas de integración.`);
  return value;
}

export const admin = () =>
  createClient<Database>(env("SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false },
  });

/** Simula "abrir el enlace privado en un dispositivo": devuelve el token de sesión de la cookie. */
export async function openDeviceSession(accessToken: string): Promise<string> {
  const sessionToken = generateSecretToken();
  const { data, error } = await admin().rpc("open_session", {
    p_token_hash: hashToken(accessToken),
    p_session_hash: hashToken(sessionToken),
    p_expires_at: new Date(Date.now() + 3_600_000).toISOString(),
    p_user_agent: "integration-test",
  });
  if (error || !data) throw new Error(`No se pudo abrir sesión: ${error?.message ?? "token rechazado"}`);
  return sessionToken;
}

/** Crea un enlace privado adicional (sin revocar los demás) y devuelve su token. */
export async function issueTestLink(): Promise<string> {
  const token = generateSecretToken();
  const { error } = await admin().rpc("issue_access_link", {
    p_recipient_slug: "vivi",
    p_token_hash: hashToken(token),
    p_label: "integration-test",
    p_revoke_others: false,
  });
  if (error) throw error;
  return token;
}
