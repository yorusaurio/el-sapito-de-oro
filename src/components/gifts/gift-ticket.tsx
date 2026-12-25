"use client";

import { Download, Gift as GiftIcon, MessageCircle, Sparkles, Ticket } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { claimGift } from "@/app/actions";
import { GiftQr } from "@/components/gifts/gift-qr";
import { useVideoGate } from "@/components/media/video-gate";
import type { GiftClaimView, GiftView } from "@/domain/views";
import { openClaimWhatsApp } from "@/lib/gifts/claim-notify";
import { downloadGiftPdf } from "@/lib/gifts/gift-pdf";

type AvailableGift = Extract<GiftView, { available: true }>;

const kindLabel = { cupon: "Cupón", regalo: "Regalo", experiencia: "Experiencia" } as const;
const kindIcon = { cupon: Ticket, regalo: GiftIcon, experiencia: Sparkles } as const;

const claimDate = new Intl.DateTimeFormat("es-PE", {
  day: "numeric",
  month: "long",
  timeZone: "America/Lima",
});

export function GiftTicket({ gift, note }: { gift: AvailableGift; note?: string }) {
  const router = useRouter();
  const { active: videoGate, watched, catchPhrase } = useVideoGate();
  const [claim, setClaim] = useState<GiftClaimView | null>(gift.claim);
  const [justClaimed, setJustClaimed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [caught, setCaught] = useState(false);
  const [pdfPending, setPdfPending] = useState(false);
  const [pending, startTransition] = useTransition();
  const Icon = kindIcon[gift.kind];
  const locked = videoGate && !watched && !claim;

  const notifyPayload = {
    title: gift.title,
    kind: gift.kind,
    description: gift.description,
    code: gift.code,
    claimUrl: gift.claimUrl,
    redeem: gift.redeem,
  };

  const onClaim = () => {
    setError(null);
    if (locked) {
      setCaught(true);
      return;
    }
    setCaught(false);
    startTransition(async () => {
      try {
        const result = await claimGift(gift.code);
        if (result.status === "claimed") {
          setClaim(result.claim);
          setJustClaimed(result.newlyClaimed);
          router.refresh();
          if (result.newlyClaimed) {
            openClaimWhatsApp(notifyPayload, result.claim.claimedAt);
          }
        } else {
          setError("Este regalo no está disponible para reclamar.");
        }
      } catch {
        setError("No pudimos guardar la reclamación. Inténtalo de nuevo.");
      }
    });
  };

  const onDownloadPdf = () => {
    setError(null);
    setPdfPending(true);
    void downloadGiftPdf({ ...gift, claim }, note)
      .catch(() => setError("No se pudo generar el PDF. Inténtalo de nuevo."))
      .finally(() => setPdfPending(false));
  };

  return (
    <article data-cupon className="relative mx-auto w-full max-w-md" aria-labelledby={`regalo-${gift.code}`}>
      <div className="papel relative overflow-hidden rounded-2xl shadow-[0_24px_48px_-28px_rgb(80_1_21/0.85)] ring-1 ring-niebla">
        <div className="h-1.5 bg-gradient-to-r from-frambuesa via-borgona to-noche" aria-hidden />
        <div className="px-7 pt-7 pb-6 text-center">
          <p className="versalitas flex items-center justify-center gap-2 text-frambuesa">
            <Icon className="size-3.5" aria-hidden />
            {kindLabel[gift.kind]}
          </p>
          <h2 id={`regalo-${gift.code}`} className="mt-3 font-serif text-3xl leading-tight font-medium text-tinta text-balance">
            {gift.title}
          </h2>
          <div className="mt-4 space-y-3 text-[15px] leading-7 text-tinta/80 text-pretty">
            {gift.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {note ? <p className="mt-4 font-serif text-lg italic text-borgona">{note}</p> : null}
        </div>

        <div className="relative" aria-hidden>
          <span className="absolute top-1/2 -left-3 size-6 -translate-y-1/2 rounded-full bg-marfil ring-1 ring-niebla" />
          <span className="absolute top-1/2 -right-3 size-6 -translate-y-1/2 rounded-full bg-marfil ring-1 ring-niebla" />
          <div className="mx-6 border-t border-dashed border-niebla" />
        </div>

        <div className="px-7 pt-6 pb-4 text-center" aria-live="polite">
          {claim ? (
            <div className="flex flex-col items-center">
              <span
                className={`inline-flex -rotate-3 flex-col items-center rounded-md border-2 border-frambuesa/80 px-5 py-2 text-frambuesa ${justClaimed ? "animate-sello" : ""}`}
              >
                <span className="versalitas !tracking-[0.25em]">Reclamado</span>
                <span className="font-serif text-lg italic">{claimDate.format(new Date(claim.claimedAt))}</span>
              </span>
              {gift.redeem ? <p className="mt-5 text-sm leading-6 text-tinta-suave">{gift.redeem}</p> : null}
              <button
                type="button"
                onClick={() => openClaimWhatsApp(notifyPayload, claim.claimedAt)}
                className="mt-5 inline-flex h-11 w-full max-w-xs items-center justify-center gap-2 rounded-full border border-niebla bg-white/80 px-5 text-sm text-borgona transition hover:bg-white"
              >
                <MessageCircle className="size-4" aria-hidden />
                Avisar por WhatsApp
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                onClick={onClaim}
                disabled={pending}
                className="inline-flex h-12 w-full max-w-xs items-center justify-center rounded-full bg-borgona px-8 text-[15px] font-medium text-marfil shadow-[0_12px_24px_-14px_rgb(80_1_21/0.9)] transition hover:bg-frambuesa active:scale-[0.98] disabled:opacity-70"
              >
                {pending ? "Guardando…" : locked ? "Reclamar (casi…)" : "Reclamar"}
              </button>
              <p className="mt-3 text-xs text-tinta-suave">
                {locked
                  ? "Primero termina el videíto. Luego sí podrás reclamar."
                  : "Solo puede reclamarse una vez. Se abrirá WhatsApp para avisarme."}
              </p>
            </>
          )}
          {caught && locked ? (
            <p className="mt-4 font-serif text-lg italic text-borgona text-balance" role="status">
              {catchPhrase}
            </p>
          ) : null}
          {error ? <p className="mt-3 text-sm text-frambuesa">{error}</p> : null}
          {gift.placeholder ? <p className="mt-4 text-xs text-tinta-suave">Regalo provisional de prueba.</p> : null}
        </div>

        <div className="border-t border-dashed border-niebla/80 px-7 pt-5 pb-7">
          <GiftQr url={gift.claimUrl} title={gift.title} />
          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={pdfPending}
            className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-niebla px-5 text-sm text-tinta transition hover:bg-white/80 disabled:opacity-70"
          >
            <Download className="size-4" aria-hidden />
            {pdfPending ? "Preparando PDF…" : "Guardar cupón en PDF"}
          </button>
        </div>
      </div>
    </article>
  );
}
