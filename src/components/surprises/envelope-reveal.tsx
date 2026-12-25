"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { markSurpriseOpened } from "@/app/actions";
import { SealTree } from "@/components/surprises/christmas";
import { WaxSeal } from "@/components/ui/wax-seal";

type Stage = "sealed" | "opening" | "open";

const OPENING_MS = 1100;

interface EnvelopeRevealProps {
  day: number;
  alreadyOpened: boolean;
  finale: boolean;
  label: string;
  /** Frase del sello. Si no se pasa, usa la del calendario. */
  cue?: string;
  /** Sobre envuelto con listón dorado y un arbolito en el sello. */
  christmas?: boolean;
  children: ReactNode;
}

/**
 * Sobre cerrado que se abre con un gesto. El contenido ya fue autorizado por
 * el servidor; al abrirlo se registra la sorpresa como descubierta.
 */
export function EnvelopeReveal({ day, alreadyOpened, finale, label, cue, christmas = false, children }: EnvelopeRevealProps) {
  const router = useRouter();
  const [stage, setStage] = useState<Stage>(alreadyOpened ? "open" : "sealed");
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (alreadyOpened) {
      void markSurpriseOpened(day).then(() => router.refresh());
    }
  }, [alreadyOpened, day, router]);

  useEffect(() => {
    if (stage !== "opening") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setStage("open"), reduced ? 0 : OPENING_MS);
    return () => clearTimeout(timer);
  }, [stage]);

  useEffect(() => {
    if (stage === "open" && !alreadyOpened) content.current?.focus({ preventScroll: true });
  }, [stage, alreadyOpened]);

  if (stage === "open") {
    return (
      <div ref={content} tabIndex={-1} className="outline-none animate-aparecer">
        {children}
      </div>
    );
  }

  const opening = stage === "opening";
  return (
    <div className="flex min-h-[70dvh] flex-col items-center justify-center py-10">
      <button
        type="button"
        disabled={opening}
        onClick={() => {
          setStage("opening");
          void markSurpriseOpened(day).then(() => router.refresh());
        }}
        className="group relative w-[min(86vw,22rem)] [perspective:1200px] focus-visible:outline-offset-8"
        aria-label={`Abrir el sobre del ${label}`}
      >
        <span
          className={`relative block aspect-[7/5] rounded-md bg-gradient-to-b from-borgona to-vino shadow-[0_30px_60px_-30px_rgb(0_0_0/0.8)] transition duration-700 ease-carta ${
            opening ? "translate-y-6" : "group-hover:-translate-y-1"
          }`}
        >
          <span
            className={`papel absolute inset-x-3 top-3 bottom-3 rounded-sm transition duration-700 ease-carta ${
              opening ? "-translate-y-[45%] delay-500" : ""
            }`}
            aria-hidden
          />
          <span
            className="absolute inset-0 rounded-md bg-gradient-to-b from-vino to-borgona"
            style={{ clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)" }}
            aria-hidden
          />
          <span
            className={`absolute inset-x-0 top-0 h-[58%] origin-top bg-frambuesa transition duration-700 ease-carta [backface-visibility:hidden] ${
              opening ? "[transform:rotateX(180deg)]" : ""
            }`}
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
            aria-hidden
          />
          {christmas ? (
            <span
              className={`absolute inset-0 rounded-md ring-2 ring-[#c9a14a] transition duration-500 ${opening ? "opacity-0" : ""}`}
              aria-hidden
            >
              <span className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-r from-[#a98332] via-[#ecd18a] to-[#a98332] shadow-md" />
              <span className="absolute inset-x-0 top-[58%] h-6 -translate-y-1/2 bg-gradient-to-b from-[#a98332] via-[#ecd18a] to-[#a98332] shadow-md" />
            </span>
          ) : null}
          <span
            className={`absolute top-[58%] left-1/2 -translate-x-1/2 -translate-y-1/2 transition duration-500 ${
              opening ? "scale-75 opacity-0" : ""
            }`}
          >
            {christmas ? (
              <WaxSeal className="w-24 ring-2 ring-[#ecd18a]">
                <SealTree />
              </WaxSeal>
            ) : (
              <WaxSeal className={finale ? "w-20" : "w-16"} />
            )}
          </span>
        </span>
      </button>
      <p className="versalitas mt-10 text-marfil/70" aria-live="polite">
        {opening ? "Abriendo…" : (cue ?? (finale ? "Toca para abrir el último sobre" : "Toca el sello para abrir"))}
      </p>
    </div>
  );
}
