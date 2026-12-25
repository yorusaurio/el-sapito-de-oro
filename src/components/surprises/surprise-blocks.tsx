"use client";

import { CalendarHeart, ExternalLink, MapPin, Music2 } from "lucide-react";
import type { ReactNode } from "react";
import { GiftReveal } from "@/components/gifts/gift-reveal";
import { GiftTicket } from "@/components/gifts/gift-ticket";
import { AudioPlayer } from "@/components/media/audio-player";
import { PhotoGallery } from "@/components/media/photo-gallery";
import { VideoGateProvider } from "@/components/media/video-gate";
import { VideoPlayer } from "@/components/media/video-player";
import { LetterBook } from "@/components/surprises/letter-book";
import type { BlockView } from "@/domain/views";
import { letterReadsAsBook } from "@/lib/letter-pages";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

const DEFAULT_CATCH = "Te conozco tan bien, mi amor, tan bien....";

export function SurpriseBlocks({
  blocks,
  chapters = false,
  videoGateId = null,
  videoGateCatch = DEFAULT_CATCH,
  separator = null,
}: {
  blocks: BlockView[];
  chapters?: boolean;
  /** Adorno entre bloques (cartas con tema). */
  separator?: ReactNode;
  /** Si hay video + regalito, bloquea el cupón hasta terminar el video. */
  videoGateId?: string | null;
  videoGateCatch?: string;
}) {
  const hasVideo = blocks.some((block) => block.kind === "video");
  const hasGift = blocks.some((block) => block.kind === "regalo");
  const gateId = hasVideo && hasGift ? videoGateId : null;
  const bookAt = chapters
    ? -1
    : blocks.findIndex((block) => block.kind === "carta" && letterReadsAsBook(block));
  const book = bookAt >= 0 && blocks[bookAt]?.kind === "carta" ? blocks[bookAt] : null;
  const afterBook = book ? blocks.slice(bookAt + 1) : [];
  const bookPhoto = book ? photoForBook(afterBook) : null;
  const bookTail = afterBook.filter((block) => block.kind !== "fotos");
  const lastVideoAt = blocks.reduce((last, block, index) => (block.kind === "video" ? index : last), -1);

  return (
    <VideoGateProvider gateId={gateId} catchPhrase={videoGateCatch}>
      <div className="space-y-12">
        {book ? (
          <>
            {blocks.slice(0, bookAt).map((block, index) => (
              <Block key={index} block={block} unlocksGift={index === lastVideoAt} />
            ))}
            <LetterBook letter={book} photo={bookPhoto}>
              {bookTail.map((block, index) => (
                <Block key={index} block={block} unlocksGift={blocks.indexOf(block) === lastVideoAt} />
              ))}
            </LetterBook>
          </>
        ) : (
          blocks.map((block, index) => (
            <section key={index} aria-label={chapters ? `Capítulo ${ROMAN[index] ?? index + 1}` : undefined}>
              {index > 0 ? separator : null}
              {chapters && blocks.length > 1 ? (
                <p className="versalitas mb-5 text-center text-frambuesa" aria-hidden>
                  {ROMAN[index] ?? index + 1}
                </p>
              ) : null}
              <Block block={block} unlocksGift={index === lastVideoAt} />
            </section>
          ))
        )}
      </div>
    </VideoGateProvider>
  );
}

function photoForBook(tail: BlockView[]): { src: string | null; alt: string } | null {
  const fotos = tail.find((block): block is Extract<BlockView, { kind: "fotos" }> => block.kind === "fotos");
  const first = fotos?.photos[0];
  if (!first) return null;
  return { src: first.src, alt: first.alt };
}

