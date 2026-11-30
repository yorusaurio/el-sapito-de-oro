/**
 * Gestión del enlace privado de Vivi.
 *
 *   npm run enlace -- nuevo                       crea un enlace adicional
 *   npm run enlace -- nuevo --renovar             crea uno nuevo y revoca los anteriores (y sus sesiones)
 *   npm run enlace -- nuevo --etiqueta "iPhone"   añade una etiqueta descriptiva
 *   npm run enlace -- revocar                     revoca todos los enlaces y cierra todas las sesiones
 *
 * Necesita SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY y NEXT_PUBLIC_SITE_URL
 * (en .env.local o en el entorno). El token se muestra una sola vez: en la base
 * de datos solo queda su hash.
 */
import { createClient } from "@supabase/supabase-js";
import { generateSecretToken, hashToken } from "../src/lib/auth/tokens";
import type { Database } from "../src/lib/supabase/database.types";

const RECIPIENT = "vivi";

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    console.error(`Falta la variable de entorno ${name}.`);
    process.exit(1);
  }
  return value;
}

function option(args: string[], flag: string): string | undefined {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
}

async function main() {
  const [command, ...args] = process.argv.slice(2);
  const supabase = createClient<Database>(required("SUPABASE_URL"), required("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  if (command === "nuevo") {
    const site = required("NEXT_PUBLIC_SITE_URL").replace(/\/+$/, "");
    const renew = args.includes("--renovar");
    const token = generateSecretToken();
    const { error } = await supabase.rpc("issue_access_link", {
      p_recipient_slug: RECIPIENT,
      p_token_hash: hashToken(token),
      p_label: option(args, "--etiqueta"),
      p_revoke_others: renew,
    });
    if (error) throw error;

    console.log(renew ? "\nEnlace renovado. Los anteriores y sus sesiones quedaron revocados." : "\nEnlace creado.");
    console.log("Guárdalo en un lugar seguro: no se puede volver a mostrar.\n");
    console.log(`  ${site}/acceso#${token}\n`);
    return;
  }

  if (command === "revocar") {
    const { data, error } = await supabase.rpc("revoke_access", { p_recipient_slug: RECIPIENT });
    if (error) throw error;
    console.log(`\nTodos los enlaces quedaron revocados y se cerraron ${data} sesiones.\n`);
    return;
  }

  console.log('Uso: npm run enlace -- nuevo [--renovar] [--etiqueta "texto"]  |  npm run enlace -- revocar');
  process.exit(1);
}

main().catch((error: unknown) => {
  console.error("No se pudo completar la operación:", error instanceof Error ? error.message : error);
  process.exit(1);
});
