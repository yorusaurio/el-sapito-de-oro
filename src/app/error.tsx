"use client";

import { WaxSeal } from "@/components/ui/wax-seal";

export default function ErrorPage({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <main className="noche sobre-oscuro min-h-dvh text-marfil">
      <div className="seguro-x mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center text-center">
        <WaxSeal className="w-16" />
        <h1 className="mt-8 font-serif text-3xl font-medium italic">El sobre se trabó</h1>
        <p className="mt-4 max-w-xs text-[15px] leading-7 text-marfil/70">
          Algo no cargó como debía. Revisa tu conexión y vuelve a intentarlo.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="mt-10 inline-flex h-12 items-center rounded-full bg-marfil px-8 text-[15px] font-medium text-noche transition hover:bg-white"
        >
          Intentar de nuevo
        </button>
      </div>
    </main>
  );
}
