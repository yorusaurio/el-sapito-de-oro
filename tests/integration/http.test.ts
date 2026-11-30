import { beforeAll, describe, expect, it } from "vitest";
import { GIFTS, SURPRISES } from "@/content";
import { isDayUnlocked } from "@/domain/calendar";
import { issueTestLink, openDeviceSession } from "./helpers";

/**
 * Pruebas contra un servidor en marcha:
 *   E2E_BASE_URL=http://localhost:3000 npm run test:integration
 * E2E_NOW indica la fecha que usa el servidor (solo cambia en desarrollo con
 * SAPITO_PREVIEW_NOW); E2E_COOKIE es el nombre de la cookie (sapito en dev).
 */
const base = process.env.E2E_BASE_URL;
const now = new Date(process.env.E2E_NOW ?? Date.now());
const cookieName = process.env.E2E_COOKIE ?? "__Host-sapito";
const gift = GIFTS[0];
const placeholderBody = "Este sobre todavía está en preparación.";

let cookie = "";

async function get(path: string, withSession = true): Promise<{ status: number; body: string; headers: Headers }> {
  const response = await fetch(`${base}${path}`, {
    headers: withSession ? { cookie } : {},
    redirect: "manual",
  });
  return { status: response.status, body: await response.text(), headers: response.headers };
}

describe.skipIf(!base)("servidor HTTP", () => {
  beforeAll(async () => {
    cookie = `${cookieName}=${await openDeviceSession(await issueTestLink())}`;
  });

  it("sin sesión, la portada solo muestra la puerta privada", async () => {
    const { body } = await get("/", false);
    expect(body).toContain("Esta carta tiene destinataria");
    expect(body).not.toContain("Abrir el calendario");
  });

  it("sin sesión, calendario y sorpresas no entregan contenido", async () => {
    for (const path of ["/calendario", "/sorpresa/1", "/sorpresa/29"]) {
      const { status, body, headers } = await get(path, false);
      const redirected = (status >= 300 && status < 400 && headers.get("location") === "/") || body.includes("__next-page-redirect");
      expect(redirected, path).toBe(true);
      expect(body).not.toContain("Para Vivi");
      expect(body).not.toContain(placeholderBody);
    }
  });

  it("con sesión, el calendario muestra solo lo desbloqueado", async () => {
    const { body } = await get("/calendario");
    expect(body).toContain("Para Vivi");
    for (const surprise of SURPRISES) {
      if (isDayUnlocked(surprise.day, now)) expect(body).toContain(surprise.title);
      else expect(body, `título del día ${surprise.day}`).not.toContain(surprise.title);
    }
  });

  it("valida en el servidor cada día: abiertos con contenido, futuros sin contenido", async () => {
    for (const day of [1, 2, 5, 6, 28, 29]) {
      const surprise = SURPRISES.find((entry) => entry.day === day)!;
      const { body } = await get(`/sorpresa/${day}`);
      if (isDayUnlocked(day, now)) {
        expect(body, `día ${day} abierto`).toContain(surprise.title);
      } else {
        expect(body, `día ${day} bloqueado`).toContain("Todavía no");
        expect(body).not.toContain(surprise.title);
        expect(body).not.toContain(placeholderBody);
      }
    }
  });

  it("rutas de días inexistentes devuelven no encontrado", async () => {
    for (const path of ["/sorpresa/0", "/sorpresa/30", "/sorpresa/abc"]) {
      const { body } = await get(path);
      expect(body, path).toContain("Aquí no hay ningún sobre");
    }
  });

  it("la ruta del QR exige sesión y respeta la fecha del regalo", async () => {
    const anonymous = await get(`/regalo/${gift.code}`, false);
    expect(anonymous.body).toContain("Este regalo es para alguien especial");
    expect(anonymous.body).not.toContain(gift.title);

    const { body } = await get(`/regalo/${gift.code}`);
    if (isDayUnlocked(gift.availableFromDay, now)) {
      expect(body).toContain(gift.title);
    } else {
      expect(body).toContain("Todavía no es momento");
      expect(body).not.toContain(gift.title);
    }

    const unknown = await get("/regalo/codigo-que-no-existe-123");
    expect(unknown.body).toContain("Este código no abre nada");
    const byId = await get(`/regalo/${gift.id}`);
    expect(byId.body).toContain("Este código no abre nada");
  });

  it("el JavaScript público no contiene contenido de sorpresas ni códigos de regalos", async () => {
    const pages = await Promise.all(["/", "/calendario", "/acceso", "/sorpresa/1"].map((path) => get(path)));
    const scripts = new Set(
      pages.flatMap(({ body }) => [...body.matchAll(/\/_next\/static\/[^"'\s]+\.js/g)].map((match) => match[0])),
    );
    expect(scripts.size).toBeGreaterThan(0);
    for (const script of scripts) {
      const source = await (await fetch(`${base}${script}`)).text();
      expect(source, script).not.toContain(placeholderBody);
      expect(source, script).not.toContain(gift.code);
      expect(source, script).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
    }
  });

  it("envía cabeceras de seguridad y bloquea la indexación", async () => {
    const { headers } = await get("/", false);
    expect(headers.get("content-security-policy")).toContain("frame-ancestors 'none'");
    expect(headers.get("x-frame-options")).toBe("DENY");
    expect(headers.get("referrer-policy")).toBe("no-referrer");
    expect(headers.get("x-robots-tag")).toContain("noindex");
    const robots = await get("/robots.txt", false);
    expect(robots.body).toContain("Disallow: /");
  });
});
