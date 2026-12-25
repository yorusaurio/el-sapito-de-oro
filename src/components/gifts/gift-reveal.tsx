"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useVideoGate } from "@/components/media/video-gate";

type Stage = "sealed" | "opening" | "open";

const OPENING_MS = 1600;
const storageKey = (code: string) => `sapito:gift-unwrapped:${code}`;

interface GiftRevealProps {
  code: string;
  /** Si ya estaba reclamado, salta el suspenso. */
  alreadyClaimed: boolean;
  /** En /cupones o /regalo no hace falta el regalito cerrado. */
  initiallyOpen?: boolean;
  children: ReactNode;
}

/**
 * Regalito cerrado con suspenso: al tocarlo se abre y recién entonces
 * aparece el cupón. Recuerda el gesto en este dispositivo.
 * Si hay video gate activo, no se abre hasta terminarlo.
 */
export function GiftReveal({ code, alreadyClaimed, initiallyOpen = false, children }: GiftRevealProps) {
  const { active: videoGate, watched, catchPhrase } = useVideoGate();
  const [stage, setStage] = useState<Stage>(() =>
    initiallyOpen || alreadyClaimed ? "open" : "sealed",
  );
  const [ready, setReady] = useState(initiallyOpen || alreadyClaimed);
  const [caught, setCaught] = useState(false);

  useEffect(() => {
    if (initiallyOpen || alreadyClaimed) {
      setStage("open");
      setReady(true);
      return;
    }
    try {
      if (window.localStorage.getItem(storageKey(code)) === "1") {
        setStage("open");
        setReady(true);
      }
    } catch {
      /* private mode */
    }
  }, [alreadyClaimed, code, initiallyOpen]);

  useEffect(() => {
    if (stage !== "opening") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => {
      setStage("open");
      try {
        window.localStorage.setItem(storageKey(code), "1");
      } catch {
        /* private mode */
      }
    }, reduced ? 0 : OPENING_MS);
    return () => clearTimeout(timer);
  }, [stage, code]);

  if (stage === "open") {
    return (
      <div className="animate-aparecer" data-gift-open={ready ? "remembered" : "fresh"}>
        {children}
      </div>
    );
  }

  const opening = stage === "opening";
  const locked = videoGate && !watched && !alreadyClaimed && !initiallyOpen;

  return (
    <div className="flex flex-col items-center py-4">
      <button
        type="button"
        disabled={opening}
        onClick={() => {
          if (locked) {
            setCaught(true);
            return;
          }
          setCaught(false);
          setStage("opening");
        }}
        className="group relative focus-visible:outline-offset-8"
        aria-label={locked ? "El regalito todavía está cerrado" : "Abrir el regalito"}
      >
        <span className="pointer-events-none absolute inset-0 -m-8" aria-hidden>
          <span
            className={`absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-frambuesa/70 ${
              opening ? "animate-gift-spark a" : "opacity-0"
            }`}
          />
          <span
            className={`absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-borgona/80 ${
              opening ? "animate-gift-spark b" : "opacity-0"
            }`}
          />
          <span
            className={`absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marfil ${
              opening ? "animate-gift-spark c" : "opacity-0"
            }`}
          />
        </span>

        <span
          className={`relative block h-36 w-36 [perspective:900px] ${
            opening ? "" : "animate-gift-float group-hover:scale-[1.03]"
          } transition duration-500 ${locked ? "opacity-90" : ""}`}
        >
          <span
            className={`absolute inset-x-5 bottom-3 top-14 rounded-md bg-gradient-to-b from-borgona to-noche shadow-[0_22px_40px_-24px_rgb(0_0_0/0.85)] transition duration-700 ease-carta ${
              opening ? "translate-y-3 scale-95 opacity-90" : ""
            }`}
          >
            <span data-liston className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-gradient-to-b from-frambuesa to-vino" />
            <span data-liston className="absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-gradient-to-r from-transparent via-frambuesa to-transparent opacity-90" />
          </span>

          <span
            className={`absolute inset-x-3 top-8 h-12 origin-bottom rounded-md bg-gradient-to-b from-frambuesa to-borgona shadow-[0_10px_24px_-16px_rgb(0_0_0/0.7)] transition duration-700 ease-carta ${
              opening ? "opacity-40" : "group-hover:-translate-y-0.5"
            }`}
            style={{
              transformStyle: "preserve-3d",
              transform: opening ? "translateY(-2.5rem) rotateX(-78deg)" : undefined,
            }}
          >
            <span data-liston className="absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-vino/50" />
            <span data-liston className="absolute -top-3 left-1/2 size-7 -translate-x-1/2 rounded-full bg-gradient-to-br from-marfil to-niebla shadow-[0_4px_10px_-4px_rgb(80_1_21/0.55)] ring-1 ring-niebla/80" />
            <span data-liston className="absolute -top-1 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-frambuesa" />
          </span>

          <span
            className={`absolute inset-x-8 top-10 h-16 rounded-full bg-marfil/30 blur-md transition duration-700 ${
              opening ? "scale-150 opacity-100" : "scale-50 opacity-0"
            }`}
            aria-hidden
          />
        </span>
      </button>

      <p className="versalitas mt-6 text-center text-frambuesa" aria-live="polite">
        {opening ? "Abriendo…" : locked ? "Primero el videíto" : "Hay un regalito esperándote"}
      </p>
      {!opening ? (
        <p className="mt-2 max-w-[18rem] text-center font-serif text-lg italic text-tinta-suave text-balance">
          {locked
            ? "Termina el video y luego podrás abrirlo"
            : "Tócalo para descubrir qué hay dentro"}
        </p>
      ) : null}
      {caught && locked ? (
        <p className="mt-4 max-w-sm text-center font-serif text-xl leading-snug italic text-borgona text-balance animate-aparecer" role="status">
          {catchPhrase}
        </p>
      ) : null}
    </div>
  );
}
