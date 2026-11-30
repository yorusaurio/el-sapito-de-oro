import type {
  ExternalLink,
  Gift,
  GiftKind,
  ImageAsset,
  LetterContent,
  Surprise,
  SurpriseBlock,
} from "@/content/types";
import { isGiftAvailable } from "./access";
import { dayLabel } from "./calendar";

/** Tipos que viajan al navegador: sin rutas internas, solo URLs firmadas temporales. */
export interface ImageView {
  src: string | null;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface AudioView {
  src: string | null;
  title?: string;
}

export interface GiftClaimView {
  status: "claimed" | "redeemed" | "cancelled";
  claimedAt: string;
}

export type GiftView =
  | {
      available: true;
      id: string;
      code: string;
      kind: GiftKind;
      title: string;
      description: readonly string[];
      redeem?: string;
      placeholder: boolean;
      claim: GiftClaimView | null;
      /** URL absoluta del cupón (para QR y compartir). */
      claimUrl: string;
    }
  | { available: false; availableFrom: string };

export type BlockView =
  | ({ kind: "carta" } & LetterContent)
  | { kind: "fotos"; photos: ImageView[]; caption?: string }
  | {
      kind: "video";
      src: string | null;
      poster: string | null;
      aspectRatio: number;
      captions: { src: string; label: string; lang: string } | null;
      caption?: string;
    }
  | { kind: "audio"; audio: AudioView; caption?: string }
  | {
      kind: "cancion";
      title: string;
      artist: string;
      dedication?: string;
      links: readonly ExternalLink[];
      audio: AudioView | null;
    }
  | {
      kind: "recuerdo";
      when?: string;
      where?: string;
      paragraphs: readonly string[];
      photos: ImageView[];
    }
  | { kind: "regalo"; gift: GiftView; note?: string }
  | { kind: "mensaje"; text: string };

/** Todas las rutas de Storage que necesita un conjunto de bloques. */
export function mediaPathsInBlocks(blocks: readonly SurpriseBlock[]): string[] {
  return blocks.flatMap((block): string[] => {
    switch (block.kind) {
      case "fotos":
        return block.photos.map((photo) => photo.path);
      case "recuerdo":
        return (block.photos ?? []).map((photo) => photo.path);
      case "video":
        return [block.video.path, block.video.poster?.path, block.video.captions?.path].filter(
          (path): path is string => Boolean(path),
        );
      case "audio":
        return [block.audio.path];
      case "cancion":
        return block.audio ? [block.audio.path] : [];
      default:
        return [];
    }
  });
}

export interface ResolveContext {
  now: Date;
  urls: ReadonlyMap<string, string>;
  gifts: readonly Gift[];
  claims: ReadonlyMap<string, GiftClaimView>;
}

export function siteOrigin(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
}

export function giftView(gift: Gift, ctx: Pick<ResolveContext, "now" | "claims">): GiftView {
  if (!isGiftAvailable(gift, ctx.now)) {
    return { available: false, availableFrom: dayLabel(gift.availableFromDay) };
  }
  return {
    available: true,
    id: gift.id,
    code: gift.code,
    kind: gift.kind,
    title: gift.title,
    description: gift.description,
    redeem: gift.redeem,
    placeholder: Boolean(gift.placeholder),
    claim: ctx.claims.get(gift.id) ?? null,
    claimUrl: `${siteOrigin()}/regalo/${gift.code}`,
  };
}

export function resolveBlocks(blocks: readonly SurpriseBlock[], ctx: ResolveContext): BlockView[] {
  const url = (path: string | undefined) => (path ? (ctx.urls.get(path) ?? null) : null);
  const image = (photo: ImageAsset): ImageView => ({
    src: url(photo.path),
    alt: photo.alt,
    width: photo.width,
    height: photo.height,
    ...(photo.caption ? { caption: photo.caption } : {}),
  });

  return blocks.flatMap((block): BlockView[] => {
    switch (block.kind) {
      case "carta":
      case "mensaje":
        return [block];
      case "fotos":
        return [{ kind: "fotos", photos: block.photos.map(image), caption: block.caption }];
      case "recuerdo":
        return [
          {
            kind: "recuerdo",
            when: block.when,
            where: block.where,
            paragraphs: block.paragraphs,
            photos: (block.photos ?? []).map(image),
          },
        ];
      case "video": {
        const captionsSrc = url(block.video.captions?.path);
        return [
          {
            kind: "video",
            src: url(block.video.path),
            poster: url(block.video.poster?.path),
            aspectRatio: block.video.aspectRatio ?? 16 / 9,
            captions:
              block.video.captions && captionsSrc
                ? { src: captionsSrc, label: block.video.captions.label, lang: block.video.captions.lang }
                : null,
            caption: block.caption,
          },
        ];
      }
      case "audio":
        return [
          { kind: "audio", audio: { src: url(block.audio.path), title: block.audio.title }, caption: block.caption },
        ];
      case "cancion":
        return [
          {
            kind: "cancion",
            title: block.title,
            artist: block.artist,
            dedication: block.dedication,
            links: block.links ?? [],
            audio: block.audio ? { src: url(block.audio.path), title: block.audio.title } : null,
          },
        ];
      case "regalo": {
        const gift = ctx.gifts.find((entry) => entry.id === block.giftId);
        return gift ? [{ kind: "regalo", gift: giftView(gift, ctx), note: block.note }] : [];
      }
    }
  });
}

/** Etiqueta legible del tipo, para la cabecera de una sorpresa ya abierta. */
export function surpriseKindLabel(type: Surprise["type"]): string {
  const labels: Record<Surprise["type"], string> = {
    carta: "Carta",
    foto: "Fotografías",
    video: "Video",
    audio: "Audio",
    cancion: "Canción",
    recuerdo: "Recuerdo",
    cupon: "Cupón",
    regalo: "Regalo",
    experiencia: "Experiencia",
    final: "El último sobre",
  };
  return labels[type];
}
