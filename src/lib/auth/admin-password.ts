import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const KEYLEN = 32;
/**
 * Formato: scrypt:N:r:p:saltB64:hashB64
 * Usamos ":" (no "$") para que dotenv/Next no interprete variables en .env.
 */
const PREFIX = "scrypt";

export function hashAdminPassword(password: string): string {
  const N = 16384;
  const r = 8;
  const p = 1;
  const salt = randomBytes(16);
  const hash = scryptSync(password, salt, KEYLEN, { N, r, p });
  return [PREFIX, N, r, p, salt.toString("base64url"), hash.toString("base64url")].join(":");
}

/** Acepta el formato nuevo (":") y el antiguo ("$") por compatibilidad. */
export function verifyAdminPassword(password: string, stored: string): boolean {
  const normalized = stored.trim().replace(/^['"]|['"]$/g, "");
  const sep = normalized.includes(":") && normalized.startsWith("scrypt:") ? ":" : "$";
  const parts = normalized.split(sep);
  if (parts.length !== 6 || parts[0] !== PREFIX) return false;
  const N = Number(parts[1]);
  const r = Number(parts[2]);
  const p = Number(parts[3]);
  if (![N, r, p].every((n) => Number.isInteger(n) && n > 0)) return false;

  let salt: Buffer;
  let expected: Buffer;
  try {
    salt = Buffer.from(parts[4], "base64url");
    expected = Buffer.from(parts[5], "base64url");
  } catch {
    return false;
  }
  if (salt.length === 0 || expected.length !== KEYLEN) return false;

  const actual = scryptSync(password, salt, KEYLEN, { N, r, p });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function isAdminPasswordHash(value: string | undefined): boolean {
  if (!value) return false;
  const normalized = value.trim().replace(/^['"]|['"]$/g, "");
  return normalized.startsWith("scrypt:") || normalized.startsWith("scrypt$");
}
