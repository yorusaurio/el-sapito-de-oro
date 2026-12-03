import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DiscoveredCouponsBar } from "@/components/gifts/discovered-coupons-bar";
import { EnvelopeReveal } from "@/components/surprises/envelope-reveal";
import { NineMonthsOverture } from "@/components/surprises/nine-months";
import { SurpriseBlocks } from "@/components/surprises/surprise-blocks";
import { BeetleMark } from "@/components/ui/beetle-mark";
import { CoverScreen } from "@/components/ui/cover-screen";
import { Ornament } from "@/components/ui/ornament";
import { WaxSeal } from "@/components/ui/wax-seal";
import { parseCalendarDay } from "@/domain/calendar";
import { requireRecipient } from "@/lib/auth/session";
import { loadSurprise, type SurpriseView } from "@/lib/services/experience";

export const metadata: Metadata = { title: "Un sobre · El sapito de oro" };

export default function SurprisePage(props: PageProps<"/sorpresa/[dia]">) {
  return (
    <Suspense
      fallback={
        <CoverScreen>
          <WaxSeal className="w-16 opacity-60" />
        </CoverScreen>
      }
    >
      <Surprise params={props.params} />
    </Suspense>
  );
}

async function Surprise({ params }: Pick<PageProps<"/sorpresa/[dia]">, "params">) {
  const recipient = await requireRecipient();
  const { dia } = await params;
  const result = await loadSurprise(recipient, parseCalendarDay(dia));

  if (result.status === "not-found") notFound();
  if (result.status === "locked") {
    return (
      <CoverScreen>
        <span className="grid size-16 place-items-center rounded-full border border-marfil/20">
          <Lock className="size-5 text-marfil/70" aria-hidden />
        </span>
        <h1 className="mt-8 font-serif text-3xl font-medium italic">Todavía no</h1>
        <p className="mt-4 max-w-xs text-[15px] leading-7 text-marfil/70">
          Este sobre se abre el {result.weekday} {result.date}, a medianoche.
          {result.daysLeft > 1 ? ` Faltan ${result.daysLeft} días.` : " Ya casi."}
        </p>
        <BackToCalendar className="mt-10" />
      </CoverScreen>
    );
  }

  const { view } = result;
  return (
    <main className="noche sobre-oscuro min-h-dvh text-marfil">
      <DiscoveredCouponsBar variant="dark" />
      <div className="seguro-x seguro-abajo mx-auto max-w-3xl pt-4">
        <nav className="flex items-center justify-between" aria-label="Navegación">
          <BackToCalendar />
          <p className="versalitas text-marfil/60">
            {view.finale ? "El último sobre" : `Sobre ${view.day} de 29`}
          </p>
        </nav>

        <EnvelopeReveal
          day={view.day}
          alreadyOpened={view.alreadyOpened}
          finale={view.finale}
          label={`${view.weekday} ${view.date}`}
          cue={view.day === 3 ? "Toca el sello. Hoy son nueve meses." : undefined}
        >
          {view.finale ? <Finale view={view} /> : <Letter view={view} />}
        </EnvelopeReveal>
      </div>
    </main>
  );
}

function Letter({ view }: { view: SurpriseView }) {
  return (
    <NineMonthsOverture active={view.day === 3}>
      <article className="papel mt-6 rounded-[6px] px-6 py-10 text-tinta shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] sm:mt-10 sm:px-14 sm:py-16">
        <LetterHeader view={view} />
        <div className="mt-10">
          <SurpriseBlocks
            blocks={view.blocks}
            videoGateId={`dia-${String(view.day).padStart(2, "0")}`}
            videoGateCatch="Te conozco tan bien, mi amor, tan bien...."
          />
        </div>
        <LetterFooter />
      </article>
      <DayNavigation view={view} />
    </NineMonthsOverture>
  );
}

function Finale({ view }: { view: SurpriseView }) {
  return (
    <>
      <header className="mt-14 text-center sm:mt-20">
        <WaxSeal className="w-20 animate-sello" />
        <p className="versalitas mt-8 text-marfil/70">
          {view.weekday} {view.date} · 2026
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] font-medium italic text-balance sm:text-6xl">
          {view.title}
        </h1>
        {view.epigraph ? (
          <p className="mx-auto mt-6 max-w-md font-serif text-xl leading-snug text-marfil/80 text-balance">
            {view.epigraph}
          </p>
        ) : null}
        {view.placeholder ? <Provisional dark /> : null}
        <Ornament className="mt-10 text-marfil" />
      </header>
      <article className="papel mt-10 rounded-[6px] px-6 py-12 text-tinta shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] sm:px-14 sm:py-16">
        <SurpriseBlocks blocks={view.blocks} chapters />
        <LetterFooter />
      </article>
      <div className="mt-14 flex flex-col items-center text-center">
        <BeetleMark className="w-12 text-marfil/70" />
        <p className="versalitas mt-4 text-marfil/60">Fin del calendario · 1 — 29 de diciembre</p>
        <BackToCalendar className="mt-8" />
      </div>
    </>
  );
}

function LetterHeader({ view }: { view: SurpriseView }) {
  return (
    <header className="text-center">
      {view.day === 3 ? <p className="versalitas mb-4 text-borgona">Nueve meses</p> : null}
      <p className="versalitas text-frambuesa">
        {view.kindLabel} · {view.weekday} {view.date}
      </p>
      <h1 className="mt-4 font-serif text-4xl leading-tight font-medium text-tinta text-balance sm:text-5xl">
        {view.title}
      </h1>
      {view.subtitle ? <p className="mt-3 font-serif text-xl italic text-tinta-suave">{view.subtitle}</p> : null}
      {view.placeholder ? <Provisional /> : null}
      <Ornament className="mt-8 text-borgona" />
    </header>
  );
}

function LetterFooter() {
  return (
    <div className="mt-14 flex justify-center text-borgona/70" aria-hidden>
      <BeetleMark className="w-9" />
    </div>
  );
}

function Provisional({ dark = false }: { dark?: boolean }) {
  return (
    <p
      className={`mx-auto mt-5 inline-block rounded-full border px-3 py-1 text-xs ${
        dark ? "border-marfil/25 text-marfil/70" : "border-niebla text-tinta-suave"
      }`}
    >
      Contenido provisional
    </p>
  );
}

function DayNavigation({ view }: { view: SurpriseView }) {
  return (
    <nav className="mt-10 grid grid-cols-2 gap-3" aria-label="Otros sobres">
      {view.previousDay ? (
        <Link
          href={`/sorpresa/${view.previousDay}`}
          className="flex h-12 items-center gap-2 rounded-full border border-marfil/20 px-5 text-sm text-marfil/85 transition hover:bg-marfil/10"
        >
          <ArrowLeft className="size-4" aria-hidden /> Sobre {view.previousDay}
        </Link>
      ) : (
        <span />
      )}
      {view.nextDay ? (
        <Link
          href={`/sorpresa/${view.nextDay}`}
          className="flex h-12 items-center justify-end gap-2 rounded-full border border-marfil/20 px-5 text-sm text-marfil/85 transition hover:bg-marfil/10"
        >
          Sobre {view.nextDay} <ArrowRight className="size-4" aria-hidden />
        </Link>
      ) : null}
    </nav>
  );
}

function BackToCalendar({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/calendario"
      className={`inline-flex h-11 items-center gap-2 rounded-full px-2 text-sm text-marfil/80 transition hover:text-marfil ${className}`}
    >
      <ArrowLeft className="size-4" aria-hidden /> Calendario
    </Link>
  );
}
