import type { Gift } from "./types";

/**
 * Semilla de regalos. En runtime la fuente de verdad es Supabase /admin/regalos.
 */
export const GIFTS: readonly Gift[] = [
  {
    id: "gomitas-starburst",
    code: "r03Yr_bEnA9CSIsi3bjH",
    kind: "cupon",
    title: "Gomitas Starburst",
    description: [
      "Vale por un pack de gomitas Starburst Original (7.2 oz).",
      "Esas que tanto te gustan.",
    ],
    redeem: "Muéstrale esta pantalla a Sebastián para canjearlas.",
    availableFromDay: 1,
    placeholder: false,
  },
  {
    id: "squishy-pina",
    code: "W6Y8pgPRs3hU9VCUb969",
    kind: "cupon",
    title: "Squishy piña",
    description: [
      "Vale por un squishy en forma de piña.",
      "Suavecito, apretable y con vibes de Portal… más o menos.",
    ],
    redeem: "Muéstrale esta pantalla a Sebastián para canjearlo.",
    availableFromDay: 2,
    placeholder: false,
  },
];
