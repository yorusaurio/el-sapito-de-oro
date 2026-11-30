"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { openPrivateLink } from "@/app/actions";
import { WaxSeal } from "@/components/ui/wax-seal";

type Status = "opening" | "invalid" | "error";

export function AccessExchange() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("opening");
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const token = window.location.hash.slice(1);
    // El token desaparece de la barra de direcciones y del historial de inmediato.
    window.history.replaceState(null, "", window.location.pathname);

    if (!token) {
      queueMicrotask(() => setStatus("invalid"));
      return;
    }
    openPrivateLink(token)
      .then(({ ok }) => (ok ? router.replace("/") : setStatus("invalid")))
      .catch(() => setStatus("error"));
  }, [router]);

  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center">
      <WaxSeal className={`w-16 ${status === "opening" ? "animate-pulse" : ""}`} />
      {status === "opening" ? (
        <p className="mt-8 font-serif text-2xl italic">Abriendo tu carta…</p>
      ) : (
        <>
          <h1 className="mt-8 font-serif text-3xl font-medium italic">
            {status === "invalid" ? "Este enlace ya no abre nada" : "Algo no salió bien"}
          </h1>
          <p className="mt-4 max-w-xs text-[15px] leading-7 text-marfil/70">
            {status === "invalid"
              ? "Puede que haya sido renovado. Pídele a Sebastián tu enlace más reciente."
              : "No pudimos abrir la carta. Revisa tu conexión e inténtalo de nuevo con el mismo enlace."}
          </p>
        </>
      )}
    </div>
  );
}
