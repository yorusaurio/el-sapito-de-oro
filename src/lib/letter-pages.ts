import type { LetterContent } from "@/content/types";

/**
 * A partir de esta longitud la carta se hojea como un libro.
 * La más larga de los días 1 a 9 ronda los 7600 caracteres; el día 10 pasa de 9700.
 */
export const BOOK_MIN_CHARS = 8500;

export type LetterRole = "greeting" | "body" | "closing" | "signature";

export type LetterPiece = {
  role: LetterRole;
  text: string;
};

export function letterLength(
  letter: Pick<LetterContent, "greeting" | "paragraphs" | "closing" | "signature">,
): number {
  return [letter.greeting, ...letter.paragraphs, letter.closing, letter.signature]
    .filter((part) => part?.trim())
    .join("\n").length;
}

export function letterReadsAsBook(
  letter: Pick<LetterContent, "greeting" | "paragraphs" | "closing" | "signature">,
): boolean {
  return letterLength(letter) >= BOOK_MIN_CHARS;
}

export function piecesFromLetter(
  letter: Pick<LetterContent, "greeting" | "paragraphs" | "closing" | "signature">,
): LetterPiece[] {
  const pieces: LetterPiece[] = [];
  if (letter.greeting?.trim()) pieces.push({ role: "greeting", text: letter.greeting.trim() });
  for (const paragraph of letter.paragraphs) {
    const text = paragraph.trim();
    if (text) pieces.push({ role: "body", text });
  }
  if (letter.closing?.trim()) pieces.push({ role: "closing", text: letter.closing.trim() });
  if (letter.signature?.trim()) pieces.push({ role: "signature", text: letter.signature.trim() });
  return pieces;
}

/** Corta en el cierre de una frase. Los puntos suspensivos «...» también cuentan. */
export function splitSentences(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const parts = trimmed.split(/(?<=[.!?…])\s+(?=\p{Lu}|¿|¡|«|")/u);
  const sentences = parts.map((part) => part.trim()).filter(Boolean);
  return sentences.length > 0 ? sentences : [trimmed];
}

/**
 * Mayor prefijo que todavía entra en la página.
 * Prefiere cerrar la frase; si una frase no entra, corta por palabras.
 */
export function takeFittingPrefix(
  text: string,
  fits: (candidate: string) => boolean,
): { fit: string; rest: string } {
  if (fits(text)) return { fit: text, rest: "" };

  const sentences = splitSentences(text);
  if (sentences.length > 1) {
    let chosen = "";
    for (const sentence of sentences) {
      const candidate = chosen ? `${chosen} ${sentence}` : sentence;
      if (!fits(candidate)) break;
      chosen = candidate;
    }
    if (chosen) return { fit: chosen, rest: text.slice(chosen.length).trim() };
  }

  const words = text.split(/\s+/);
  let chosen = "";
  for (const word of words) {
    const candidate = chosen ? `${chosen} ${word}` : word;
    if (!fits(candidate)) break;
    chosen = candidate;
  }
  if (!chosen) return { fit: "", rest: text };
  return { fit: chosen, rest: text.slice(chosen.length).trim() };
}

function canSplit(piece: LetterPiece): boolean {
  return piece.role === "body";
}

/**
 * Una hoja lleva párrafos enteros, como mucho `maxBody`.
 * Si el siguiente no entra, pasa completo a la hoja nueva: no se corta a la mitad.
 */
export function paginateByParagraph(
  pieces: readonly LetterPiece[],
  fits: (page: readonly LetterPiece[]) => boolean,
  maxBody = 2,
): LetterPiece[][] {
  const pages: LetterPiece[][] = [];
  let page: LetterPiece[] = [];

  const bodies = (items: readonly LetterPiece[]) => items.filter((item) => item.role === "body").length;

  const commit = () => {
    if (page.length === 0) return;
    pages.push(page);
    page = [];
  };

  for (const piece of pieces) {
    const next = [...page, piece];
    const tooMany = piece.role === "body" && bodies(next) > maxBody;
    if (page.length > 0 && (tooMany || !fits(next))) commit();
    page.push(piece);
  }

  commit();
  return pages;
}

/**
 * Reparte la carta en páginas. `fits` dice si un conjunto de fragmentos
 * entra en la hoja, medido con la misma tipografía que se va a pintar.
 */
export function paginatePieces(
  pieces: readonly LetterPiece[],
  fits: (page: readonly LetterPiece[]) => boolean,
): LetterPiece[][] {
  const pages: LetterPiece[][] = [];
  let page: LetterPiece[] = [];
  const queue = pieces.map((piece) => ({ ...piece }));

  const commit = () => {
    if (page.length === 0) return;
    pages.push(page);
    page = [];
  };

  while (queue.length > 0) {
    const piece = queue[0];
    const candidate = page.length === 0 ? [piece] : [...page, piece];
    if (fits(candidate)) {
      page.push(piece);
      queue.shift();
      continue;
    }

    if (!canSplit(piece)) {
      if (page.length > 0) {
        commit();
        continue;
      }
      page.push(piece);
      queue.shift();
      continue;
    }

    const { fit, rest } = takeFittingPrefix(piece.text, (text) =>
      fits([...page, { role: "body", text }]),
    );

    if (!fit) {
      if (page.length > 0) {
        commit();
        continue;
      }
      const [word, ...more] = piece.text.split(/\s+/);
      page.push({ role: "body", text: word });
      commit();
      const remainder = more.join(" ");
      if (remainder) queue[0] = { role: "body", text: remainder };
      else queue.shift();
      continue;
    }

    page.push({ role: "body", text: fit });
    if (!rest) {
      queue.shift();
      continue;
    }
    queue[0] = { role: "body", text: rest };
    commit();
  }

  commit();
  return pages;
}
