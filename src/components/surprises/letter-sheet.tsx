import { ChristmasTrees, HollySprig, StarDivider } from "@/components/surprises/christmas";
import { SurpriseBlocks } from "@/components/surprises/surprise-blocks";
import { BeetleMark } from "@/components/ui/beetle-mark";
import { Ornament } from "@/components/ui/ornament";
import type { SurpriseView } from "@/lib/services/experience";

/** La hoja de una carta: encabezado, contenido y remate. */
export function LetterSheet({ view, christmas = false }: { view: SurpriseView; christmas?: boolean }) {
  return (
    <article
      className={`papel mt-6 rounded-[6px] px-6 py-10 text-tinta shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] sm:mt-10 sm:px-14 sm:py-16 ${
        christmas ? "carta-navidad" : ""
      }`}
    >
      <header className="text-center">
        {christmas ? <HollySprig className="mx-auto mb-4 w-28" /> : null}
        {view.day === 3 ? <p className="versalitas mb-4 text-borgona">Nueve meses</p> : null}
        <p className="versalitas text-frambuesa">
          {view.kindLabel} · {view.weekday} {view.date}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight font-medium text-tinta text-balance sm:text-5xl">
          {view.title}
        </h1>
        {view.subtitle ? <p className="mt-3 font-serif text-xl italic text-tinta-suave">{view.subtitle}</p> : null}
        {view.placeholder ? <Provisional /> : null}
        {christmas ? <StarDivider className="mt-8" /> : <Ornament className="mt-8 text-borgona" />}
      </header>
      <div className="mt-10">
        <SurpriseBlocks
          blocks={view.blocks}
          videoGateId={`dia-${String(view.day).padStart(2, "0")}`}
          videoGateCatch="Te conozco tan bien, mi amor, tan bien...."
          separator={christmas ? <StarDivider className="mb-12" /> : null}
        />
      </div>
      {christmas ? (
        <ChristmasTrees className="mx-auto mt-14 w-full max-w-[17rem]" />
      ) : (
        <LetterFooter />
      )}
    </article>
  );
}

export function LetterFooter() {
  return (
    <div className="mt-14 flex justify-center text-borgona/70" aria-hidden>
      <BeetleMark className="w-9" />
    </div>
  );
}

export function Provisional({ dark = false }: { dark?: boolean }) {
  return (
    <p
      className={`mx-auto mt-5 inline-block rounded-full border px-3 py-1 text-xs ${
        dark ? "border-marfil/25 text-marfil/70" : "border-niebla text-tinta-suave"
      }`}
    >
      Contenido provisional
    </p>
  );
}
