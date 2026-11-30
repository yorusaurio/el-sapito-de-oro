"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { CalendarDay } from "@/domain/access";
import { DayCard } from "./day-card";

const SEEN_KEY = "sapito:vistos";

/** Sobres que ya estaban desbloqueados en la visita anterior, leídos una vez por montaje. */
let seenAtMount: string | null | undefined;
const subscribe = () => () => {};
function readSeen(): string | null {
  if (seenAtMount === undefined) {
    try {
      seenAtMount = localStorage.getItem(SEEN_KEY);
    } catch {
      seenAtMount = null;
    }
  }
  return seenAtMount;
}

function parseSeen(raw: string | null): number[] | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((day): day is number => typeof day === "number") : null;
  } catch {
    return null;
  }
}

/**
 * Cuadrícula de sobres. localStorage solo recuerda qué sobres ya se vieron
 * desbloqueados para animar el sello una vez; no decide nada sobre el acceso.
 */
export function CalendarGrid({ days, today }: { days: CalendarDay[]; today: number | null }) {
  const seen = parseSeen(useSyncExternalStore(subscribe, readSeen, () => null));
  const unlocked = days.filter((day) => day.state !== "locked").map((day) => day.day);
  const unlockedKey = unlocked.join(",");
  const fresh = new Set(seen ? unlocked.filter((day) => !seen.includes(day)) : []);

  useEffect(() => {
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify(unlockedKey ? unlockedKey.split(",").map(Number) : []));
    } catch {
      // Sin almacenamiento local (modo privado): simplemente no se anima.
    }
    return () => {
      seenAtMount = undefined;
    };
  }, [unlockedKey]);

  return (
    <ol className="grid grid-cols-4 gap-2.5 sm:gap-3 md:grid-cols-7 md:gap-4" aria-label="Sobres del 1 al 29 de diciembre">
      {days.map((day) => (
        <DayCard key={day.day} day={day} isToday={day.day === today} fresh={fresh.has(day.day)} />
      ))}
    </ol>
  );
}
