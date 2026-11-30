import { describe, expect, it } from "vitest";
import { GIFTS, SURPRISES } from "@/content";
import type { Gift } from "@/content/types";
import { buildCalendarDays, resolveGiftAccess, resolveSurpriseAccess } from "@/domain/access";

const lima = (iso: string) => new Date(`${iso}-05:00`);

describe("vista del calendario", () => {
  it("no revela nada de los días bloqueados", () => {
    const days = buildCalendarDays(lima("2026-12-03T12:00:00"), SURPRISES, new Set());
    const locked = days.filter((day) => day.state === "locked");
    expect(locked).toHaveLength(26);
    for (const day of locked) {
      expect(Object.keys(day).sort()).toEqual(["date", "day", "finale", "state", "weekday"]);
    }
    const serialized = JSON.stringify(locked);
    for (const surprise of SURPRISES.filter((entry) => entry.day > 3)) {
      expect(serialized).not.toContain(surprise.id);
      expect(serialized).not.toContain(surprise.title);
    }
  });

  it("antes del 1 de diciembre todo está bloqueado", () => {
    const days = buildCalendarDays(lima("2026-11-30T23:59:59"), SURPRISES, new Set());
    expect(days.every((day) => day.state === "locked")).toBe(true);
  });

  it("refleja el progreso guardado y deja pendientes los días no abiertos", () => {
    const days = buildCalendarDays(
      lima("2026-12-05T08:00:00"),
      SURPRISES,
      new Set(["dia-01", "dia-02", "dia-03"]),
    );
    expect(days.slice(0, 6).map((day) => day.state)).toEqual([
      "discovered",
      "discovered",
      "discovered",
      "available",
      "available",
      "locked",
    ]);
  });

  it("el 29 de diciembre todo está disponible y el último día es el final", () => {
    const days = buildCalendarDays(lima("2026-12-29T00:00:00"), SURPRISES, new Set());
    expect(days.every((day) => day.state !== "locked")).toBe(true);
    expect(days.at(-1)).toMatchObject({ day: 29, finale: true, state: "available" });
  });
});

describe("acceso a una sorpresa", () => {
  it("permite abrir días anteriores y el actual", () => {
    const now = lima("2026-12-10T00:00:00");
    expect(resolveSurpriseAccess(1, now, SURPRISES).status).toBe("open");
    expect(resolveSurpriseAccess(10, now, SURPRISES).status).toBe("open");
  });

  it("bloquea días futuros sin entregar su contenido", () => {
    const access = resolveSurpriseAccess(11, lima("2026-12-10T23:59:59"), SURPRISES);
    expect(access.status).toBe("locked");
    expect(access).not.toHaveProperty("surprise");
  });

  it("bloquea el final hasta el 29 a medianoche", () => {
    expect(resolveSurpriseAccess(29, lima("2026-12-28T23:59:59"), SURPRISES).status).toBe("locked");
    const open = resolveSurpriseAccess(29, lima("2026-12-29T00:00:00"), SURPRISES);
    expect(open.status).toBe("open");
    if (open.status === "open") expect(open.surprise.type).toBe("final");
  });

  it("rechaza días inexistentes", () => {
    const now = lima("2026-12-29T12:00:00");
    expect(resolveSurpriseAccess(null, now, SURPRISES).status).toBe("not-found");
    expect(resolveSurpriseAccess(30, now, SURPRISES).status).toBe("not-found");
    expect(resolveSurpriseAccess(0, now, SURPRISES).status).toBe("not-found");
  });
});

describe("acceso a un regalo por QR", () => {
  const gift: Gift = {
    id: "cena-sorpresa",
    code: "Zq3vN8xYpL2mK7wR4tB9",
    kind: "experiencia",
    title: "Cena",
    description: ["Descripción"],
    availableFromDay: 12,
  };

  it("encuentra el regalo solo por su código aleatorio, no por su id", () => {
    const now = lima("2026-12-20T00:00:00");
    expect(resolveGiftAccess(gift.code, now, [gift]).status).toBe("open");
    expect(resolveGiftAccess(gift.id, now, [gift]).status).toBe("not-found");
    expect(resolveGiftAccess("Zq3vN8xYpL2mK7wR4tB0", now, [gift]).status).toBe("not-found");
  });

  it("no permite reclamarlo antes de su fecha", () => {
    const access = resolveGiftAccess(gift.code, lima("2026-12-11T23:59:59"), [gift]);
    expect(access).toEqual({ status: "not-yet", availableFromDay: 12 });
  });

  it("rechaza códigos con formato inválido", () => {
    const now = lima("2026-12-20T00:00:00");
    for (const code of ["", "corto", "../../etc/passwd", "a".repeat(65), "código-con-acentos-ñ"]) {
      expect(resolveGiftAccess(code, now, [gift]).status).toBe("not-found");
    }
  });

  it("los regalos del catálogo tienen códigos válidos", () => {
    for (const entry of GIFTS) {
      expect(resolveGiftAccess(entry.code, lima("2026-12-29T00:00:00"), GIFTS).status).toBe("open");
    }
  });
});
