import "server-only";

import { cache } from "react";
import type { SiteCopy } from "@/content/site";
import { DEFAULT_SITE_COPY } from "@/content/site";
import type { Gift, Surprise, SurpriseBlock, SurpriseType } from "@/content/types";
import { validateCatalog } from "@/domain/catalog";
import { supabaseAdmin } from "@/lib/supabase/admin";
import type { Json } from "@/lib/supabase/database.types";

const SURPRISE_TYPES = new Set<SurpriseType>([
  "carta",
  "foto",
  "video",
  "audio",
  "cancion",
  "recuerdo",
  "cupon",
  "regalo",
  "experiencia",
  "final",
]);

function fail(action: string): never {
  throw new Error(`Supabase: no se pudo ${action}.`);
}

function asObject(value: Json | null | undefined): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) return value as Record<string, unknown>;
  return {};
}

function rowToSurprise(row: {
  id: string;
  day: number;
  type: string;
  title: string;
  subtitle: string | null;
  hint: string | null;
  placeholder: boolean;
  content: Json;
  extras: Json;
}): Surprise {
  if (!SURPRISE_TYPES.has(row.type as SurpriseType)) {
    throw new Error(`Tipo de sorpresa desconocido: ${row.type}`);
  }
  const extras = Array.isArray(row.extras) ? (row.extras as unknown as SurpriseBlock[]) : [];
  return {
    id: row.id,
    day: row.day,
    type: row.type,
    title: row.title,
    ...(row.subtitle ? { subtitle: row.subtitle } : {}),
    ...(row.hint ? { hint: row.hint } : {}),
    ...(row.placeholder ? { placeholder: true } : {}),
    ...(extras.length > 0 ? { extras } : {}),
    content: row.content,
  } as unknown as Surprise;
}

function rowToGift(row: {
  id: string;
  code: string;
  kind: string;
  title: string;
  description: Json;
  redeem: string | null;
  available_from_day: number;
  placeholder: boolean;
}): Gift {
  const description = Array.isArray(row.description)
    ? row.description.filter((entry): entry is string => typeof entry === "string")
    : [];
  return {
    id: row.id,
    code: row.code,
    kind: row.kind as Gift["kind"],
    title: row.title,
    description,
    ...(row.redeem ? { redeem: row.redeem } : {}),
    availableFromDay: row.available_from_day,
    ...(row.placeholder ? { placeholder: true } : {}),
  };
}

function parseSiteCopy(value: Json): SiteCopy {
  const raw = asObject(value);
  const welcome = asObject(raw.welcome as Json);
  const calendar = asObject(raw.calendar as Json);
  const gate = asObject(raw.gate as Json);
  return {
    name: typeof raw.name === "string" ? raw.name : DEFAULT_SITE_COPY.name,
    welcome: {
      eyebrow: typeof welcome.eyebrow === "string" ? welcome.eyebrow : DEFAULT_SITE_COPY.welcome.eyebrow,
      line: typeof welcome.line === "string" ? welcome.line : DEFAULT_SITE_COPY.welcome.line,
      intro: typeof welcome.intro === "string" ? welcome.intro : DEFAULT_SITE_COPY.welcome.intro,
      rhythm: typeof welcome.rhythm === "string" ? welcome.rhythm : DEFAULT_SITE_COPY.welcome.rhythm,
      cta: typeof welcome.cta === "string" ? welcome.cta : DEFAULT_SITE_COPY.welcome.cta,
    },
    calendar: {
      anticipation:
        typeof calendar.anticipation === "string"
          ? calendar.anticipation
          : DEFAULT_SITE_COPY.calendar.anticipation,
      before: typeof calendar.before === "string" ? calendar.before : DEFAULT_SITE_COPY.calendar.before,
      birthday:
        typeof calendar.birthday === "string" ? calendar.birthday : DEFAULT_SITE_COPY.calendar.birthday,
      after: typeof calendar.after === "string" ? calendar.after : DEFAULT_SITE_COPY.calendar.after,
    },
    gate: {
      title: typeof gate.title === "string" ? gate.title : DEFAULT_SITE_COPY.gate.title,
      body: typeof gate.body === "string" ? gate.body : DEFAULT_SITE_COPY.gate.body,
    },
  };
}

