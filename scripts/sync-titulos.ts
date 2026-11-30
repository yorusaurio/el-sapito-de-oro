/**
 * Actualiza en Supabase los títulos y letras preliminares del acróstico.
 * No toca el cuerpo de las cartas ni los ids.
 *
 *   npx tsx --env-file-if-exists=.env.local scripts/sync-titulos.ts
 */
import { createClient } from "@supabase/supabase-js";
import { TITULOS_PRELIMINARES } from "../src/content/surprises/titulos";
import type { Database } from "../src/lib/supabase/database.types";

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    console.error(`Falta ${name}.`);
    process.exit(1);
  }
  return value;
}

async function main() {
  const supabase = createClient<Database>(required("SUPABASE_URL"), required("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  for (const entry of TITULOS_PRELIMINARES) {
    const id = entry.day === 29 ? "dia-29-final" : `dia-${String(entry.day).padStart(2, "0")}`;
    const { error } = await supabase
      .from("surprise_definitions")
      .update({
        title: entry.title,
        hint: entry.letter,
        subtitle: "Contenido provisional",
        updated_at: new Date().toISOString(),
      })
      .eq("id", id);
    if (error) throw error;
    console.log(`${entry.day} · ${entry.letter} · ${entry.title}`);
  }
  console.log(`\n${TITULOS_PRELIMINARES.length} títulos sincronizados.`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
