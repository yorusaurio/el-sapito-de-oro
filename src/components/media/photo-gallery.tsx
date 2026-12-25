"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import type { ImageView } from "@/domain/views";
import { MediaPending } from "./media-pending";

/**
 * Fotos con marco delicado y visor a pantalla completa (<dialog> nativo:
 * foco atrapado, Escape para cerrar y flechas para navegar).
 */
export function PhotoGallery({ photos }: { photos: ImageView[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [slide, setSlide] = useState(0);
  const visible = photos.filter((photo): photo is ImageView & { src: string } => Boolean(photo.src));
  const missing = photos.length - visible.length;
  const several = visible.length > 1;

  const open = (position: number) => {
    setIndex(position);
    dialog.current?.showModal();
  };
  const move = (step: number) => setIndex((current) => (current + step + visible.length) % visible.length);
  const current = visible[index];

  const syncSlide = () => {
    const el = scroller.current;
    if (!el || el.clientWidth === 0) return;
    if (window.matchMedia("(min-width: 640px)").matches) return;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    setSlide(Math.min(visible.length - 1, Math.max(0, next)));
  };

  const goToSlide = (position: number) => {
    const el = scroller.current;
    if (!el) return;
    const next = Math.min(visible.length - 1, Math.max(0, position));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: next * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
    setSlide(next);
  };

  return (
    <>
      <div
        ref={scroller}
        onScroll={several ? syncSlide : undefined}
        className={
          several
            ? "flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden sm:grid sm:snap-none sm:grid-cols-2 sm:gap-4 sm:overflow-visible"
            : "grid"
        }
        aria-roledescription={several ? "carrusel" : undefined}
        aria-label={several ? "Fotos" : undefined}
      >
        {visible.map((photo, position) => (
          <figure
            key={photo.src}
            className={`w-full min-w-full shrink-0 snap-start sm:min-w-0 sm:w-auto sm:shrink ${visible.length === 3 && position === 0 ? "sm:col-span-2" : ""}`}
          >
            <button
              type="button"
              onClick={() => open(position)}
              data-marco
              className="block w-full rounded-[4px] bg-white p-2 shadow-[0_14px_30px_-20px_rgb(80_1_21/0.7)] ring-1 ring-niebla transition duration-300 hover:-translate-y-0.5"
              aria-label={`Ampliar foto: ${photo.alt}`}
            >
              {/* URLs firmadas y temporales de Storage privado: no pasan por el optimizador de imágenes. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full max-w-full min-w-0 rounded-[2px] object-cover"
              />
            </button>
            {photo.caption ? (
              <figcaption className="mt-2.5 text-center font-serif text-base italic text-tinta-suave">
                {photo.caption}
              </figcaption>
            ) : null}
          </figure>
        ))}
      </div>
      {several ? (
        <div className="mt-3 flex items-center justify-center gap-3 sm:hidden">
          <button
            type="button"
            aria-label="Foto anterior"
            disabled={slide === 0}
            onClick={() => goToSlide(slide - 1)}
            className="grid size-11 place-items-center rounded-full bg-white text-borgona shadow-[0_10px_24px_-16px_rgb(80_1_21/0.8)] ring-1 ring-niebla transition disabled:opacity-35"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <p className="min-w-16 text-center text-sm tabular-nums text-tinta-suave" aria-live="polite">
            {slide + 1} de {visible.length}
          </p>
          <button
            type="button"
            aria-label="Foto siguiente"
            disabled={slide === visible.length - 1}
            onClick={() => goToSlide(slide + 1)}
            className="grid size-11 place-items-center rounded-full bg-white text-borgona shadow-[0_10px_24px_-16px_rgb(80_1_21/0.8)] ring-1 ring-niebla transition disabled:opacity-35"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      ) : null}
      {missing > 0 ? (
        <div className="mt-4">
          <MediaPending label={missing === 1 ? "Una foto todavía se está preparando." : `${missing} fotos todavía se están preparando.`} />
        </div>
      ) : null}

      <dialog
        ref={dialog}
        aria-label="Visor de fotos"
        className="sobre-oscuro m-0 size-full max-h-none max-w-none bg-noche/95 p-0 text-marfil backdrop:bg-noche/80"
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {current ? (
          <figure className="flex size-full flex-col items-center justify-center gap-4 p-4 pt-[max(4rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              className="max-h-[78dvh] w-auto max-w-full rounded-[3px] object-contain"
            />
            {current.caption ? <figcaption className="font-serif text-lg italic text-marfil/85">{current.caption}</figcaption> : null}
          </figure>
        ) : null}
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          aria-label="Cerrar visor"
          className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 grid size-11 place-items-center rounded-full bg-marfil/10 transition hover:bg-marfil/20"
        >
          <X className="size-5" />
        </button>
        {visible.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Foto anterior"
              className="absolute top-1/2 left-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-marfil/10 transition hover:bg-marfil/20"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Foto siguiente"
              className="absolute top-1/2 right-3 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-marfil/10 transition hover:bg-marfil/20"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        ) : null}
      </dialog>
    </>
  );
}
