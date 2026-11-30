/**
 * Semilla del catálogo (tests + referencia).
 * En runtime la app y el panel admin leen desde Supabase (`loadSurprises` / `loadGifts`).
 */
import { GIFTS } from "./gifts";
import { DECEMBER_SURPRISES } from "./surprises/diciembre";
import { FINALE } from "./surprises/final";
import type { Gift, Surprise } from "./types";

export const SURPRISES: readonly Surprise[] = [...DECEMBER_SURPRISES, FINALE];

export { GIFTS };

export function surpriseForDay(day: number): Surprise | undefined {
  return SURPRISES.find((surprise) => surprise.day === day);
}

export function giftById(id: string): Gift | undefined {
  return GIFTS.find((gift) => gift.id === id);
}

export function giftByCode(code: string): Gift | undefined {
  return GIFTS.find((gift) => gift.code === code);
}
