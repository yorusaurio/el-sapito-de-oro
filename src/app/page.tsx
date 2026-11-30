import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { enterCalendar } from "@/app/actions";
import { PrivateGate } from "@/components/gate/private-gate";
import { CoverScreen } from "@/components/ui/cover-screen";
import { Ornament } from "@/components/ui/ornament";
import { WaxSeal } from "@/components/ui/wax-seal";
import { getRecipient } from "@/lib/auth/session";
import { loadSiteCopy } from "@/lib/data/catalog";

export default function HomePage(props: PageProps<"/">) {
  return (
    <CoverScreen>
      <Suspense fallback={<WaxSeal className="w-20 opacity-60" />}>
        <Home searchParams={props.searchParams} />
      </Suspense>
    </CoverScreen>
  );
}

async function Home({ searchParams }: Pick<PageProps<"/">, "searchParams">) {
  const recipient = await getRecipient();
  if (!recipient) return <PrivateGate />;

  const { bienvenida } = await searchParams;
  const returning = Boolean(recipient.welcomedAt);
  if (returning && bienvenida === undefined) redirect("/calendario");

  const site = await loadSiteCopy();
  const copy = site.welcome;
  const step = (index: number) => ({ animationDelay: `${120 + index * 110}ms` });

  return (
    <>
      <WaxSeal className="w-20 animate-sello" />
      <p className="versalitas mt-9 text-marfil/70 animate-aparecer" style={step(0)}>
        {copy.eyebrow.includes("Vivi") ? copy.eyebrow : `Una carta para ${recipient.name}`}
      </p>
      <h1
        className="mt-4 font-serif text-[2.9rem] leading-[1.02] font-medium italic tracking-tight text-balance sm:text-6xl animate-aparecer"
        style={step(1)}
      >
        {site.name}
      </h1>
      <p className="mt-6 max-w-sm font-serif text-xl leading-snug text-marfil/85 text-balance animate-aparecer" style={step(2)}>
        {copy.line}
      </p>
      <Ornament className="mt-9 text-marfil animate-aparecer" />
      <p className="mt-9 max-w-md text-[15px] leading-7 text-marfil/75 text-pretty animate-aparecer" style={step(3)}>
        {copy.intro}
      </p>
      <p className="mt-4 text-sm text-marfil/60 animate-aparecer" style={step(4)}>
        {copy.rhythm}
      </p>
      <p className="versalitas mt-8 text-marfil/55 animate-aparecer" style={step(5)}>
        1 — 29 · diciembre · 2026
      </p>

      <div className="mt-10 animate-aparecer" style={step(6)}>
        {returning ? (
          <Link href="/calendario" className={buttonClass}>
            Volver al calendario
          </Link>
        ) : (
          <form action={enterCalendar}>
            <button type="submit" className={buttonClass}>
              {copy.cta}
            </button>
          </form>
        )}
      </div>
    </>
  );
}

const buttonClass =
  "inline-flex h-12 items-center justify-center rounded-full bg-marfil px-8 text-[15px] font-medium text-noche shadow-[0_10px_30px_-12px_rgb(0_0_0/0.6)] transition duration-300 hover:bg-white active:scale-[0.98]";
