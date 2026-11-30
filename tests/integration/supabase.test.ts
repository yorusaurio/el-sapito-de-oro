import { beforeAll, describe, expect, it } from "vitest";
import { hashToken } from "@/lib/auth/tokens";
import { admin, env, issueTestLink, openDeviceSession } from "./helpers";

let recipientId: string;

beforeAll(async () => {
  const { data, error } = await admin().from("recipients").select("id").eq("slug", "vivi").single();
  if (error) throw error;
  recipientId = data.id;
});

describe("Supabase real (local)", () => {
  it("20 reclamaciones simultáneas del mismo regalo producen una sola fila", async () => {
    const giftId = `regalo-concurrente-${Date.now()}`;
    const results = await Promise.all(
      Array.from({ length: 20 }, () => admin().rpc("claim_gift", { p_recipient_id: recipientId, p_gift_id: giftId })),
    );
    expect(results.every((result) => !result.error)).toBe(true);
    const created = results.filter((result) => result.data?.[0]?.newly_claimed === true);
    expect(created).toHaveLength(1);

    const { count } = await admin().from("gift_claims").select("*", { count: "exact", head: true }).eq("gift_id", giftId);
    expect(count).toBe(1);
  });

  it("el progreso de un dispositivo se recupera desde otro con el mismo enlace", async () => {
    const link = await issueTestLink();
    const phone = await openDeviceSession(link);
    const laptop = await openDeviceSession(link);
    const surpriseId = `prueba-${Date.now()}`;

    const fromPhone = await admin().rpc("resolve_session", { p_session_hash: hashToken(phone) });
    await admin().rpc("mark_surprise_opened", {
      p_recipient_id: fromPhone.data![0].recipient_id,
      p_surprise_id: surpriseId,
    });

    const fromLaptop = await admin().rpc("resolve_session", { p_session_hash: hashToken(laptop) });
    expect(fromLaptop.data![0].recipient_id).toBe(fromPhone.data![0].recipient_id);
    const { data } = await admin()
      .from("surprise_progress")
      .select("surprise_id")
      .eq("recipient_id", fromLaptop.data![0].recipient_id)
      .eq("surprise_id", surpriseId);
    expect(data).toHaveLength(1);
  });

  it("un token de acceso inventado no abre sesión", async () => {
    await expect(openDeviceSession("A".repeat(43))).rejects.toThrow();
  });

  it("la Data API pública (clave publicable) no puede leer ni escribir nada", async () => {
    const base = `${env("SUPABASE_URL")}/rest/v1`;
    const key = env("SUPABASE_TEST_PUBLISHABLE_KEY");
    const headers = { apikey: key, "Content-Type": "application/json" };

    for (const table of ["recipients", "access_links", "sessions", "surprise_progress", "gift_claims"]) {
      const response = await fetch(`${base}/${table}?select=*`, { headers });
      expect(response.ok, `lectura de ${table}`).toBe(false);
    }
    const claim = await fetch(`${base}/rpc/claim_gift`, {
      method: "POST",
      headers,
      body: JSON.stringify({ p_recipient_id: recipientId, p_gift_id: "regalo-de-prueba" }),
    });
    expect(claim.ok).toBe(false);
    const insert = await fetch(`${base}/gift_claims`, {
      method: "POST",
      headers,
      body: JSON.stringify({ recipient_id: recipientId, gift_id: "regalo-intruso" }),
    });
    expect(insert.ok).toBe(false);
  });

  it("los archivos del bucket privado solo se leen con URL firmada", async () => {
    const storage = admin().storage.from("sorpresas");
    const path = `integracion/prueba-${Date.now()}.txt`;
    const { error } = await storage.upload(path, new Blob(["secreto"], { type: "text/plain" }));
    expect(error).toBeNull();

    try {
      const base = env("SUPABASE_URL");
      const publicUrl = await fetch(`${base}/storage/v1/object/public/sorpresas/${path}`);
      expect(publicUrl.ok).toBe(false);
      const withPublishableKey = await fetch(`${base}/storage/v1/object/sorpresas/${path}`, {
        headers: { apikey: env("SUPABASE_TEST_PUBLISHABLE_KEY") },
      });
      expect(withPublishableKey.ok).toBe(false);

      const { data } = await storage.createSignedUrl(path, 60);
      const signed = await fetch(data!.signedUrl);
      expect(signed.ok).toBe(true);
      expect(await signed.text()).toBe("secreto");
    } finally {
      await storage.remove([path]);
    }
  });
});
