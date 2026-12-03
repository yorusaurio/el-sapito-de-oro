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
  {
    id: "polo-nueve-meses",
    code: "J7cW7igTheu6sXahGeTY",
    kind: "cupon",
    title: "Polo de los 9 meses",
    description: [
      "Vale por un polo boxy fit color negro, personalizado por Yorusito Store.",
      "Hecho a tu medida, a tu gusto, y para conmemorar estos 9 meses.",
      "El diseño es un secreto: lo vas a ver en persona.",
    ],
    redeem: "Muéstrale esta pantalla a Sebastián para canjearlo.",
    availableFromDay: 3,
    placeholder: false,
  },
];
