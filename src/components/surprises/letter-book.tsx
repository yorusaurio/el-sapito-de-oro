"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type TransitionEvent,
} from "react";
import type { LetterContent } from "@/content/types";
import {
  paginateByParagraph,
  piecesFromLetter,
  type LetterPiece,
  type LetterRole,
} from "@/lib/letter-pages";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const PROSE = "font-serif text-[1.24rem] leading-[1.75] text-tinta sm:text-[1.32rem]";
const PAGE_PAD = "px-3.5 pt-7 pb-12 sm:px-6";
const TURN_MS = 760;
const TURN_EASE = "cubic-bezier(0.22, 0.61, 0.36, 1)";

type Turn = {
  dir: 1 | -1;
  from: number;
  to: number;
  phase: "prep" | "go";
};

function classNameFor(role: LetterRole, previous: LetterRole | null): string {
  const gap =
    previous === null
      ? ""
      : previous === "closing" && role === "signature"
        ? "mt-1 "
        : role === "closing" || role === "signature"
          ? "mt-8 "
          : "mt-5 ";
  if (role === "greeting") return `${gap}italic text-borgona`;
  if (role === "closing") return `${gap}text-right italic text-tinta/80`;
  if (role === "signature") return `${gap}text-right text-2xl italic text-borgona`;
  return gap.trim();
}

function PageBody({ pieces }: { pieces: readonly LetterPiece[] }) {
  return (
    <>
      {pieces.map((piece, index) => (
        <p key={`${piece.role}-${index}`} className={classNameFor(piece.role, pieces[index - 1]?.role ?? null)}>
          {piece.text}
        </p>
      ))}
    </>
  );
}

function PageFace({
  pieces,
  folio,
}: {
  pieces: readonly LetterPiece[];
  folio: number;
}) {
  return (
    <div className="papel absolute inset-0 overflow-hidden rounded-[4px] shadow-[0_22px_40px_-28px_rgb(53_21_31/0.55)] ring-1 ring-tinta/10">
      <div className={`h-full overflow-hidden ${PAGE_PAD} ${PROSE} text-pretty`}>
        <PageBody pieces={pieces} />
      </div>
      <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center font-serif text-sm text-tinta-suave" aria-hidden>
        {folio}
      </p>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-tinta/10 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-tinta/[0.05] to-transparent" />
    </div>
  );
}

function PhotoFace({ src, alt, folio }: { src: string | null; alt: string; folio: number }) {
  return (
    <div className="papel absolute inset-0 flex flex-col overflow-hidden rounded-[4px] shadow-[0_22px_40px_-28px_rgb(53_21_31/0.55)] ring-1 ring-tinta/10">
      <div className="flex min-h-0 flex-1 items-center justify-center px-3 pt-4 pb-11 sm:px-5">
        {src ? (
          // URL firmada y temporal: no pasa por el optimizador.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={alt} className="max-h-full max-w-full object-contain" />
        ) : (
          <p className="px-6 text-center font-serif text-lg italic text-tinta-suave">Una foto todavía se está preparando.</p>
        )}
      </div>
      <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center font-serif text-sm text-tinta-suave" aria-hidden>
        {folio}
      </p>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-gradient-to-r from-tinta/10 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-gradient-to-l from-tinta/[0.05] to-transparent" />
    </div>
  );
}

function pageSignature(pages: readonly (readonly LetterPiece[])[]): string {
  return pages.map((page) => page.map((piece) => `${piece.role}:${piece.text}`).join("\n")).join("\n---\n");
}

function measureHeight(host: HTMLElement, page: readonly LetterPiece[], width: number): number {
  host.className = `${PROSE} text-pretty`;
  host.style.width = `${width}px`;
  host.replaceChildren();
  page.forEach((piece, index) => {
    const paragraph = document.createElement("p");
    paragraph.className = classNameFor(piece.role, page[index - 1]?.role ?? null);
    paragraph.textContent = piece.text;
    host.append(paragraph);
  });
  return host.scrollHeight;
}

