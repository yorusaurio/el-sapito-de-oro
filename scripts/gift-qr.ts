/**
 * Genera los códigos QR de los regalos definidos en Supabase (gift_definitions).
 *
 *   npm run qr
 *
 * Crea qr/<id-del-regalo>.svg y .png (carpeta ignorada por git).
 */
import { mkdir, writeFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";
import QRCode from "qrcode";
import type { Database } from "../src/lib/supabase/database.types";

const COLORS = { dark: "#500115", light: "#FFFCFA" };

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    console.error(`Falta ${name}.`);
    process.exit(1);
  }
  return value;
}

async function main() {
  const site = required("NEXT_PUBLIC_SITE_URL").replace(/\/+$/, "");
  const supabase = createClient<Database>(required("SUPABASE_URL"), required("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase
    .from("gift_definitions")
    .select("id, code, placeholder")
    .order("available_from_day", { ascending: true });
  if (error) throw error;
  if (!data.length) {
    console.log("No hay regalos en gift_definitions.");
    return;
  }

  await mkdir("qr", { recursive: true });
  for (const gift of data) {
    const url = `${site}/regalo/${gift.code}`;
    const options = { errorCorrectionLevel: "M" as const, margin: 2, color: COLORS };
    await writeFile(`qr/${gift.id}.svg`, await QRCode.toString(url, { ...options, type: "svg" }));
    await QRCode.toFile(`qr/${gift.id}.png`, url, { ...options, width: 1024 });
    console.log(`${gift.id}${gift.placeholder ? " (provisional)" : ""}\n  ${url}`);
  }
  console.log(`\n${data.length} código(s) generado(s) en ./qr`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
