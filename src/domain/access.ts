import type { Gift, Surprise } from "@/content/types";
import {
  FIRST_DAY,
  LAST_DAY,
  dayLabel,
  dayState,
  isCalendarDay,
  isDayUnlocked,
  unlockInstant,
  weekdayLabel,
  type DayState,
} from "./calendar";

/**
 * Lo único que el navegador recibe sobre cada día del calendario.
 * Los días bloqueados nunca incluyen título, pista, tipo ni identificadores.
 */
export type CalendarDay =
  | { day: number; date: string; weekday: string; finale: boolean; state: "locked" }
  | {
      day: number;
      date: string;
      weekday: string;
      finale: boolean;
      state: Exclude<DayState, "locked">;
      title: string;
      hint?: string;
    };

export function buildCalendarDays(
  now: Date,
  surprises: readonly Surprise[],
  openedSurpriseIds: ReadonlySet<string>,
): CalendarDay[] {
  const days: CalendarDay[] = [];
  for (let day = FIRST_DAY; day <= LAST_DAY; day++) {
    const surprise = surprises.find((entry) => entry.day === day);
    const base = { day, date: dayLabel(day), weekday: weekdayLabel(day), finale: day === LAST_DAY };
    const state = dayState(day, now, surprise ? openedSurpriseIds.has(surprise.id) : false);
    if (state === "locked" || !surprise) {
      days.push({ ...base, state: "locked" });
    } else {
      days.push({ ...base, state, title: surprise.title, ...(surprise.hint ? { hint: surprise.hint } : {}) });
    }
  }
  return days;
}

export type SurpriseAccess =
  | { status: "open"; surprise: Surprise }
  | { status: "locked"; day: number; unlocksAt: Date }
  | { status: "not-found" };

export function resolveSurpriseAccess(
  day: number | null,
  now: Date,
  surprises: readonly Surprise[],
): SurpriseAccess {
  if (day === null || !isCalendarDay(day)) return { status: "not-found" };
  if (!isDayUnlocked(day, now)) return { status: "locked", day, unlocksAt: unlockInstant(day) };
  const surprise = surprises.find((entry) => entry.day === day);
  return surprise ? { status: "open", surprise } : { status: "not-found" };
}

export type GiftAccess =
  | { status: "open"; gift: Gift }
  | { status: "not-yet"; availableFromDay: number }
  | { status: "not-found" };

export function resolveGiftAccess(code: string, now: Date, gifts: readonly Gift[]): GiftAccess {
  if (!/^[A-Za-z0-9_-]{16,64}$/.test(code)) return { status: "not-found" };
  const gift = gifts.find((entry) => entry.code === code);
  if (!gift) return { status: "not-found" };
  if (!isDayUnlocked(gift.availableFromDay, now)) {
    return { status: "not-yet", availableFromDay: gift.availableFromDay };
  }
  return { status: "open", gift };
}

/** Un regalo solo se muestra dentro de una sorpresa si su fecha también llegó. */
export function isGiftAvailable(gift: Gift, now: Date): boolean {
  return isDayUnlocked(gift.availableFromDay, now);
}
