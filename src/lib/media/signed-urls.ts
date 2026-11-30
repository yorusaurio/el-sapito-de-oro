import "server-only";

import { MEDIA_BUCKET, supabaseAdmin } from "@/lib/supabase/admin";

/** Duración de las URLs firmadas: suficiente para ver un video largo sin dejar enlaces eternos. */
export const SIGNED_URL_TTL_SECONDS = 60 * 60 * 3;

/**
 * Firma en una sola solicitud todas las rutas de un día ya desbloqueado.
 * Las rutas que no existen en el bucket se devuelven sin URL (la interfaz
 * mostrará que el recuerdo aún se está preparando).
 */
export async function signMediaPaths(paths: readonly string[]): Promise<Map<string, string>> {
  const unique = [...new Set(paths)];
  if (unique.length === 0) return new Map();

  const { data, error } = await supabaseAdmin()
    .storage.from(MEDIA_BUCKET)
    .createSignedUrls(unique, SIGNED_URL_TTL_SECONDS);
  if (error || !data) return new Map();

  const urls = new Map<string, string>();
  for (const entry of data) {
    if (entry.path && entry.signedUrl && !entry.error) urls.set(entry.path, entry.signedUrl);
  }
  return urls;
}
