export const CALENDAR_TIME_ZONE = "America/Lima";
export const CALENDAR_YEAR = 2026;
export const CALENDAR_MONTH = 12;
export const FIRST_DAY = 1;
export const LAST_DAY = 29;
export const TOTAL_DAYS = LAST_DAY - FIRST_DAY + 1;

/** Perú no aplica horario de verano desde 1994: America/Lima es siempre UTC−05:00. */
const LIMA_UTC_OFFSET = "-05:00";

export type CalendarPhase = "before" | "advent" | "birthday" | "after";
export type DayState = "locked" | "available" | "discovered";

export function isCalendarDay(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= FIRST_DAY &&
    value <= LAST_DAY
  );
}

/** Convierte un segmento de URL ("7", "07") en un día válido, o null. */
export function parseCalendarDay(segment: string): number | null {
  if (!/^\d{1,2}$/.test(segment)) return null;
  const day = Number(segment);
  return isCalendarDay(day) ? day : null;
}

/** Fecha ISO local de Lima para un día del calendario, p. ej. "2026-12-05". */
export function isoDateForDay(day: number): string {
  assertDay(day);
  return `${CALENDAR_YEAR}-${String(CALENDAR_MONTH).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/** Instante exacto en que se desbloquea un día: 00:00 en Lima. */
export function unlockInstant(day: number): Date {
  return new Date(`${isoDateForDay(day)}T00:00:00${LIMA_UTC_OFFSET}`);
}

export function isDayUnlocked(day: number, now: Date): boolean {
  return now.getTime() >= unlockInstant(day).getTime();
}

/** Cantidad de días desbloqueados en el instante `now` (0 a 29). */
export function unlockedDayCount(now: Date): number {
  let count = 0;
  for (let day = FIRST_DAY; day <= LAST_DAY; day++) {
    if (isDayUnlocked(day, now)) count = day;
  }
  return count;
}

export function dayState(day: number, now: Date, discovered: boolean): DayState {
  if (!isDayUnlocked(day, now)) return "locked";
  return discovered ? "discovered" : "available";
}

export interface LimaDate {
  year: number;
  month: number;
  day: number;
}

const limaFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: CALENDAR_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Fecha de calendario en Lima para un instante, sin depender de la zona del dispositivo. */
export function limaDate(now: Date): LimaDate {
  const parts = limaFormatter.formatToParts(now);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);
  return { year: get("year"), month: get("month"), day: get("day") };
}

export function calendarPhase(now: Date): CalendarPhase {
  const unlocked = unlockedDayCount(now);
  if (unlocked === 0) return "before";
  if (unlocked < LAST_DAY) return "advent";
  const today = limaDate(now);
  const isBirthday =
    today.year === CALENDAR_YEAR && today.month === CALENDAR_MONTH && today.day === LAST_DAY;
  return isBirthday ? "birthday" : "after";
}

function limaDayIndex(date: LimaDate): number {
  return Math.floor(Date.UTC(date.year, date.month - 1, date.day) / 86_400_000);
}

/** Días de calendario (en Lima) que faltan para el 29 de diciembre; 0 el mismo día. */
export function daysUntilBirthday(now: Date): number {
  const birthday: LimaDate = { year: CALENDAR_YEAR, month: CALENDAR_MONTH, day: LAST_DAY };
  return Math.max(0, limaDayIndex(birthday) - limaDayIndex(limaDate(now)));
}

/** Días de calendario (en Lima) que faltan para el 1 de diciembre. */
export function daysUntilStart(now: Date): number {
  const start: LimaDate = { year: CALENDAR_YEAR, month: CALENDAR_MONTH, day: FIRST_DAY };
  return Math.max(0, limaDayIndex(start) - limaDayIndex(limaDate(now)));
}

const WEEKDAYS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

export function dayLabel(day: number): string {
  assertDay(day);
  return `${day} de diciembre`;
}

export function weekdayLabel(day: number): string {
  assertDay(day);
  return WEEKDAYS[new Date(Date.UTC(CALENDAR_YEAR, CALENDAR_MONTH - 1, day)).getUTCDay()];
}

function assertDay(day: number): void {
  if (!isCalendarDay(day)) {
    throw new RangeError(`Día fuera del calendario: ${day}`);
  }
}
