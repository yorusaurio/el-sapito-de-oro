/**
 * Genera el hash scrypt de la contraseña de administración.
 *
 *   npm run admin:hash -- "tu-contraseña"
 *
 * Copia el resultado a ADMIN_PASSWORD_HASH en .env.local / Netlify.
 */
import { hashAdminPassword } from "../src/lib/auth/admin-password";

const password = process.argv[2];
if (!password) {
  console.error('Uso: npm run admin:hash -- "tu-contraseña"');
  process.exit(1);
}

console.log("\nADMIN_PASSWORD_HASH=" + hashAdminPassword(password) + "\n");