/** Catálogo de sorpresas desde Supabase (una lectura por request). */
export const loadSurprises = cache(async (): Promise<readonly Surprise[]> => {
  const { data, error } = await supabaseAdmin()
    .from("surprise_definitions")
    .select("id, day, type, title, subtitle, hint, placeholder, content, extras")
    .order("day", { ascending: true });
  if (error) fail("leer las sorpresas");
  return data.map(rowToSurprise);
});

export const loadGifts = cache(async (): Promise<readonly Gift[]> => {
  const { data, error } = await supabaseAdmin()
    .from("gift_definitions")
    .select("id, code, kind, title, description, redeem, available_from_day, placeholder")
    .order("available_from_day", { ascending: true });
  if (error) fail("leer los regalos");
  return data.map(rowToGift);
});

export const loadSiteCopy = cache(async (): Promise<SiteCopy> => {
  const { data, error } = await supabaseAdmin().from("site_copy").select("copy").eq("id", "default").maybeSingle();
  if (error) fail("leer los textos del sitio");
  return data ? parseSiteCopy(data.copy) : DEFAULT_SITE_COPY;
});

export async function loadCatalog(): Promise<{
  surprises: readonly Surprise[];
  gifts: readonly Gift[];
}> {
  const [surprises, gifts] = await Promise.all([loadSurprises(), loadGifts()]);
  return { surprises, gifts };
}

export async function getSurpriseForDay(day: number): Promise<Surprise | undefined> {
  return (await loadSurprises()).find((surprise) => surprise.day === day);
}

export async function getGiftByCode(code: string): Promise<Gift | undefined> {
  return (await loadGifts()).find((gift) => gift.code === code);
}

export async function saveSurprise(
  surprise: Surprise,
): Promise<{ ok: true } | { ok: false; problems: string[] }> {
  const gifts = await loadGifts();
  const others = (await loadSurprises()).filter((entry) => entry.day !== surprise.day);
  const problems = validateCatalog([...others, surprise], gifts);
  if (problems.length > 0) return { ok: false, problems };

  const { error } = await supabaseAdmin().from("surprise_definitions").upsert({
    id: surprise.id,
    day: surprise.day,
    type: surprise.type,
    title: surprise.title,
    subtitle: surprise.subtitle ?? null,
    hint: surprise.hint ?? null,
    placeholder: Boolean(surprise.placeholder),
    content: surprise.content as unknown as Json,
    extras: (surprise.extras ?? []) as unknown as Json,
    updated_at: new Date().toISOString(),
  });
  if (error) fail("guardar la sorpresa");
  return { ok: true };
}

export async function saveGift(gift: Gift): Promise<{ ok: true } | { ok: false; problems: string[] }> {
  const surprises = await loadSurprises();
  const others = (await loadGifts()).filter((entry) => entry.id !== gift.id);
  const problems = validateCatalog(surprises, [...others, gift]);
  if (problems.length > 0) return { ok: false, problems };

  const { error } = await supabaseAdmin().from("gift_definitions").upsert({
    id: gift.id,
    code: gift.code,
    kind: gift.kind,
    title: gift.title,
    description: gift.description as unknown as Json,
    redeem: gift.redeem ?? null,
    available_from_day: gift.availableFromDay,
    placeholder: Boolean(gift.placeholder),
    updated_at: new Date().toISOString(),
  });
  if (error) fail("guardar el regalo");
  return { ok: true };
}

export async function deleteGift(id: string): Promise<{ ok: true } | { ok: false; problems: string[] }> {
  const surprises = await loadSurprises();
  const remaining = (await loadGifts()).filter((gift) => gift.id !== id);
  const problems = validateCatalog(surprises, remaining).filter((problem) => problem.includes(id));
  if (problems.length > 0) return { ok: false, problems };

  const { error } = await supabaseAdmin().from("gift_definitions").delete().eq("id", id);
  if (error) fail("eliminar el regalo");
  return { ok: true };
}

export async function saveSiteCopy(copy: SiteCopy): Promise<void> {
  const { error } = await supabaseAdmin().from("site_copy").upsert({
    id: "default",
    copy: copy as unknown as Json,
    updated_at: new Date().toISOString(),
  });
  if (error) fail("guardar los textos del sitio");
}
