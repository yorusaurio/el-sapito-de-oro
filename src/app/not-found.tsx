import Link from "next/link";
import { CoverScreen } from "@/components/ui/cover-screen";
import { WaxSeal } from "@/components/ui/wax-seal";

export default function NotFound() {
  return (
    <CoverScreen>
      <WaxSeal className="w-16" />
      <h1 className="mt-8 font-serif text-3xl font-medium italic">Aquí no hay ningún sobre</h1>
      <p className="mt-4 max-w-xs text-[15px] leading-7 text-marfil/70">El calendario va del 1 al 29 de diciembre.</p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 items-center rounded-full bg-marfil px-8 text-[15px] font-medium text-noche transition hover:bg-white"
      >
        Volver
      </Link>
    </CoverScreen>
  );
}
