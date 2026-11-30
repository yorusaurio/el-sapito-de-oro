import type { ReactNode } from "react";
import { BeetleMark } from "./beetle-mark";

/** Sello de lacre en tonos frambuesa y borgoña. */
export function WaxSeal({ className = "", children }: { className?: string; children?: ReactNode }) {
  return (
    <span
      className={`relative inline-grid aspect-square place-items-center rounded-full text-marfil shadow-[0_6px_18px_-6px_rgb(80_1_21/0.7),inset_0_1px_0_rgb(255_255_255/0.18)] ${className}`}
      style={{
        background:
          "radial-gradient(circle at 35% 30%, #c8385b 0%, var(--color-frambuesa) 30%, var(--color-borgona) 70%, var(--color-vino) 100%)",
      }}
    >
      <span className="absolute inset-[9%] rounded-full border border-marfil/25" aria-hidden />
      {children ?? <BeetleMark className="relative w-[58%]" />}
    </span>
  );
}
