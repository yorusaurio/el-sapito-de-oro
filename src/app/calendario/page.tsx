import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CalendarGrid } from "@/components/calendar/calendar-grid";
import { CalendarLiveness } from "@/components/calendar/calendar-liveness";
import { DiscoveredCouponsBar } from "@/components/gifts/discovered-coupons-bar";
import { BeetleMark } from "@/components/ui/beetle-mark";
import { Ornament } from "@/components/ui/ornament";
import type { SiteCopy } from "@/content/site";
import { TOTAL_DAYS, weekdayLabel } from "@/domain/calendar";
import { requireRecipient } from "@/lib/auth/session";
import { loadSiteCopy } from "@/lib/data/catalog";
import { loadCalendar, type CalendarView } from "@/lib/services/experience";

export const metadata: Metadata = { title: "Calendario · El sapito de oro" };

export default function CalendarPage() {
  return (
    <main className="papel min-h-dvh">
      <DiscoveredCouponsBar />
      <div className="seguro-x seguro-abajo mx-auto max-w-5xl pt-6 sm:pt-10">
        <Suspense fallback={<CalendarSkeleton />}>
          <CalendarShell />
        </Suspense>
      </div>
    </main>
  );
}

async function CalendarShell() {
  const site = await loadSiteCopy();
  return (
    <>
      <header className="flex flex-col items-center text-center">
        <BeetleMark className="w-11 text-borgona" />
        <p className="versalitas mt-4 text-tinta-suave">{site.name}</p>
      </header>
      <Calendar site={site} />
    </>
  );
}

async function Calendar({ site }: { site: SiteCopy }) {
  const recipient = await requireRecipient();
  const view = await loadCalendar(recipient);
  const pending = view.days.filter((day) => day.state === "available");
  const opened = view.days.filter((day) => day.state === "discovered");

  return (
    <>
      <CalendarLiveness nextUnlockAt={view.nextUnlockAt} />
      <section className="mt-3 flex flex-col items-center text-center animate-aparecer" aria-labelledby="saludo">
        <h1 id="saludo" className="font-serif text-4xl font-medium italic tracking-tight text-tinta sm:text-5xl">
          {`Para ${view.recipientName}`}
        </h1>
        <TodayLine view={view} />
        <p className="mt-5 max-w-md font-serif text-lg leading-snug text-tinta/80 text-balance">
          {phaseMessage(view, site)}
        </p>
        <Countdown view={view} />
      </section>

      <section className="mt-10 sm:mt-14" aria-label="Calendario de sobres">
        <CalendarGrid days={view.days} today={view.today} />
        <Legend />
      </section>

      {pending.length > 0 || opened.length > 0 ? (
        <section className="mx-auto mt-14 max-w-2xl" aria-labelledby="archivo">
          <Ornament className="text-borgona" />
          <h2 id="archivo" className="mt-6 text-center font-serif text-2xl font-medium italic text-tinta">
            Tus sobres
          </h2>
          {pending.length > 0 ? (
            <ArchiveList title="Por abrir" days={pending} />
          ) : null}
          {opened.length > 0 ? <ArchiveList title="Ya descubiertos" days={opened} /> : null}
        </section>
      ) : null}

      <footer className="mt-16 text-center">
        <Link href="/?bienvenida" className="text-sm text-tinta-suave underline decoration-niebla underline-offset-4 hover:text-borgona">
          Volver a leer la bienvenida
        </Link>
      </footer>
    </>
  );
}

function TodayLine({ view }: { view: CalendarView }) {
  if (view.today === null) return null;
  return (
    <p className="versalitas mt-4 text-tinta-suave">
      Hoy · {weekdayLabel(view.today)} {view.today} de diciembre · sobre {view.today} de {TOTAL_DAYS}
    </p>
  );
}

function phaseMessage(view: CalendarView, site: SiteCopy): string {
  switch (view.phase) {
    case "before":
      return site.calendar.before;
    case "birthday":
      return site.calendar.birthday;
    case "after":
      return site.calendar.after;
    default:
      return site.calendar.anticipation;
  }
}

function Countdown({ view }: { view: CalendarView }) {
  let text: string | null = null;
  if (view.phase === "before") {
    text = view.daysUntilStart === 1 ? "Falta 1 día para el primer sobre" : `Faltan ${view.daysUntilStart} días para el primer sobre`;
  } else if (view.phase === "advent") {
    text = view.daysUntilBirthday === 1 ? "Mañana es tu cumpleaños" : `Faltan ${view.daysUntilBirthday} días para tu cumpleaños`;
  }
  if (!text) return null;
  return (
    <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-niebla bg-white/60 px-4 py-1.5 text-[13px] text-tinta-suave">
      <span className="size-1.5 rounded-full bg-frambuesa" aria-hidden />
      {text}
    </p>
  );
}

function Legend() {
  const items = [
    { label: "Cerrado", swatch: "bg-gradient-to-b from-vino-oscuro to-noche" },
    { label: "Nuevo", swatch: "bg-gradient-to-b from-borgona to-vino" },
    { label: "Abierto", swatch: "papel ring-1 ring-niebla" },
  ];
  return (
    <ul className="mt-6 flex justify-center gap-5 text-xs text-tinta-suave" aria-label="Estados de los sobres">
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-2">
          <span className={`h-3.5 w-2.5 rounded-[3px] ${item.swatch}`} aria-hidden />
          {item.label}
        </li>
      ))}
    </ul>
  );
}

function ArchiveList({ title, days }: { title: string; days: CalendarView["days"] }) {
  return (
    <div className="mt-8">
      <h3 className="versalitas text-center text-tinta-suave">{title}</h3>
      <ul className="mt-3 divide-y divide-niebla border-y border-niebla">
        {days.map((day) =>
          day.state === "locked" ? null : (
            <li key={day.day}>
              <Link
                href={`/sorpresa/${day.day}`}
                className="flex items-baseline gap-4 px-1 py-3.5 transition-colors hover:bg-white/70"
              >
                <span className="w-7 shrink-0 text-right font-serif text-xl text-borgona">{day.day}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-serif text-lg text-tinta">{day.title}</span>
                  {day.hint ? <span className="block truncate text-sm text-tinta-suave">{day.hint}</span> : null}
                </span>
                <span className="shrink-0 text-xs text-tinta-suave">{day.date}</span>
              </Link>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}

function CalendarSkeleton() {
  return (
    <div aria-hidden className="mt-3 flex flex-col items-center">
      <div className="h-11 w-48 rounded-full bg-niebla/60" />
      <div className="mt-12 grid w-full grid-cols-4 gap-2.5 sm:gap-3 md:grid-cols-7 md:gap-4">
        {Array.from({ length: 28 }, (_, index) => (
          <div key={index} className="aspect-[3/4] rounded-[10px] bg-niebla/50" />
        ))}
      </div>
    </div>
  );
}