function Block({ block, unlocksGift = true }: { block: BlockView; unlocksGift?: boolean }) {
  switch (block.kind) {
    case "carta":
      return (
        <div className="font-serif text-[1.24rem] leading-[1.75] text-tinta sm:text-[1.32rem]">
          {block.greeting ? <p className="mb-6 italic text-borgona">{block.greeting}</p> : null}
          <div className="space-y-5 text-pretty" data-cuerpo>
            {block.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {block.closing || block.signature ? (
            <div className="mt-10 text-right" data-firma>
              {block.closing ? <p className="italic text-tinta/80">{block.closing}</p> : null}
              {block.signature ? <p className="mt-1 text-2xl italic text-borgona">{block.signature}</p> : null}
            </div>
          ) : null}
        </div>
      );
    case "mensaje":
      return (
        <p className="mx-auto max-w-md text-center font-serif text-2xl leading-snug italic text-borgona text-balance">
          {block.text}
        </p>
      );
    case "fotos":
      return (
        <div>
          <PhotoGallery photos={block.photos} />
          {block.caption ? <Caption text={block.caption} /> : null}
        </div>
      );
    case "video":
      return (
        <div data-video>
          <VideoPlayer
            src={block.src}
            poster={block.poster}
            aspectRatio={block.aspectRatio}
            captions={block.captions}
            unlocksGift={unlocksGift}
          />
          {block.caption ? <Caption text={block.caption} /> : null}
        </div>
      );
    case "audio":
      return (
        <div>
          <AudioPlayer src={block.audio.src} title={block.audio.title} />
          {block.caption ? <Caption text={block.caption} /> : null}
        </div>
      );
    case "cancion":
      return (
        <div className="rounded-2xl bg-gradient-to-br from-borgona to-noche p-6 text-marfil shadow-[0_24px_48px_-28px_rgb(80_1_21/0.9)] sobre-oscuro sm:p-8">
          <div className="flex items-center gap-5">
            <span className="relative grid size-20 shrink-0 place-items-center rounded-full bg-noche ring-1 ring-marfil/15" aria-hidden>
              <span className="absolute inset-2 rounded-full border border-marfil/10" />
              <span className="absolute inset-4 rounded-full border border-marfil/10" />
              <span className="size-5 rounded-full bg-frambuesa" />
            </span>
            <div className="min-w-0">
              <p className="versalitas flex items-center gap-1.5 text-marfil/60">
                <Music2 className="size-3.5" aria-hidden /> Canción
              </p>
              <p className="mt-1 font-serif text-2xl leading-tight font-medium">{block.title}</p>
              <p className="text-sm text-marfil/70">{block.artist}</p>
            </div>
          </div>
          {block.dedication ? (
            <p className="mt-6 font-serif text-xl leading-snug italic text-marfil/90">{block.dedication}</p>
          ) : null}
          {block.audio ? (
            <div className="mt-6 text-tinta">
              <AudioPlayer src={block.audio.src} title={block.audio.title} />
            </div>
          ) : null}
          {block.links.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-2">
              {block.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-marfil/25 px-4 text-sm transition hover:bg-marfil/10"
                >
                  {link.label}
                  <ExternalLink className="size-3.5" aria-hidden />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      );
    case "recuerdo":
      return (
        <div>
          {block.when || block.where ? (
            <p className="mb-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-sm text-tinta-suave">
              {block.when ? (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarHeart className="size-4" aria-hidden /> {block.when}
                </span>
              ) : null}
              {block.where ? (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-4" aria-hidden /> {block.where}
                </span>
              ) : null}
            </p>
          ) : null}
          <div className="space-y-5 font-serif text-[1.24rem] leading-[1.75] text-tinta text-pretty">
            {block.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {block.photos.length > 0 ? (
            <div className="mt-8">
              <PhotoGallery photos={block.photos} />
            </div>
          ) : null}
        </div>
      );
    case "regalo":
      return block.gift.available ? (
        <GiftReveal code={block.gift.code} alreadyClaimed={Boolean(block.gift.claim)}>
          <GiftTicket gift={block.gift} note={block.note} />
        </GiftReveal>
      ) : (
        <p className="text-center text-sm text-tinta-suave">
          Aquí hay un regalo que podrás reclamar a partir del {block.gift.availableFrom}.
        </p>
      );
  }
}

function Caption({ text }: { text: string }) {
  return <p className="mt-5 text-center font-serif text-lg italic text-tinta-suave text-balance">{text}</p>;
}
