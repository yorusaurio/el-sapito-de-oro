import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

let client: SupabaseClient<Database> | undefined;

/**
 * Cliente de Supabase con la clave de servidor. Se salta RLS, por eso solo
 * existe en el servidor (`server-only`) y cada llamada filtra por recipient_id.
 */
export function supabaseAdmin(): SupabaseClient<Database> {
  if (client) return client;
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    throw new Error("Faltan SUPABASE_URL o SUPABASE_SERVICE_ROLE_KEY en las variables de entorno.");
  }
  client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return client;
}

export const MEDIA_BUCKET = process.env.SUPABASE_MEDIA_BUCKET || "sorpresas";
