/**
 * Modelo de contenido de El sapito de oro.
 *
 * Los archivos multimedia viven en un bucket PRIVADO de Supabase Storage.
 * `path` es la ruta dentro del bucket (p. ej. "dia-03/atardecer.jpg"); el
 * servidor genera URLs firmadas solo cuando el día ya está desbloqueado.
 */

export interface StoredFile {
  path: string;
}

export interface ImageAsset extends StoredFile {
  /** Descripción para lectores de pantalla. */
  alt: string;
  /** Dimensiones originales: evitan saltos de diseño y deformaciones. */
  width: number;
  height: number;
  caption?: string;
}

export interface VideoAsset extends StoredFile {
  /** Fotograma de portada opcional (también en el bucket privado). */
  poster?: StoredFile;
  /** Proporción del video, p. ej. 9/16 para vertical o 16/9 para horizontal. */
  aspectRatio?: number;
  /** Subtítulos WebVTT opcionales. */
  captions?: StoredFile & { label: string; lang: string };
}

export interface AudioAsset extends StoredFile {
  title?: string;
}

export interface ExternalLink {
  label: string;
  url: `https://${string}`;
}

export interface LetterContent {
  greeting?: string;
  paragraphs: readonly string[];
  closing?: string;
  signature?: string;
}

export interface PhotoContent {
  photos: readonly ImageAsset[];
  caption?: string;
}

export interface VideoContent {
  video: VideoAsset;
  caption?: string;
}

export interface AudioContent {
  audio: AudioAsset;
  caption?: string;
}

export interface SongContent {
  title: string;
  artist: string;
  dedication?: string;
  /** Enlaces opcionales (Spotify, YouTube, Apple Music…). Nunca se reproducen solos. */
  links?: readonly ExternalLink[];
  /** Grabación propia opcional en el bucket privado. */
  audio?: AudioAsset;
}

export interface MemoryContent {
  when?: string;
  where?: string;
  paragraphs: readonly string[];
  photos?: readonly ImageAsset[];
}

export interface GiftContent {
  /** ID estable de un regalo definido en `src/content/gifts.ts`. */
  giftId: string;
  note?: string;
}

export interface MessageContent {
  text: string;
}

export type SurpriseBlock =
  | ({ kind: "carta" } & LetterContent)
  | ({ kind: "fotos" } & PhotoContent)
  | ({ kind: "video" } & VideoContent)
  | ({ kind: "audio" } & AudioContent)
  | ({ kind: "cancion" } & SongContent)
  | ({ kind: "recuerdo" } & MemoryContent)
  | ({ kind: "regalo" } & GiftContent)
  | ({ kind: "mensaje" } & MessageContent);

export type SurpriseBlockKind = SurpriseBlock["kind"];

export interface FinaleContent {
  /** Frase breve que abre el cierre del calendario. */
  epigraph?: string;
  /** Capítulos del gran final, en orden. Puede crecer durante diciembre. */
  chapters: readonly SurpriseBlock[];
}

interface SurpriseBase {
  /** Identificador estable. Nunca lo cambies: el progreso guardado depende de él. */
  id: string;
  day: number;
  title: string;
  subtitle?: string;
  /** Pista breve que aparece en la tarjeta SOLO cuando el día ya está desbloqueado. */
  hint?: string;
  /** Bloques adicionales que se muestran después del contenido principal. */
  extras?: readonly SurpriseBlock[];
  /** Marca el contenido como provisional; la interfaz lo indicará discretamente. */
  placeholder?: boolean;
}

export type Surprise =
  | (SurpriseBase & { type: "carta"; content: LetterContent })
  | (SurpriseBase & { type: "foto"; content: PhotoContent })
  | (SurpriseBase & { type: "video"; content: VideoContent })
  | (SurpriseBase & { type: "audio"; content: AudioContent })
  | (SurpriseBase & { type: "cancion"; content: SongContent })
  | (SurpriseBase & { type: "recuerdo"; content: MemoryContent })
  | (SurpriseBase & { type: "cupon"; content: GiftContent })
  | (SurpriseBase & { type: "regalo"; content: GiftContent })
  | (SurpriseBase & { type: "experiencia"; content: GiftContent })
  | (SurpriseBase & { type: "final"; content: FinaleContent });

export type SurpriseType = Surprise["type"];

export type GiftKind = "cupon" | "regalo" | "experiencia";

export interface Gift {
  /** Identificador estable que se guarda en Supabase. Nunca lo cambies. */
  id: string;
  /**
   * Código aleatorio que va dentro del QR (/regalo/<code>). Genéralo con
   * `npm run codigo-regalo`. No uses palabras ni números predecibles.
   */
  code: string;
  kind: GiftKind;
  title: string;
  description: readonly string[];
  /** Cómo canjearlo una vez reclamado (p. ej. "Muéstrale esta pantalla a Sebastián"). */
  redeem?: string;
  /** Primer día del calendario en que el QR puede reclamarse. */
  availableFromDay: number;
  placeholder?: boolean;
}
