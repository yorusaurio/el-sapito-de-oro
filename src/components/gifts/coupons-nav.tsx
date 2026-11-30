"use client";

import { Gift } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { GiftView } from "@/domain/views";

type DiscoveredGift = Extract<GiftView, { available: true }>;

interface CouponsNavProps {
  gifts: readonly DiscoveredGift[];
  variant?: "light" | "dark";
}

/**
 * Barra superior discreta: solo indica que hay cupones descubiertos,
 * sin adelantar títulos ni contenido.
 */
export function CouponsNav({ gifts, variant = "light" }: CouponsNavProps) {
  const pathname = usePathname();
  if (gifts.length === 0) return null;

  const dark = variant === "dark";
  const shell = dark
    ? "border-marfil/15 bg-noche/92 text-marfil shadow-[0_18px_40px_-28px_rgb(0_0_0/0.85)]"
    : "border-niebla bg-papel/95 text-tinta shadow-[0_18px_40px_-28px_rgb(80_1_21/0.28)]";
  const muted = dark ? "text-marfil/60" : "text-tinta-suave";
  const onCupones = pathname === "/cupones";

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md animate-nav-drop ${shell}`}
      aria-label="Cupones descubiertos"
    >
      <div className="seguro-x mx-auto flex max-w-3xl items-center pt-[max(0.45rem,env(safe-area-inset-top))] pb-2">
        <Link
          href="/cupones"
          className={`flex min-h-11 min-w-0 items-center gap-2.5 rounded-full py-1 transition ${
            onCupones ? "opacity-100" : "opacity-95 active:opacity-100"
          }`}
          aria-current={onCupones ? "page" : undefined}
          aria-label={`Mis cupones, ${gifts.length === 1 ? "1 hallazgo" : `${gifts.length} hallazgos`}`}
        >
          <span className="relative grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-frambuesa to-noche text-marfil shadow-[0_8px_18px_-10px_rgb(80_1_21/0.9)]">
            <Gift className="size-4" aria-hidden />
            <span className="absolute -top-1 -right-1 grid min-w-4 place-items-center rounded-full bg-marfil px-1 text-[10px] font-semibold leading-4 text-borgona ring-1 ring-niebla">
              {gifts.length}
            </span>
          </span>
          <span className="min-w-0">
            <span className={`versalitas block !tracking-[0.16em] text-[10px] ${muted}`}>Colección</span>
            <span className="block truncate font-serif text-[17px] leading-tight italic">Mis cupones</span>
          </span>
        </Link>
      </div>
    </nav>
  );
}
