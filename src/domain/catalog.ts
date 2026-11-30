import type { Gift, Surprise, SurpriseBlock } from "@/content/types";
import { FIRST_DAY, LAST_DAY, isCalendarDay } from "./calendar";

/** Normaliza cualquier sorpresa a la lista de bloques que se renderizan, en orden. */
export function surpriseBlocks(surprise: Surprise): SurpriseBlock[] {
  const extras = surprise.extras ?? [];
  switch (surprise.type) {
    case "carta":
      return [{ kind: "carta", ...surprise.content }, ...extras];
    case "foto":
      return [{ kind: "fotos", ...surprise.content }, ...extras];
    case "video":
      return [{ kind: "video", ...surprise.content }, ...extras];
    case "audio":
      return [{ kind: "audio", ...surprise.content }, ...extras];
    case "cancion":
      return [{ kind: "cancion", ...surprise.content }, ...extras];
    case "recuerdo":
      return [{ kind: "recuerdo", ...surprise.content }, ...extras];
    case "cupon":
    case "regalo":
    case "experiencia":
      return [{ kind: "regalo", ...surprise.content }, ...extras];
    case "final":
      return [...surprise.content.chapters, ...extras];
    default:
      return assertNever(surprise);
  }
}

export function giftIdsInBlocks(blocks: readonly SurpriseBlock[]): string[] {
  return blocks.flatMap((block) => (block.kind === "regalo" ? [block.giftId] : []));
}

const STABLE_ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const GIFT_CODE = /^[A-Za-z0-9_-]{16,64}$/;

/**
 * Valida el catálogo completo. Devuelve la lista de problemas (vacía si todo
 * está bien). Las pruebas fallan si el catálogo deja de ser coherente.
 */
export function validateCatalog(
  surprises: readonly Surprise[],
  gifts: readonly Gift[],
): string[] {
  const problems: string[] = [];
  const surpriseIds = new Set<string>();
  const days = new Set<number>();

  for (const surprise of surprises) {
    const where = `Sorpresa "${surprise.id}"`;
    if (!STABLE_ID.test(surprise.id)) problems.push(`${where}: id inválido (usa minúsculas y guiones).`);
    if (surpriseIds.has(surprise.id)) problems.push(`${where}: id duplicado.`);
    surpriseIds.add(surprise.id);

    if (!isCalendarDay(surprise.day)) {
      problems.push(`${where}: día ${surprise.day} fuera del rango ${FIRST_DAY}–${LAST_DAY}.`);
    } else if (days.has(surprise.day)) {
      problems.push(`${where}: ya existe otra sorpresa para el día ${surprise.day}.`);
    }
    days.add(surprise.day);

    if (!surprise.title.trim()) problems.push(`${where}: falta el título.`);
    if (surprise.type === "final" && surprise.day !== LAST_DAY) {
      problems.push(`${where}: el tipo "final" solo puede usarse el día ${LAST_DAY}.`);
    }

    const blocks = surpriseBlocks(surprise);
    if (blocks.length === 0) problems.push(`${where}: no tiene contenido.`);
    for (const block of blocks) {
      problems.push(...validateBlock(block, where, gifts));
    }
  }

  for (let day = FIRST_DAY; day <= LAST_DAY; day++) {
    if (!days.has(day)) problems.push(`Falta la sorpresa del día ${day}.`);
  }
  const finale = surprises.find((surprise) => surprise.day === LAST_DAY);
  if (finale && finale.type !== "final") {
    problems.push(`La sorpresa del día ${LAST_DAY} debe ser de tipo "final".`);
  }

  const giftIds = new Set<string>();
  const giftCodes = new Set<string>();
  for (const gift of gifts) {
    const where = `Regalo "${gift.id}"`;
    if (!STABLE_ID.test(gift.id)) problems.push(`${where}: id inválido (usa minúsculas y guiones).`);
    if (giftIds.has(gift.id)) problems.push(`${where}: id duplicado.`);
    giftIds.add(gift.id);
    if (!GIFT_CODE.test(gift.code)) {
      problems.push(`${where}: el código QR debe ser aleatorio y tener 16–64 caracteres URL-safe.`);
    }
    if (giftCodes.has(gift.code)) problems.push(`${where}: código QR duplicado.`);
    giftCodes.add(gift.code);
    if (!isCalendarDay(gift.availableFromDay)) {
      problems.push(`${where}: availableFromDay debe estar entre ${FIRST_DAY} y ${LAST_DAY}.`);
    }
  }

  return problems;
}

function validateBlock(block: SurpriseBlock, where: string, gifts: readonly Gift[]): string[] {
  const problems: string[] = [];
  const checkPath = (path: string) => {
    if (!path || path.startsWith("/") || path.includes("..") || /^https?:/i.test(path)) {
      problems.push(`${where}: ruta de archivo inválida "${path}" (usa una ruta relativa dentro del bucket).`);
    }
  };

  switch (block.kind) {
    case "carta":
    case "recuerdo":
      if (block.paragraphs.length === 0) problems.push(`${where}: el bloque "${block.kind}" no tiene párrafos.`);
      if (block.kind === "recuerdo") block.photos?.forEach((photo) => checkPath(photo.path));
      break;
    case "fotos":
      if (block.photos.length === 0) problems.push(`${where}: el bloque de fotos está vacío.`);
      for (const photo of block.photos) {
        checkPath(photo.path);
        if (!photo.alt.trim()) problems.push(`${where}: la foto "${photo.path}" necesita texto alternativo.`);
        if (photo.width <= 0 || photo.height <= 0) {
          problems.push(`${where}: la foto "${photo.path}" necesita ancho y alto reales.`);
        }
      }
      break;
    case "video":
      checkPath(block.video.path);
      if (block.video.poster) checkPath(block.video.poster.path);
      if (block.video.captions) checkPath(block.video.captions.path);
      break;
    case "audio":
      checkPath(block.audio.path);
      break;
    case "cancion":
      if (block.audio) checkPath(block.audio.path);
      for (const link of block.links ?? []) {
        if (!link.url.startsWith("https://")) problems.push(`${where}: el enlace "${link.label}" debe usar https.`);
      }
      break;
    case "regalo":
      if (!gifts.some((gift) => gift.id === block.giftId)) {
        problems.push(`${where}: el regalo "${block.giftId}" no existe en el catálogo de regalos.`);
      }
      break;
    case "mensaje":
      if (!block.text.trim()) problems.push(`${where}: el mensaje está vacío.`);
      break;
    default:
      assertNever(block);
  }
  return problems;
}

function assertNever(value: never): never {
  throw new Error(`Caso no contemplado: ${JSON.stringify(value)}`);
}
