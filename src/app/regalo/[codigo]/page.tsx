import { ArrowLeft, CalendarClock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PrivateGate } from "@/components/gate/private-gate";
import { DiscoveredCouponsBar } from "@/components/gifts/discovered-coupons-bar";
import { GiftReveal } from "@/components/gifts/gift-reveal";
import { GiftTicket } from "@/components/gifts/gift-ticket";
import { CoverScreen } from "@/components/ui/cover-screen";
import { WaxSeal } from "@/components/ui/wax-seal";
import { getRecipient } from "@/lib/auth/session";
import { loadGift } from "@/lib/services/experience";

export const metadata: Metadata = { title: "Un regalo · El sapito de oro" };

/** Destino de los códigos QR: /regalo/<código aleatorio>. */
export default function GiftPage(props: PageProps<"/regalo/[codigo]">) {
  return (
    <Suspense
      fallback={
        <CoverScreen>
          <WaxSeal className="w-16 opacity-60" />
        </CoverScreen>
      }
    >
      <Gift params={props.params} />
    </Suspense>
  );
}

async function Gift({ params }: Pick<PageProps<"/regalo/[codigo]">, "params">) {
  const recipient = await getRecipient();
  if (!recipient) {
    return (
      <CoverScreen>
        <PrivateGate detail="Este regalo es para alguien especial. Si eres tú, abre primero tu enlace privado en este teléfono y vuelve a escanear el código." />
      </CoverScreen>
    );
  }

  const { codigo } = await params;
  const result = await loadGift(recipient, codigo);

  if (result.status !== "open") {
    return (
      <CoverScreen>
        <span className="grid size-16 place-items-center rounded-full border border-marfil/20">
          <CalendarClock className="size-5 text-marfil/70" aria-hidden />
        </span>
        <h1 className="mt-8 font-serif text-3xl font-medium italic">
          {result.status === "not-yet" ? "Todavía no es momento" : "Este código no abre nada"}
        </h1>
        <p className="mt-4 max-w-xs text-[15px] leading-7 text-marfil/70">
          {result.status === "not-yet"
            ? `Podrás reclamar este regalo a partir del ${result.date}.`
            : "Revisa que hayas escaneado el código completo."}
        </p>
        <CalendarLink />
      </CoverScreen>
    );
  }

  return (
    <main className="noche sobre-oscuro min-h-dvh text-marfil">
      <DiscoveredCouponsBar variant="dark" />
      <div className="seguro-x seguro-abajo mx-auto flex min-h-[70dvh] max-w-xl flex-col items-center justify-center py-10">
        <WaxSeal className="w-14 animate-sello" />
        <p className="versalitas mt-6 text-marfil/70 animate-aparecer">Para {recipient.name}</p>
        <div className="mt-8 w-full animate-aparecer [animation-delay:250ms]">
          <GiftReveal
            code={result.gift.code}
            alreadyClaimed={Boolean(result.gift.claim)}
            initiallyOpen
          >
            <GiftTicket gift={result.gift} />
          </GiftReveal>
        </div>
        <CalendarLink />
      </div>
    </main>
  );
}

function CalendarLink() {
  return (
    <Link
      href="/calendario"
      className="mt-10 inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm text-marfil/80 transition hover:text-marfil"
    >
      <ArrowLeft className="size-4" aria-hidden /> Ir al calendario
    </Link>
  );
}
