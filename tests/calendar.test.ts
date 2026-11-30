import { describe, expect, it } from "vitest";
import {
  LAST_DAY,
  calendarPhase,
  dayLabel,
  dayState,
  daysUntilBirthday,
  daysUntilStart,
  isDayUnlocked,
  limaDate,
  parseCalendarDay,
  unlockInstant,
  unlockedDayCount,
  weekdayLabel,
} from "@/domain/calendar";

const lima = (iso: string) => new Date(`${iso}-05:00`);
const ONE_MS = 1;

describe("desbloqueo diario en hora de Lima", () => {
  it("el 1 de diciembre se desbloquea exactamente a las 00:00 de Lima", () => {
    const midnight = lima("2026-12-01T00:00:00");
    expect(isDayUnlocked(1, new Date(midnight.getTime() - ONE_MS))).toBe(false);
    expect(isDayUnlocked(1, midnight)).toBe(true);
    expect(unlockedDayCount(new Date(midnight.getTime() - ONE_MS))).toBe(0);
    expect(unlockedDayCount(midnight)).toBe(1);
  });

  it("el 2 de diciembre se desbloquea a las 00:00 y el 1 sigue disponible", () => {
    const midnight = lima("2026-12-02T00:00:00");
    expect(isDayUnlocked(2, new Date(midnight.getTime() - ONE_MS))).toBe(false);
    expect(isDayUnlocked(2, midnight)).toBe(true);
    expect(isDayUnlocked(1, midnight)).toBe(true);
    expect(unlockedDayCount(midnight)).toBe(2);
  });

  it("el 29 de diciembre se desbloquea a las 00:00 y completa el calendario", () => {
    const midnight = lima("2026-12-29T00:00:00");
    expect(isDayUnlocked(29, lima("2026-12-28T23:59:59"))).toBe(false);
    expect(isDayUnlocked(29, midnight)).toBe(true);
    expect(unlockedDayCount(midnight)).toBe(LAST_DAY);
  });

  it("los días futuros permanecen bloqueados", () => {
    const now = lima("2026-12-05T15:30:00");
    expect(unlockedDayCount(now)).toBe(5);
    for (let day = 6; day <= LAST_DAY; day++) {
      expect(isDayUnlocked(day, now)).toBe(false);
    }
  });

  it("usa la hora de Lima aunque el instante se exprese en otra zona", () => {
    // 2 de diciembre 04:59 UTC = 1 de diciembre 23:59 en Lima, pero ya es 2 en Madrid o Tokio.
    const lateInLima = new Date("2026-12-02T04:59:59Z");
    expect(isDayUnlocked(2, lateInLima)).toBe(false);
    expect(limaDate(lateInLima)).toEqual({ year: 2026, month: 12, day: 1 });
    // 05:00 UTC = 00:00 en Lima.
    expect(isDayUnlocked(2, new Date("2026-12-02T05:00:00Z"))).toBe(true);
  });

  it("el instante de desbloqueo coincide con la base de datos de zonas horarias", () => {
    for (let day = 1; day <= LAST_DAY; day++) {
      const instant = unlockInstant(day);
      expect(limaDate(instant)).toEqual({ year: 2026, month: 12, day });
      expect(limaDate(new Date(instant.getTime() - ONE_MS)).day).toBe(day === 1 ? 30 : day - 1);
    }
  });
});

describe("disponibilidad frente a lectura", () => {
  it("una sorpresa disponible sigue pendiente hasta que se abre", () => {
    const now = lima("2026-12-05T10:00:00");
    const opened = new Set([1, 2, 3]);
    const states = [1, 2, 3, 4, 5, 6].map((day) => dayState(day, now, opened.has(day)));
    expect(states).toEqual(["discovered", "discovered", "discovered", "available", "available", "locked"]);
  });

  it("un día futuro sigue bloqueado aunque figure como abierto", () => {
    expect(dayState(10, lima("2026-12-05T10:00:00"), true)).toBe("locked");
  });
});

describe("fases y cuenta regresiva", () => {
  it("distingue antes, adviento, cumpleaños y después", () => {
    expect(calendarPhase(lima("2026-11-30T23:59:59"))).toBe("before");
    expect(calendarPhase(lima("2026-12-01T00:00:00"))).toBe("advent");
    expect(calendarPhase(lima("2026-12-28T23:59:59"))).toBe("advent");
    expect(calendarPhase(lima("2026-12-29T00:00:00"))).toBe("birthday");
    expect(calendarPhase(lima("2026-12-29T23:59:59"))).toBe("birthday");
    expect(calendarPhase(lima("2026-12-30T00:00:00"))).toBe("after");
  });

  it("cuenta días de calendario de Lima hasta el cumpleaños", () => {
    expect(daysUntilBirthday(lima("2026-12-01T00:00:00"))).toBe(28);
    expect(daysUntilBirthday(lima("2026-12-28T23:59:00"))).toBe(1);
    expect(daysUntilBirthday(lima("2026-12-29T00:00:00"))).toBe(0);
    expect(daysUntilBirthday(lima("2027-01-05T00:00:00"))).toBe(0);
    expect(daysUntilStart(lima("2026-11-29T21:00:00"))).toBe(2);
    expect(daysUntilStart(lima("2026-12-01T00:00:00"))).toBe(0);
  });
});

describe("utilidades", () => {
  it("valida segmentos de URL de días", () => {
    expect(parseCalendarDay("1")).toBe(1);
    expect(parseCalendarDay("07")).toBe(7);
    expect(parseCalendarDay("29")).toBe(29);
    for (const invalid of ["0", "30", "-1", "1.5", "abc", "", "001", "1e1"]) {
      expect(parseCalendarDay(invalid)).toBeNull();
    }
  });

  it("formatea fechas en español", () => {
    expect(dayLabel(29)).toBe("29 de diciembre");
    expect(weekdayLabel(1)).toBe("martes");
    expect(weekdayLabel(29)).toBe("martes");
  });
});
