/**
 * Vincula el cupón gomitas-starburst a la carta del día 1.
 *
 *   npx tsx --env-file-if-exists=.env.local scripts/link-day1-starburst.ts
 */
import { createClient } from "@supabase/supabase-js";
import type { Database, Json } from "../src/lib/supabase/database.types";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Falta ${name}`);
  return value;
}

async function main() {
  const supabase = createClient<Database>(required("SUPABASE_URL"), required("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { error: giftError } = await supabase.from("gift_definitions").upsert({
    id: "gomitas-starburst",
    code: "r03Yr_bEnA9CSIsi3bjH",
    kind: "cupon",
    title: "Gomitas Starburst",
    description: [
      "Vale por un pack de gomitas Starburst Original (7.2 oz).",
      "Esas que tanto te gustan.",
    ] as unknown as Json,
    redeem: "Muéstrale esta pantalla a Sebastián para canjearlas.",
    available_from_day: 1,
    placeholder: false,
    updated_at: new Date().toISOString(),
  });
  if (giftError) throw giftError;

  const extras = [
    {
      kind: "regalo",
      giftId: "gomitas-starburst",
      note: "Un dulce para empezar diciembre.",
    },
  ] as unknown as Json;

  const { error } = await supabase
    .from("surprise_definitions")
    .update({ extras, updated_at: new Date().toISOString() })
    .eq("id", "dia-01");
  if (error) throw error;

  console.log("OK: día 1 → gomitas-starburst");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
