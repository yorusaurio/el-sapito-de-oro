import { WaxSeal } from "@/components/ui/wax-seal";
import { loadSiteCopy } from "@/lib/data/catalog";

/** Lo que ve cualquier persona sin sesión: nada del contenido, solo la puerta. */
export async function PrivateGate({ detail }: { detail?: string }) {
  const copy = await loadSiteCopy();
  return (
    <>
      <WaxSeal className="w-16 animate-sello" />
      <h1 className="mt-8 font-serif text-3xl font-medium italic text-balance animate-aparecer">
        {copy.gate.title}
      </h1>
      <p className="mt-4 max-w-xs text-[15px] leading-7 text-marfil/70 text-pretty animate-aparecer">
        {detail ?? copy.gate.body}
      </p>
    </>
  );
}
