import { createHash, randomBytes } from "node:crypto";

/** 32 bytes aleatorios (256 bits) en base64url: 43 caracteres. */
export function generateSecretToken(): string {
  return randomBytes(32).toString("base64url");
}

export function isWellFormedToken(value: unknown): value is string {
  return typeof value === "string" && /^[A-Za-z0-9_-]{43}$/.test(value);
}

/** Los tokens solo se guardan como hash: una filtración de la base no permite entrar. */
export function hashToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}
