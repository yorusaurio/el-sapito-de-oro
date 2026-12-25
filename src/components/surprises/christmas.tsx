import type { CSSProperties } from "react";

/** Adornos de la carta de Navidad. Todo es SVG y CSS: no descarga nada extra. */

/** Pseudoazar estable, para que los copos caigan repartidos. */
function scatter(n: number): number {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const FLAKES = Array.from({ length: 46 }, (_, index) => {
  const size = 2 + scatter(index + 1) * 4.5;
  const duration = 9 + scatter(index + 101) * 11;
  return {
    left: `${(scatter(index + 201) * 100).toFixed(2)}%`,
    width: `${size.toFixed(1)}px`,
    height: `${size.toFixed(1)}px`,
    opacity: Number((0.35 + scatter(index + 301) * 0.55).toFixed(2)),
    animationDuration: `${duration.toFixed(1)}s`,
    animationDelay: `-${(scatter(index + 401) * duration).toFixed(1)}s`,
    "--deriva": `${Math.round(scatter(index + 501) * 80 - 40)}px`,
  } as CSSProperties;
});

export function Snowfall() {
  return (
    <div className="nieve" aria-hidden>
      {FLAKES.map((style, index) => (
        <span key={index} className="copo" style={style} />
      ))}
    </div>
  );
}

const BULBS = ["#e5484d", "#f2c45a", "#4caf7d", "#fff3d6"];

export function FairyLights() {
  return (
    <div className="guirnalda" aria-hidden>
      {Array.from({ length: 12 }, (_, index) => {
        const color = BULBS[index % BULBS.length];
        return (
          <span key={index} className="guirnalda-tramo">
            <svg viewBox="0 0 40 16" preserveAspectRatio="none" className="h-4 w-full">
              <path d="M0 2 Q20 22 40 2" fill="none" stroke="#2f6b4f" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
            <span
              className="foco"
              style={{ backgroundColor: color, color, animationDelay: `-${(index % 5) * 0.55}s` }}
            />
          </span>
        );
      })}
    </div>
  );
}

export function HollySprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 56" className={className} aria-hidden>
      <g fill="#1d5c43" stroke="#c9a14a" strokeWidth="1" strokeLinejoin="round">
        <path d="M58 30C50 14 38 12 30 6c0 8-4 8-11 9 6 4 4 8 0 13 9-1 9 3 10 9 7-5 12-4 17 0 3-5 6-7 12-7Z" />
        <path d="M62 30C70 14 82 12 90 6c0 8 4 8 11 9-6 4-4 8 0 13-9-1-9 3-10 9-7-5-12-4-17 0-3-5-6-7-12-7Z" />
      </g>
      <path d="M56 31 32 20M64 31l24-11" stroke="#c9a14a" strokeWidth="0.8" fill="none" />
      <g fill="#b3202e">
        <circle cx="60" cy="28" r="6.5" />
        <circle cx="53" cy="38" r="5.5" />
        <circle cx="67" cy="38" r="5.5" />
      </g>
      <g fill="#fff" opacity="0.65">
        <circle cx="58" cy="26" r="1.6" />
        <circle cx="51.5" cy="36" r="1.4" />
        <circle cx="65.5" cy="36" r="1.4" />
      </g>
    </svg>
  );
}

const STAR = "M0-10 2.9-3.1 9.5-3.1 4.4 1.4 6.2 8.1 0 4.2-6.2 8.1-4.4 1.4-9.5-3.1-2.9-3.1Z";

export function StarDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#c9a14a]" />
      <svg viewBox="-12 -12 24 24" className="size-4">
        <path d={STAR} fill="#c9a14a" />
      </svg>
      <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#c9a14a]" />
    </div>
  );
}

const TREES = [
  { x: 34, height: 70, color: "#1d5c43" },
  { x: 92, height: 98, color: "#b3202e" },
  { x: 154, height: 62, color: "#1d5c43" },
  { x: 208, height: 86, color: "#b3202e" },
] as const;

const GROUND = 118;

const SPECKS = [
  [8, 40], [20, 92], [58, 24], [64, 78], [122, 16], [128, 66], [132, 100],
  [176, 30], [184, 84], [232, 44], [228, 100], [62, 52], [178, 58],
] as const;

/** Los cuatro arbolitos, como los del polo de la tercera foto. */
export function ChristmasTrees({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 126" className={className} aria-hidden>
      <g fill="#c9a14a">
        {SPECKS.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.3" />
        ))}
      </g>
      {TREES.map((tree) => {
        const top = GROUND - tree.height;
        const tiers = Math.round(tree.height / 9);
        return (
          <g key={tree.x} fill="none" stroke={tree.color} strokeWidth="2" strokeLinecap="round">
            <path d={`M${tree.x} ${top + 6}V${GROUND}`} stroke="#6b3a2a" />
            {Array.from({ length: tiers - 1 }, (_, tier) => {
              const y = top + 10 + tier * 8;
              const reach = 5 + (tier / tiers) * 20;
              return (
                <path
                  key={tier}
                  d={`M${tree.x - reach} ${y + 7}Q${tree.x - reach / 3} ${y + 3} ${tree.x} ${y - 3}Q${tree.x + reach / 3} ${y + 3} ${tree.x + reach} ${y + 7}`}
                />
              );
            })}
            <path d={STAR} transform={`translate(${tree.x} ${top})`} fill="#e0b84f" stroke="none" />
          </g>
        );
      })}
    </svg>
  );
}

/** Arbolito para el centro del sello de lacre. */
export function SealTree() {
  return (
    <svg viewBox="0 0 48 48" className="relative w-[62%]" aria-hidden>
      <path d="M24 9 33 21h-5l8 10h-6l7 8H11l7-8h-6l8-10h-5Z" fill="#fff6e6" />
      <path d="M21.5 39h5v5h-5Z" fill="#fff6e6" />
      <path d={STAR} transform="translate(24 8) scale(0.65)" fill="#f2c45a" />
    </svg>
  );
}
