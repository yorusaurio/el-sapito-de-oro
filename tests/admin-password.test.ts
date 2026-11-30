import { describe, expect, it } from "vitest";
import { hashAdminPassword, verifyAdminPassword } from "@/lib/auth/admin-password";

describe("ADMIN_PASSWORD_HASH", () => {
  it("verifica la contraseña correcta y rechaza la incorrecta", () => {
    const hash = hashAdminPassword("sapito-secreto");
    expect(hash.startsWith("scrypt:")).toBe(true);
    expect(verifyAdminPassword("sapito-secreto", hash)).toBe(true);
    expect(verifyAdminPassword("otra", hash)).toBe(false);
    expect(verifyAdminPassword("sapito-secreto", "basura")).toBe(false);
  });

  it("sigue aceptando el formato antiguo con $", () => {
    const legacy =
      "scrypt$16384$8$1$donMlm9eNg-L98MvxKA9GQ$Oh3YvZ_VSvMpkOWCES4abB_CF_siLLaz_W8iJL3UiZ4";
    expect(verifyAdminPassword("sapito-admin-local", legacy)).toBe(true);
  });
});
