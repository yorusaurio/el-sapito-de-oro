import "server-only";

import { buildCalendarDays, resolveGiftAccess, resolveSurpriseAccess, type CalendarDay } from "@/domain/access";
import {
  LAST_DAY,
  calendarPhase,
  dayLabel,
  daysUntilBirthday,
  daysUntilStart,
  limaDate,
  unlockInstant,
  unlockedDayCount,
  weekdayLabel,
  type CalendarPhase,
} from "@/domain/calendar";
import { giftIdsInBlocks, surpriseBlocks } from "@/domain/catalog";
import { isGiftAvailable } from "@/domain/access";
import {
  giftView,
  mediaPathsInBlocks,
  resolveBlocks,
  surpriseKindLabel,
  type BlockView,
  type GiftView,
} from "@/domain/views";
import type { Recipient } from "@/lib/auth/session";
import { loadGifts, loadSurprises } from "@/lib/data/catalog";
import { listGiftClaims, listOpenedSurpriseIds } from "@/lib/data/progress";
import { signMediaPaths } from "@/lib/media/signed-urls";
import { currentInstant } from "@/lib/time";

export interface CalendarView {
  recipientName: string;
  phase: CalendarPhase;
  today: number | null;
  unlocked: number;
  daysUntilBirthday: number;
  daysUntilStart: number;
  nextUnlockAt: string | null;
  days: CalendarDay[];
}

export async function loadCalendar(recipient: Recipient): Promise<CalendarView> {
  const [opened, surprises] = await Promise.all([
    listOpenedSurpriseIds(recipient.id),
    loadSurprises(),
  ]);
  const now = currentInstant();
  const unlocked = unlockedDayCount(now);
  const lima = limaDate(now);
  const today = lima.year === 2026 && lima.month === 12 && lima.day <= LAST_DAY ? lima.day : null;

  return {
    recipientName: recipient.name,
    phase: calendarPhase(now),
    today,
    unlocked,
    daysUntilBirthday: daysUntilBirthday(now),
    daysUntilStart: daysUntilStart(now),
    nextUnlockAt: unlocked < LAST_DAY ? unlockInstant(unlocked + 1).toISOString() : null,
    days: buildCalendarDays(now, surprises, opened),
  };
}

export interface SurpriseView {
  day: number;
  date: string;
  weekday: string;
  finale: boolean;
  kindLabel: string;
  title: string;
  subtitle?: string;
  epigraph?: string;
  placeholder: boolean;
  alreadyOpened: boolean;
  blocks: BlockView[];
  previousDay: number | null;
  nextDay: number | null;
}

export type SurpriseResult =
  | { status: "open"; view: SurpriseView }
  | { status: "locked"; day: number; date: string; weekday: string; daysLeft: number }
  | { status: "not-found" };

export async function loadSurprise(recipient: Recipient, day: number | null): Promise<SurpriseResult> {
  const [opened, claims, surprises, gifts] = await Promise.all([
    listOpenedSurpriseIds(recipient.id),
    listGiftClaims(recipient.id),
    loadSurprises(),
    loadGifts(),
  ]);
  const now = currentInstant();
  const access = resolveSurpriseAccess(day, now, surprises);

  if (access.status === "not-found") return access;
  if (access.status === "locked") {
    const msLeft = access.unlocksAt.getTime() - now.getTime();
    return {
      status: "locked",
      day: access.day,
      date: dayLabel(access.day),
      weekday: weekdayLabel(access.day),
      daysLeft: Math.max(1, Math.ceil(msLeft / 86_400_000)),
    };
  }

  const { surprise } = access;
  const blocks = surpriseBlocks(surprise);
  const urls = await signMediaPaths(mediaPathsInBlocks(blocks));
  const unlocked = unlockedDayCount(now);

  return {
    status: "open",
    view: {
      day: surprise.day,
      date: dayLabel(surprise.day),
      weekday: weekdayLabel(surprise.day),
      finale: surprise.type === "final",
      kindLabel: surpriseKindLabel(surprise.type),
      title: surprise.title,
      subtitle: surprise.subtitle,
      epigraph: surprise.type === "final" ? surprise.content.epigraph : undefined,
      placeholder: Boolean(surprise.placeholder),
      alreadyOpened: opened.has(surprise.id),
      blocks: resolveBlocks(blocks, { now, urls, gifts, claims }),
      previousDay: surprise.day > 1 ? surprise.day - 1 : null,
      nextDay: surprise.day < unlocked ? surprise.day + 1 : null,
    },
  };
}

export type GiftResult =
  | { status: "open"; gift: Extract<GiftView, { available: true }> }
  | { status: "not-yet"; date: string }
  | { status: "not-found" };

export async function loadGift(recipient: Recipient, code: string): Promise<GiftResult> {
  const [claims, gifts] = await Promise.all([listGiftClaims(recipient.id), loadGifts()]);
  const now = currentInstant();
  const access = resolveGiftAccess(code, now, gifts);
  if (access.status === "not-found") return access;
  if (access.status === "not-yet") return { status: "not-yet", date: dayLabel(access.availableFromDay) };
  const view = giftView(access.gift, { now, claims });
  return view.available ? { status: "open", gift: view } : { status: "not-yet", date: view.availableFrom };
}

export type DiscoveredGift = Extract<GiftView, { available: true }>;

/**
 * Cupones que Vivi ya encontró: regalos dentro de sobres abiertos,
 * o reclamados por QR aunque aún no haya abierto el sobre.
 */
export async function loadDiscoveredGifts(recipient: Recipient): Promise<DiscoveredGift[]> {
  const [opened, claims, surprises, gifts] = await Promise.all([
    listOpenedSurpriseIds(recipient.id),
    listGiftClaims(recipient.id),
    loadSurprises(),
    loadGifts(),
  ]);
  const now = currentInstant();
  const ids = new Set<string>();

  for (const surprise of surprises) {
    if (!opened.has(surprise.id)) continue;
    for (const giftId of giftIdsInBlocks(surpriseBlocks(surprise))) ids.add(giftId);
  }
  for (const giftId of claims.keys()) ids.add(giftId);

  return gifts
    .filter((gift) => ids.has(gift.id) && isGiftAvailable(gift, now))
    .map((gift) => giftView(gift, { now, claims }))
    .filter((view): view is DiscoveredGift => view.available);
}
