import type {
  AudioContent,
  FinaleContent,
  GiftContent,
  ImageAsset,
  LetterContent,
  MemoryContent,
  PhotoContent,
  SongContent,
  SurpriseBlock,
  SurpriseType,
  VideoContent,
} from "@/content/types";

export const TYPE_LABELS: Record<SurpriseType, string> = {
  carta: "Carta",
  foto: "Fotografías",
  video: "Video",
  audio: "Audio",
  cancion: "Canción",
  recuerdo: "Recuerdo",
  cupon: "Cupón",
  regalo: "Regalo físico",
  experiencia: "Experiencia",
  final: "Gran final",
};

/** Párrafos separados por una línea en blanco. */
function paragraphs(value: FormDataEntryValue | null): string[] {
  return String(value ?? "")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
}

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function num(formData: FormData, key: string, fallback = 0): number {
  const value = Number(formData.get(key));
  return Number.isFinite(value) ? value : fallback;
}

function parsePhotos(formData: FormData, prefix: string): ImageAsset[] {
  const count = Math.max(0, Math.min(12, num(formData, `${prefix}_count`, 0)));
  const photos: ImageAsset[] = [];
  for (let i = 0; i < count; i++) {
    const path = text(formData, `${prefix}_${i}_path`);
    if (!path) continue;
    const photo: ImageAsset = {
      path,
      alt: text(formData, `${prefix}_${i}_alt`) || "Fotografía",
      width: Math.max(1, num(formData, `${prefix}_${i}_width`, 1600)),
      height: Math.max(1, num(formData, `${prefix}_${i}_height`, 1200)),
    };
    const caption = text(formData, `${prefix}_${i}_caption`);
    if (caption) photo.caption = caption;
    photos.push(photo);
  }
  return photos;
}

function parseLetter(formData: FormData, prefix = "carta"): LetterContent {
  const content: LetterContent = { paragraphs: paragraphs(formData.get(`${prefix}_paragraphs`)) };
  const greeting = text(formData, `${prefix}_greeting`);
  const closing = text(formData, `${prefix}_closing`);
  const signature = text(formData, `${prefix}_signature`);
  if (greeting) content.greeting = greeting;
  if (closing) content.closing = closing;
  if (signature) content.signature = signature;
  return content;
}

function parseGiftContent(formData: FormData): GiftContent {
  const content: GiftContent = { giftId: text(formData, "gift_id") };
  const note = text(formData, "gift_note");
  if (note) content.note = note;
  return content;
}

function parseFinaleChapters(formData: FormData): SurpriseBlock[] {
  const count = Math.max(0, Math.min(20, num(formData, "chapter_count", 0)));
  const chapters: SurpriseBlock[] = [];
  for (let i = 0; i < count; i++) {
    const kind = text(formData, `chapter_${i}_kind`);
    if (kind === "mensaje") {
      const message = text(formData, `chapter_${i}_text`);
      if (message) chapters.push({ kind: "mensaje", text: message });
    } else if (kind === "carta") {
      chapters.push({ kind: "carta", ...parseLetter(formData, `chapter_${i}_carta`) });
    } else if (kind === "regalo") {
      const giftId = text(formData, `chapter_${i}_gift_id`);
      if (giftId) chapters.push({ kind: "regalo", giftId });
    }
  }
  return chapters;
}

/**
 * Cupón/regalo opcional que se muestra después del contenido principal
 * (cartas, fotos, etc.). Los tipos cupon/regalo/experiencia/final lo llevan
 * en el contenido principal, no aquí.
 */
export function parseSurpriseExtras(type: SurpriseType, formData: FormData): SurpriseBlock[] {
  if (type === "cupon" || type === "regalo" || type === "experiencia" || type === "final") {
    return [];
  }
  const giftId = text(formData, "extra_gift_id");
  if (!giftId) return [];
  const note = text(formData, "extra_gift_note");
  return note ? [{ kind: "regalo", giftId, note }] : [{ kind: "regalo", giftId }];
}

