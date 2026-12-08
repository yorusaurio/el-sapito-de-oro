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
  {
    id: "collar-aretes-gatito",
    code: "qJhqS5cPBRMbfOl0N5oN",
    kind: "cupon",
    title: "Collar y aretes de gatito",
    description: [
      "Vale por un collar y unos aretes de gatito.",
      "Sé que ya tienes uno, pero estos me parecieron totalmente preciosos para ti.",
    ],
    redeem: "Muéstrale esta pantalla a Sebastián para canjearlo.",
    availableFromDay: 4,
    placeholder: false,
  },
  {
    id: "cherry-drops",
    code: "h4Br6yLhAvz_WnsTe0zN",
    kind: "cupon",
    title: "Cherry Drops",
    description: [
      "Vale por una lata de 200 g de caramelos Cavendish & Harvey Cherry Drops.",
      "Con mucho cuidado al comerlos. JAJAJA.",
    ],
    redeem: "Muéstrale esta pantalla a Sebastián para canjearlos.",
    availableFromDay: 5,
    placeholder: false,
  },
  {
    id: "sesion-masajes",
    code: "OnPTfG9WqsU2R5DyEsjz",
    kind: "cupon",
    title: "Sesión de masajes",
    description: [
      "Vale por una sesión de masajes de una hora.",
      "Hechos por mí.",
    ],
    redeem: "Muéstrale esta pantalla a Sebastián para canjearla.",
    availableFromDay: 6,
    placeholder: false,
  },
  {
    id: "combo-festin",
    code: "Cmg-FahTGCguWyLI135W",
    kind: "cupon",
    title: "Combo Festín",
    description: [
      "Un Combo Festín (hamburguesa + papas) con una Inca Kola Zero, exclusiva y únicamente para ti. ❤️",
      "Disfrútalo mientras vuelves a leer esta cartita y recuerda que siempre quiero verte sonreír. ¡Buen provecho, mi amorcito!",
    ],
    redeem: "Muéstrale esta pantalla a Sebastián para canjearlo.",
    availableFromDay: 7,
    placeholder: false,
  },
];