function sheetFloor(): number {
  const root = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
  return Math.max(32 * root, Math.min(window.innerHeight * 0.78, 46 * root));
}

export function LetterBook({
  letter,
  photo = null,
  children,
}: {
  letter: LetterContent;
  photo?: { src: string | null; alt: string } | null;
  children?: ReactNode;
}) {
  const pieces = useMemo(
    () => piecesFromLetter(letter),
    [letter.greeting, letter.paragraphs, letter.closing, letter.signature],
  );
  const bodyRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef("");
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const [pages, setPages] = useState<LetterPiece[][] | null>(null);
  const [pageHeights, setPageHeights] = useState<number[]>([]);
  const [frame, setFrame] = useState<{ floor: number; padY: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);

  useIsoLayoutEffect(() => {
    const body = bodyRef.current;
    const host = measureRef.current;
    if (!body || !host) return;

    let cancelled = false;
    const run = () => {
      if (cancelled) return;
      const styles = getComputedStyle(body);
      const width = body.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
      const padY = parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);
      if (width < 40) return;

      const floor = sheetFloor();
      const next = paginateByParagraph(pieces, () => true, 2);
      const resolved = next.length > 0 ? next : [pieces];
      const heights = resolved.map((page) => measureHeight(host, page, width));
      const signature = `${pageSignature(resolved)}|${heights.join(",")}|${Math.round(floor)}|${Math.round(padY)}`;
      if (signature === signatureRef.current) return;
      signatureRef.current = signature;
      setPages(resolved);
      setPageHeights(heights);
      setFrame({ floor, padY });
      const lastIndex = resolved.length + (photo ? 1 : 0) - 1;
      setIndex((current) => Math.min(current, Math.max(lastIndex, 0)));
    };

    run();
    const shell = body.parentElement;
    const observer = new ResizeObserver(run);
    observer.observe(body);
    if (shell) observer.observe(shell);
    void document.fonts?.ready.then(run);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [pieces, photo?.src, photo?.alt]);

  useEffect(() => {
    if (turn?.phase !== "prep") return;
    const frame = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTurn((current) => (current?.phase === "prep" ? { ...current, phase: "go" } : current));
      });
    });
    return () => cancelAnimationFrame(frame);
  }, [turn]);

  useEffect(() => {
    if (turn?.phase !== "go") return;
    const timeout = window.setTimeout(() => {
      setIndex(turn.to);
      setTurn(null);
    }, TURN_MS + 180);
    return () => window.clearTimeout(timeout);
  }, [turn]);

  const textCount = pages?.length ?? 0;
  const total = textCount + (photo ? 1 : 0);
  const underIndex = turn ? (turn.dir === 1 ? turn.to : turn.from) : index;
  const safeIndex = Math.min(Math.max(underIndex, 0), Math.max(total - 1, 0));
  const photoIndex = textCount;
  const showingPhoto = Boolean(photo) && textCount > 0 && safeIndex === photoIndex;
  const underPieces = showingPhoto ? [] : (pages?.[safeIndex] ?? []);
  const remaining = Math.max(0, total - 1 - index);

  const go = (dir: 1 | -1) => {
    if (turn || !pages) return;
    const to = index + dir;
    if (to < 0 || to >= total) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIndex(to);
      return;
    }
    setTurn({ dir, from: index, to, phase: "prep" });
  };

  const finish = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.propertyName !== "transform" || event.target !== event.currentTarget || !turn) return;
    setIndex(turn.to);
    setTurn(null);
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    drag.current = null;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    go(dx < 0 ? 1 : -1);
  };

  const leafIndex = turn ? (turn.dir === 1 ? turn.from : turn.to) : -1;
  const leafIsPhoto = Boolean(photo) && textCount > 0 && leafIndex === photoIndex;
  const leafPieces = !leafIsPhoto && leafIndex >= 0 ? pages?.[leafIndex] : null;
  const leafAngle = turn ? (turn.dir === 1 ? (turn.phase === "go" ? -180 : 0) : turn.phase === "go" ? 0 : -180) : 0;
  const onLastPage = Boolean(pages && total > 0 && index === total - 1 && turn === null);
  const textHeightAt = (pageIndex: number) => (pageIndex < 0 || pageIndex >= textCount ? 0 : (pageHeights[pageIndex] ?? 0));
  const activeContent = Math.max(
    showingPhoto ? 0 : textHeightAt(safeIndex),
    turn && !leafIsPhoto ? textHeightAt(leafIndex) : 0,
  );
  const sheetHeight = frame ? Math.ceil(Math.max(frame.floor, activeContent + frame.padY + 12)) : null;

  return (
    <section aria-label="Páginas de la carta" onKeyDown={(event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(-1);
      }
    }}>
      <div className="relative -mx-4 sm:-mx-10">
        {remaining > 1 ? (
          <div className="absolute inset-y-2 right-0 left-0 translate-x-2 rounded-[4px] bg-[#eadfd9]" aria-hidden />
        ) : null}
        {remaining > 0 ? (
          <div className="absolute inset-y-1 right-0 left-0 translate-x-1 rounded-[4px] bg-[#f3e8e3]" aria-hidden />
        ) : null}

        <div
          className="relative z-10 min-h-[clamp(32rem,78svh,46rem)] touch-pan-y [perspective:1800px]"
          style={sheetHeight ? { height: sheetHeight } : undefined}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            drag.current = null;
          }}
        >
          <div
            ref={bodyRef}
            className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-0 overflow-hidden opacity-0 ${PAGE_PAD} ${PROSE} text-pretty`}
            aria-hidden
          >
            <div ref={measureRef} />
          </div>
          {showingPhoto && photo ? (
            <PhotoFace src={photo.src} alt={photo.alt} folio={safeIndex + 1} />
          ) : (
            <PageFace pieces={underPieces} folio={safeIndex + 1} />
          )}
          {turn && (leafIsPhoto || leafPieces) ? (
            <div
              className="absolute inset-0 z-10 [transform-style:preserve-3d]"
              style={{
                transform: `rotateY(${leafAngle}deg)`,
                transformOrigin: "left center",
                transition: turn.phase === "go" ? `transform ${TURN_MS}ms ${TURN_EASE}` : "none",
              }}
              onTransitionEnd={finish}
              aria-hidden
            >
              <div className="absolute inset-0 [backface-visibility:hidden]">
                {leafIsPhoto && photo ? (
                  <PhotoFace src={photo.src} alt={photo.alt} folio={leafIndex + 1} />
                ) : (
                  <PageFace pieces={leafPieces ?? []} folio={leafIndex + 1} />
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-tinta/20 via-tinta/5 to-transparent transition-opacity duration-700"
                  style={{ opacity: turn.phase === "go" ? 1 : 0 }}
                />
              </div>
              <div
                className="absolute inset-0 rounded-[4px] [backface-visibility:hidden]"
                style={{
                  transform: "rotateY(180deg)",
                  background: "linear-gradient(90deg, #e4d5cf 0%, #f4ebe6 20%, #fbf7f4 100%)",
                }}
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          disabled={!pages || index === 0 || turn !== null}
          aria-label="Página anterior"
          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-niebla px-3.5 text-sm text-tinta transition hover:border-frambuesa/40 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-35"
        >
          <ArrowLeft className="size-4" aria-hidden /> Anterior
        </button>
        <p className="versalitas text-center text-tinta-suave" aria-live="polite">
          {pages ? `${index + 1} de ${total}` : "…"}
        </p>
        <button
          type="button"
          onClick={() => go(1)}
          disabled={!pages || total === 0 || index >= total - 1 || turn !== null}
          aria-label="Página siguiente"
          className="inline-flex h-11 items-center gap-1.5 rounded-full border border-niebla px-3.5 text-sm text-tinta transition hover:border-frambuesa/40 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-35"
        >
          Siguiente <ArrowRight className="size-4" aria-hidden />
        </button>
      </div>
      {onLastPage && children ? <div className="mt-12 space-y-12 animate-aparecer">{children}</div> : null}
    </section>
  );
}
