import { beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({
  now: new Date("2026-12-05T10:00:00-05:00"),
  recipient: { id: "vivi-id", name: "Vivi", welcomedAt: null } as { id: string; name: string; welcomedAt: null } | null,
  opened: [] as string[],
  claims: new Map<string, { status: "claimed"; claimedAt: string }>(),
}));

vi.mock("@/lib/time", () => ({ currentInstant: () => state.now }));
vi.mock("@/lib/auth/session", () => ({
  getRecipient: async () => state.recipient,
  startSession: async () => false,
}));
vi.mock("@/lib/data/progress", () => ({
  recordSurpriseOpened: async (_recipientId: string, surpriseId: string) => {
    state.opened.push(surpriseId);
  },
  markWelcomed: async () => {},
  claimGiftOnce: async (_recipientId: string, giftId: string) => {
    const existing = state.claims.get(giftId);
    if (existing) return { ...existing, newlyClaimed: false };
    const claim = { status: "claimed" as const, claimedAt: state.now.toISOString() };
    state.claims.set(giftId, claim);
    return { ...claim, newlyClaimed: true };
  },
}));
vi.mock("@/lib/data/catalog", async () => {
  const content = await import("@/content");
  return {
    loadSurprises: async () => content.SURPRISES,
    loadGifts: async () => content.GIFTS,
  };
});
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Error(`redirect:${url}`);
  },
}));

const { claimGift, markSurpriseOpened, openPrivateLink } = await import("@/app/actions");
const { GIFTS } = await import("@/content");
const giftCode = GIFTS[0].code;

beforeEach(() => {
  state.now = new Date("2026-12-05T10:00:00-05:00");
  state.recipient = { id: "vivi-id", name: "Vivi", welcomedAt: null };
  state.opened = [];
  state.claims.clear();
});

describe("markSurpriseOpened (servidor)", () => {
  it("registra días anteriores y el actual con su id estable", async () => {
    expect(await markSurpriseOpened(1)).toEqual({ ok: true });
    expect(await markSurpriseOpened(5)).toEqual({ ok: true });
    expect(state.opened).toEqual(["dia-01", "dia-05"]);
  });

  it("rechaza días futuros aunque el cliente los envíe", async () => {
    expect(await markSurpriseOpened(6)).toEqual({ ok: false });
    expect(await markSurpriseOpened(29)).toEqual({ ok: false });
    expect(state.opened).toEqual([]);
  });

  it("rechaza argumentos manipulados y llamadas sin sesión", async () => {
    for (const value of ["1", 1.5, -1, 30, null, { day: 1 }]) {
      expect(await markSurpriseOpened(value)).toEqual({ ok: false });
    }
    state.recipient = null;
    expect(await markSurpriseOpened(1)).toEqual({ ok: false });
    expect(state.opened).toEqual([]);
  });

  it("abre el final solo desde las 00:00 del 29 en Lima", async () => {
    state.now = new Date("2026-12-29T04:59:59Z");
    expect(await markSurpriseOpened(29)).toEqual({ ok: false });
    state.now = new Date("2026-12-29T05:00:00Z");
    expect(await markSurpriseOpened(29)).toEqual({ ok: true });
    expect(state.opened).toEqual(["dia-29-final"]);
  });
});

describe("claimGift (servidor)", () => {
  it("reclama un regalo disponible una sola vez", async () => {
    const first = await claimGift(giftCode);
    const second = await claimGift(giftCode);
    expect(first).toMatchObject({ status: "claimed", newlyClaimed: true });
    expect(second).toMatchObject({ status: "claimed", newlyClaimed: false });
    expect(state.claims.size).toBe(1);
  });

  it("no acepta ids de regalo, códigos inventados ni regalos antes de su fecha", async () => {
    expect(await claimGift(GIFTS[0].id)).toEqual({ status: "unavailable" });
    expect(await claimGift("AAAAAAAAAAAAAAAAAAAA")).toEqual({ status: "unavailable" });
    expect(await claimGift(42)).toEqual({ status: "unavailable" });
    state.now = new Date("2026-11-30T23:59:59-05:00");
    expect(await claimGift(giftCode)).toEqual({ status: "unavailable" });
    expect(state.claims.size).toBe(0);
  });

  it("exige sesión", async () => {
    state.recipient = null;
    expect(await claimGift(giftCode)).toEqual({ status: "unauthorized" });
  });
});

describe("openPrivateLink", () => {
  it("rechaza tokens que no son texto", async () => {
    expect(await openPrivateLink(undefined)).toEqual({ ok: false });
    expect(await openPrivateLink({ token: "x" })).toEqual({ ok: false });
  });
});