/**
 * El formulario solo edita el cupón final. Las fotos (y el resto de bloques)
 * que ya vivían en el sobre se conservan; si no, guardar la carta las borra.
 */
export function mergePreservedExtras(
  existing: readonly SurpriseBlock[] | undefined,
  edited: readonly SurpriseBlock[],
): SurpriseBlock[] {
  const preserved = (existing ?? []).filter((block) => block.kind !== "regalo");
  return [...preserved, ...edited];
}

export function parseSurpriseContent(
  type: SurpriseType,
  formData: FormData,
): { content: unknown; error?: string } {
  switch (type) {
    case "carta": {
      const content = parseLetter(formData);
      if (content.paragraphs.length === 0) return { content, error: "Escribe al menos un párrafo." };
      return { content };
    }
    case "foto": {
      const content: PhotoContent = { photos: parsePhotos(formData, "photo") };
      const caption = text(formData, "photo_caption");
      if (caption) content.caption = caption;
      if (content.photos.length === 0) return { content, error: "Añade al menos una foto (ruta)." };
      return { content };
    }
    case "video": {
      const path = text(formData, "video_path");
      if (!path) return { content: {}, error: "Indica la ruta del video." };
      const content: VideoContent = {
        video: { path },
      };
      const poster = text(formData, "video_poster");
      if (poster) content.video.poster = { path: poster };
      const caption = text(formData, "video_caption");
      if (caption) content.caption = caption;
      const ratio = text(formData, "video_ratio");
      if (ratio === "9/16") content.video.aspectRatio = 9 / 16;
      if (ratio === "16/9") content.video.aspectRatio = 16 / 9;
      return { content };
    }
    case "audio": {
      const path = text(formData, "audio_path");
      if (!path) return { content: {}, error: "Indica la ruta del audio." };
      const content: AudioContent = { audio: { path } };
      const title = text(formData, "audio_title");
      if (title) content.audio.title = title;
      const caption = text(formData, "audio_caption");
      if (caption) content.caption = caption;
      return { content };
    }
    case "cancion": {
      const content: SongContent = {
        title: text(formData, "song_title"),
        artist: text(formData, "song_artist"),
      };
      if (!content.title || !content.artist) {
        return { content, error: "Indica título y artista de la canción." };
      }
      const dedication = text(formData, "song_dedication");
      if (dedication) content.dedication = dedication;
      const linkLabel = text(formData, "song_link_label");
      const linkUrl = text(formData, "song_link_url");
      if (linkUrl) {
        if (!linkUrl.startsWith("https://")) {
          return { content, error: "El enlace de la canción debe empezar por https://" };
        }
        content.links = [{ label: linkLabel || "Escuchar", url: linkUrl as `https://${string}` }];
      }
      const audioPath = text(formData, "song_audio_path");
      if (audioPath) content.audio = { path: audioPath };
      return { content };
    }
    case "recuerdo": {
      const content: MemoryContent = { paragraphs: paragraphs(formData.get("memory_paragraphs")) };
      if (content.paragraphs.length === 0) {
        return { content, error: "Escribe al menos un párrafo del recuerdo." };
      }
      const when = text(formData, "memory_when");
      const where = text(formData, "memory_where");
      if (when) content.when = when;
      if (where) content.where = where;
      const photos = parsePhotos(formData, "memory_photo");
      if (photos.length > 0) content.photos = photos;
      return { content };
    }
    case "cupon":
    case "regalo":
    case "experiencia": {
      const content = parseGiftContent(formData);
      if (!content.giftId) return { content, error: "Elige o escribe el id del regalo." };
      return { content };
    }
    case "final": {
      const content: FinaleContent = {
        chapters: parseFinaleChapters(formData),
      };
      const epigraph = text(formData, "finale_epigraph");
      if (epigraph) content.epigraph = epigraph;
      if (content.chapters.length === 0) {
        return { content, error: "Añade al menos un capítulo al final." };
      }
      return { content };
    }
    default:
      return { content: {}, error: "Tipo no soportado." };
  }
}
