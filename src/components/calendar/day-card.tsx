import { Check, Lock } from "lucide-react";
import Link from "next/link";
import { WaxSeal } from "@/components/ui/wax-seal";
import type { CalendarDay } from "@/domain/access";

interface DayCardProps {
  day: CalendarDay;
  isToday: boolean;
  /** Recién desbloqueado desde la última visita: anima el sello una vez. */
  fresh: boolean;
}

const stateLabel = { locked: "cerrado", available: "nuevo, sin abrir", discovered: "ya abierto" } as const;

export function DayCard({ day, isToday, fresh }: DayCardProps) {
  const label = `${day.weekday} ${day.date}, ${stateLabel[day.state]}${isToday ? ", hoy" : ""}`;
  const shape = day.finale
    ? "col-span-full aspect-[16/7] sm:aspect-[16/5]"
    : "aspect-[3/4]";

  if (day.state === "locked") {
    return (
      <li className={shape}>
        <div className="relative size-full overflow-hidden rounded-[10px] bg-gradient-to-b from-vino-oscuro to-noche text-marfil shadow-[inset_0_0_0_1px_rgb(255_249_245/0.06)]">
          <Flap tone="bg-vino/70" />
          <span className="sr-only">{label}</span>
          <Lock className="absolute top-2 right-2 size-3 text-marfil/35" aria-hidden />
          <DayNumber day={day} className="text-marfil/50" />
          {day.finale ? <FinaleCaption state="locked" /> : null}
          {isToday ? <TodayDot /> : null}
        </div>
      </li>
    );
  }

  const opened = day.state === "discovered";
  return (
    <li className={shape}>
      <Link
        href={`/sorpresa/${day.day}`}
        aria-label={label}
        className={`group relative block size-full overflow-hidden rounded-[10px] transition duration-300 ease-carta hover:-translate-y-0.5 active:scale-[0.98] ${
          opened
            ? "papel text-borgona shadow-[0_1px_0_rgb(53_21_31/0.04),inset_0_0_0_1px_var(--color-niebla)]"
            : "bg-gradient-to-b from-borgona to-vino text-marfil shadow-[0_12px_24px_-14px_rgb(80_1_21/0.9)]"
        }`}
      >
        {opened ? <OpenFlap /> : <Flap tone="bg-frambuesa/85" />}
        {opened ? (
          <DayNumber day={day} className="text-borgona" />
        ) : (
          <span className="absolute inset-x-0 top-[50%] grid -translate-y-1/2 place-items-center">
            <WaxSeal
              className={`${day.finale ? "w-16 sm:w-20" : "w-[46%]"} ${fresh ? "animate-sello" : "animate-latido"}`}
            >
              <span className={`relative font-serif font-semibold ${day.finale ? "text-3xl" : "text-lg sm:text-xl"}`}>
                {day.day}
              </span>
            </WaxSeal>
          </span>
        )}
        {day.finale ? (
          <FinaleCaption state={day.state} />
        ) : (
          <span
            className={`absolute inset-x-0 bottom-1.5 flex items-center justify-center gap-1 text-[10px] font-medium tracking-[0.12em] uppercase sm:bottom-2.5 sm:text-[11px] ${
              opened ? "text-tinta-suave" : "text-marfil/85"
            }`}
            aria-hidden
          >
            {opened ? <Check className="size-3" /> : null}
            {opened ? "Abierta" : "Nueva"}
          </span>
        )}
        {isToday ? <TodayDot light={opened} /> : null}
      </Link>
    </li>
  );
}

function Flap({ tone }: { tone: string }) {
  return (
    <span
      aria-hidden
      className={`absolute inset-x-0 top-0 h-[52%] ${tone}`}
      style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
    />
  );
}

function OpenFlap() {
  return (
    <span
      aria-hidden
      className="absolute inset-x-0 top-0 h-[38%] bg-niebla/70"
      style={{ clipPath: "polygon(0 0, 50% 100%, 100% 0, 100% 6%, 50% 100%, 0 6%)" }}
    />
  );
}

function DayNumber({ day, className }: { day: CalendarDay; className: string }) {
  if (day.finale) return null;
  return (
    <span className={`absolute inset-x-0 bottom-5 text-center font-serif text-2xl font-medium sm:bottom-7 sm:text-3xl ${className}`} aria-hidden>
      {day.day}
    </span>
  );
}

function FinaleCaption({ state }: { state: CalendarDay["state"] }) {
  const tone = state === "discovered" ? "text-tinta-suave" : "text-marfil/75";
  const title = state === "discovered" ? "text-borgona" : "text-marfil";
  return (
    <span className="absolute inset-x-0 bottom-3 flex flex-col items-center sm:bottom-5" aria-hidden>
      <span className={`font-serif text-xl italic sm:text-2xl ${title}`}>
        {state === "locked" ? "29 de diciembre" : "Tu día"}
      </span>
      <span className={`versalitas mt-1 !text-[10px] ${tone}`}>
        {state === "locked" ? "El último sobre" : state === "available" ? "Te espera" : "Abierto"}
      </span>
    </span>
  );
}

function TodayDot({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute top-2 left-2 size-1.5 rounded-full ${light ? "bg-frambuesa" : "bg-marfil"}`}
    />
  );
}
