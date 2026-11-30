import { describe, expect, it } from "vitest";
import { GIFTS, SURPRISES } from "@/content";
import { EJEMPLOS } from "@/content/surprises/ejemplos";
import type { Surprise } from "@/content/types";
import { surpriseBlocks, validateCatalog } from "@/domain/catalog";

describe("catálogo de sorpresas", () => {
  it("es coherente: 29 días, ids únicos, regalos existentes y rutas válidas", () => {
    expect(validateCatalog(SURPRISES, GIFTS)).toEqual([]);
    expect(SURPRISES).toHaveLength(29);
  });

  it("el 29 de diciembre es la sorpresa final", () => {
    const finale = SURPRISES.find((surprise) => surprise.day === 29);
    expect(finale?.type).toBe("final");
  });

  it("detecta días faltantes, duplicados e ids inválidos", () => {
    const [first, second] = SURPRISES;
    const broken: Surprise[] = [first, { ...second, id: first.id, day: first.day }, { ...second, id: "Con Espacios", day: 2 }];
    const problems = validateCatalog(broken, GIFTS);
    expect(problems.some((problem) => problem.includes("id duplicado"))).toBe(true);
    expect(problems.some((problem) => problem.includes("ya existe otra sorpresa para el día 1"))).toBe(true);
    expect(problems.some((problem) => problem.includes("id inválido"))).toBe(true);
    expect(problems.some((problem) => problem.includes("Falta la sorpresa del día 29"))).toBe(true);
  });

  it("detecta regalos inexistentes y rutas de archivo inseguras", () => {
    const surprises = SURPRISES.map((surprise): Surprise =>
      surprise.day === 3
        ? { ...surprise, type: "regalo", content: { giftId: "no-existe" } }
        : surprise.day === 4
          ? { ...surprise, type: "audio", content: { audio: { path: "../secreto.m4a" } } }
          : surprise,
    );
    const problems = validateCatalog(surprises, GIFTS);
    expect(problems.some((problem) => problem.includes('"no-existe" no existe'))).toBe(true);
    expect(problems.some((problem) => problem.includes("ruta de archivo inválida"))).toBe(true);
  });

  it("las plantillas de ejemplo producen bloques para cada tipo", () => {
    for (const example of Object.values(EJEMPLOS)) {
      expect(surpriseBlocks(example).length).toBeGreaterThan(0);
    }
    expect(surpriseBlocks(EJEMPLOS.final).map((block) => block.kind)).toEqual([
      "mensaje",
      "carta",
      "fotos",
      "video",
      "cancion",
      "regalo",
    ]);
  });
});
