"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

const STORAGE_KEY = "sapito:nine-months:dia-03";
/** Cuando la frase ya está en pantalla, se puede entrar a la carta. */
const SETTLE_MS = 3400;
const LEAVE_MS = 780;

type Phase = "hold" | "play" | "leave" | "done";

/**
 * Obertura del día 3, la primera vez que se abre el sobre en este dispositivo.
 * El anillo, el 9 y los nueve puntos quedan en calma; después se revela la carta.
 */
export function NineMonthsOverture({ active, children }: { active: boolean; children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>(active ? "hold" : "done");
  const [still, setStill] = useState(false);
  const [settled, setSettled] = useState(false);
  const titleId = useId();
  const enterRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!active) return;
    let seen = false;
    try {
      seen = window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) {
      setPhase("done");
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduced);
    setPhase("play");
  }, [active]);

  useEffect(() => {
    if (phase !== "play") return;
    const timer = setTimeout(() => setSettled(true), still ? 0 : SETTLE_MS);
    return () => clearTimeout(timer);
  }, [phase, still]);

  useEffect(() => {
    if (settled) enterRef.current?.focus();
  }, [settled]);

  useEffect(() => {
    if (phase !== "leave") return;
    const timer = setTimeout(() => setPhase("done"), LEAVE_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  const dismiss = useCallback(() => {
    if (phase !== "play") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* Si el navegador bloquea el almacenamiento, la obertura simplemente no se recuerda. */
    }
    setPhase(still ? "done" : "leave");
  }, [phase, still]);

  useEffect(() => {
    if (phase !== "play") return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, dismiss]);

  if (!active || phase === "done") return children;

  const playing = phase === "play" || phase === "leave";

  const overlay = (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`noche fixed inset-0 z-50 flex flex-col text-marfil transition duration-700 ease-carta ${
          phase === "leave" ? "pointer-events-none opacity-0" : "opacity-100"
        } ${playing ? (still ? "nine-months-still" : "nine-months-play") : ""}`}
        onClick={() => {
          if (settled) dismiss();
        }}
      >
        {playing ? (
          <>
          <p id={titleId} className="sr-only">
            Nueve meses
          </p>
          <div className="seguro-x flex justify-end pt-6">
            <button
              type="button"
              onClick={dismiss}
              className="nine-rise versalitas text-marfil/50 transition hover:text-marfil"
              style={{ animationDelay: "480ms" }}
            >
              Saltar
            </button>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
            <div className="relative grid place-items-center">
              <svg viewBox="0 0 180 180" className="size-44 sm:size-52" aria-hidden>
                <circle className="nine-ring" cx="90" cy="90" r="78" fill="none" stroke="rgb(255 249 245 / 0.7)" strokeWidth="0.6" />
              </svg>
              <p
                className="nine-rise absolute font-serif text-[6.5rem] leading-none font-medium italic sm:text-[7.5rem]"
                style={{ animationDelay: "620ms" }}
                aria-hidden
              >
                9
              </p>
            </div>

            <p className="nine-rise versalitas mt-2 text-marfil/75" style={{ animationDelay: "1180ms" }} aria-hidden>
              meses
            </p>

            <ol className="mt-8 flex items-center justify-center gap-2.5" aria-hidden>
              {Array.from({ length: 9 }, (_, index) => (
                <li
                  key={index}
                  className={`nine-dot size-1.5 rounded-full ${
                    index === 8 ? "bg-frambuesa shadow-[0_0_0_4px_rgb(182_35_71/0.28)]" : "bg-marfil/55"
                  }`}
                  style={{ animationDelay: `${1500 + index * 70}ms` }}
                />
              ))}
            </ol>

            <p
              className="nine-rise mt-10 max-w-sm font-serif text-2xl leading-snug italic text-balance sm:text-3xl"
              style={{ animationDelay: "2140ms" }}
            >
              Hoy no es solo un sobre.
            </p>
            <p
              className="nine-rise mt-3 font-serif text-lg text-marfil/75 italic"
              style={{ animationDelay: "2620ms" }}
            >
              Hoy cumplimos nueve meses.
            </p>

            <button
              ref={enterRef}
              type="button"
              onClick={dismiss}
              className="nine-rise mt-10 h-12 rounded-full border border-marfil/35 px-7 text-sm text-marfil transition hover:bg-marfil/10"
              style={{ animationDelay: still ? "0ms" : "3180ms" }}
              tabIndex={settled ? 0 : -1}
            >
              Leer la carta
            </button>
          </div>
          </>
        ) : (
          <p id={titleId} className="sr-only">
            Nueve meses
          </p>
        )}
      </div>
  );

  return (
    <>
      <div inert>{children}</div>
      {mounted ? createPortal(overlay, document.body) : overlay}
    </>
  );
}
