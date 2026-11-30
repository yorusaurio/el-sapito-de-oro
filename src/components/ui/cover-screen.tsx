import type { ReactNode } from "react";

/** Pantalla nocturna centrada para portadas, accesos y mensajes breves. */
export function CoverScreen({ children }: { children: ReactNode }) {
  return (
    <main className="noche sobre-oscuro min-h-dvh text-marfil">
      <div className="seguro-x mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center py-16 text-center">
        {children}
      </div>
    </main>
  );
}
