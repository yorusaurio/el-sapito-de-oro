import { describe, expect, it } from "vitest";
import { SURPRISES } from "@/content";
import {
  letterReadsAsBook,
  paginateByParagraph,
  paginatePieces,
  piecesFromLetter,
  type LetterPiece,
} from "@/lib/letter-pages";

function byLength(max: number) {
  return (page: readonly LetterPiece[]) => page.map((piece) => piece.text).join(" ").length <= max;
}

describe("páginas de una carta larga", () => {
  it("solo hojea la carta que no cabe en una hoja", () => {
    for (const surprise of SURPRISES) {
      if (surprise.type !== "carta") continue;
      expect(letterReadsAsBook(surprise.content)).toBe(surprise.day === 10 || surprise.day === 21);
    }
  });

  it("llena el hueco de la página antes de pasar a la siguiente", () => {
    const pages = paginatePieces(
      [
        { role: "body", text: "Corta." },
        { role: "body", text: "Esta frase entra. Esta otra ya se pasa del cupo de la página." },
      ],
      byLength(40),
    );
    expect(pages[0]?.map((piece) => piece.text).join(" ")).toBe("Corta. Esta frase entra.");
  });

  it("corta al final de la frase cuando la siguiente ya no entra", () => {
    const text =
      "Primera frase corta. Segunda frase que ya no entra en esta página porque es bastante más larga.";
    const pages = paginatePieces([{ role: "body", text }], byLength(40));
    expect(pages[0]?.[0]?.text).toBe("Primera frase corta.");
    expect(pages.flat().map((piece) => piece.text).join(" ")).toBe(text);
  });

  it("conserva la carta del día 10, frase por frase", () => {
    const surprise = SURPRISES.find((item) => item.day === 10);
    expect(surprise?.type).toBe("carta");
    if (surprise?.type !== "carta") return;

    const pieces = piecesFromLetter(surprise.content);
    const pages = paginatePieces(pieces, byLength(420));
    const original = pieces.map((piece) => piece.text).join(" ");

    expect(pages.length).toBeGreaterThan(4);
    expect(pages.flat().map((piece) => piece.text).join(" ")).toBe(original);
    for (const page of pages) {
      expect(page.map((piece) => piece.text).join(" ").length).toBeLessThanOrEqual(420);
    }
    expect(pages[0]?.[0]?.text.startsWith("Existe una pregunta")).toBe(true);
    expect(pages.at(-1)?.at(-1)?.text).toBe("Te amo, mi amor. Ahora y siempre.");
  });

  it("pone dos párrafos enteros por página y no parte ninguno", () => {
    const surprise = SURPRISES.find((item) => item.day === 10);
    expect(surprise?.type).toBe("carta");
    if (surprise?.type !== "carta") return;

    const pieces = piecesFromLetter(surprise.content);
    const pages = paginateByParagraph(pieces, () => true, 2);
    const body = pages.flat().filter((piece) => piece.role === "body");

    expect(body.map((piece) => piece.text)).toEqual(surprise.content.paragraphs.map((paragraph) => paragraph.trim()));
    expect(pages).toHaveLength(11);
    for (const page of pages) {
      expect(page.filter((piece) => piece.role === "body").length).toBeLessThanOrEqual(2);
    }
    expect(pages[0]?.map((piece) => piece.text)).toEqual(surprise.content.paragraphs.slice(0, 2).map((paragraph) => paragraph.trim()));
  });

  it("si dos párrafos no entran juntos, el segundo pasa entero a la hoja siguiente", () => {
    const pages = paginateByParagraph(
      [
        { role: "body", text: "A".repeat(30) },
        { role: "body", text: "B".repeat(30) },
      ],
      byLength(40),
      2,
    );
    expect(pages.map((page) => page.map((piece) => piece.text))).toEqual([["A".repeat(30)], ["B".repeat(30)]]);
  });
});
