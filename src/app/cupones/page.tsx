import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DiscoveredCouponsBar } from "@/components/gifts/discovered-coupons-bar";
import { GiftReveal } from "@/components/gifts/gift-reveal";
import { GiftTicket } from "@/components/gifts/gift-ticket";
import { BeetleMark } from "@/components/ui/beetle-mark";
import { CoverScreen } from "@/components/ui/cover-screen";
import { Ornament } from "@/components/ui/ornament";
import { WaxSeal } from "@/components/ui/wax-seal";
import { requireRecipient } from "@/lib/auth/session";
import { loadDiscoveredGifts } from "@/lib/services/experience";

export const metadata: Metadata = { title: "Mis cupones · El sapito de oro" };

export default function CouponsPage() {
  return (
    <main className="papel min-h-dvh">
      <DiscoveredCouponsBar />
      <div className="seguro-x seguro-abajo mx-auto max-w-xl pt-4">
        <Suspense
          fallback={
            <CoverScreen>
              <WaxSeal className="w-16 opacity-60" />
            </CoverScreen>
          }
        >
          <Coupons />
        </Suspense>
      </div>
    </main>
  );
}

async function Coupons() {
  const recipient = await requireRecipient();
  const gifts = await loadDiscoveredGifts(recipient);

  return (
    <>
      <nav className="flex items-center justify-between" aria-label="Navegación">
        <Link
          href="/calendario"
          className="inline-flex h-11 items-center gap-2 rounded-full px-2 text-sm text-tinta-suave transition hover:text-borgona"
        >
          <ArrowLeft className="size-4" aria-hidden /> Calendario
        </Link>
        <BeetleMark className="w-8 text-borgona" />
      </nav>

      <header className="mt-8 text-center animate-aparecer">
        <p className="versalitas text-tinta-suave">Colección de Vivi</p>
        <h1 className="mt-3 font-serif text-4xl font-medium italic text-tinta text-balance sm:text-5xl">
          Mis cupones
        </h1>
        <p className="mx-auto mt-4 max-w-sm font-serif text-lg leading-snug text-tinta/75 text-balance">
          {gifts.length === 0
            ? "Todavía no has encontrado ninguno. Cuando abras un sobre con regalito, aparecerá aquí."
            : gifts.length === 1
              ? "Tu primer hallazgo. Habrá más a medida que abras los sobres."
              : `${gifts.length} hallazgos guardados. Cada sobre puede esconder uno nuevo.`}
        </p>
        <Ornament className="mt-8 text-borgona" />
      </header>

      {gifts.length > 0 ? (
        <ul className="mt-10 space-y-12 pb-8">
          {gifts.map((gift, index) => (
            <li
              key={gift.id}
              id={gift.id}
              className="scroll-mt-[calc(4.5rem+env(safe-area-inset-top))] animate-aparecer"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <GiftReveal code={gift.code} alreadyClaimed={Boolean(gift.claim)}>
                <GiftTicket gift={gift} />
              </GiftReveal>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-16 flex flex-col items-center text-center">
          <span className="grid size-16 place-items-center rounded-full border border-niebla bg-white/70">
            <WaxSeal className="w-10 opacity-70" />
          </span>
          <Link
            href="/calendario"
            className="mt-8 inline-flex h-11 items-center rounded-full bg-borgona px-6 text-sm text-marfil"
          >
            Ir al calendario
          </Link>
        </div>
      )}
    </>
  );
}
