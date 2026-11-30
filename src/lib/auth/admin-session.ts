import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { isAdminPasswordHash, verifyAdminPassword } from "./admin-password";
import { generateSecretToken, hashToken, isWellFormedToken } from "./tokens";

const SESSION_HOURS = 12;
const secureCookies = process.env.NODE_ENV === "production";

export const ADMIN_COOKIE = secureCookies ? "__Host-sapito-admin" : "sapito-admin";

export type AdminLoginResult = "ok" | "bad-password" | "misconfigured";

export async function loginAdmin(password: string): Promise<AdminLoginResult> {
  const stored = process.env.ADMIN_PASSWORD_HASH?.trim();
  if (!isAdminPasswordHash(stored)) return "misconfigured";

  const candidate = password.trim();
  if (!candidate || !verifyAdminPassword(candidate, stored!)) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return "bad-password";
  }

  const token = generateSecretToken();
  const expiresAt = new Date(Date.now() + SESSION_HOURS * 3_600_000);
  const jar = await cookies();
  jar.set({
    name: ADMIN_COOKIE,
    value: signAdminToken(token),
    httpOnly: true,
    secure: secureCookies,
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
  return "ok";
}

export async function logoutAdmin(): Promise<void> {
  const jar = await cookies();
  jar.set({
    name: ADMIN_COOKIE,
    value: "",
    httpOnly: true,
    secure: secureCookies,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export const isAdmin = cache(async (): Promise<boolean> => {
  const value = (await cookies()).get(ADMIN_COOKIE)?.value;
  return Boolean(value && verifyAdminToken(value));
});

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}

function signingKey(): Buffer {
  const hash = process.env.ADMIN_PASSWORD_HASH;
  if (!hash) throw new Error("Falta ADMIN_PASSWORD_HASH.");
  return Buffer.from(hashToken(hash), "hex");
}

function signAdminToken(token: string): string {
  const mac = createHmac("sha256", signingKey()).update(token).digest("base64url");
  return `${token}.${mac}`;
}

function verifyAdminToken(value: string): boolean {
  const dot = value.lastIndexOf(".");
  if (dot <= 0) return false;
  const token = value.slice(0, dot);
  const mac = value.slice(dot + 1);
  if (!isWellFormedToken(token) || !mac) return false;
  try {
    const expected = createHmac("sha256", signingKey()).update(token).digest("base64url");
    const a = Buffer.from(mac);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
  } catch {
    return false;
  }
}
