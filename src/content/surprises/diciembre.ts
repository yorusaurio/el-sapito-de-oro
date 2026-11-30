import type { Surprise } from "../types";
import { TITULOS_PRELIMINARES } from "./titulos";

/**
 * Sorpresas del 1 al 28 de diciembre (semilla).
 * En runtime la fuente de verdad es Supabase / el panel admin.
 * Conserva el `id` de cada día al editar el contenido.
 */
export const DECEMBER_SURPRISES: readonly Surprise[] = TITULOS_PRELIMINARES.filter(
  (entry) => entry.day <= 28,
).map((entry) => pendiente(entry.day, entry.letter, entry.title));

/** Sorpresa provisional: título del acróstico listo; el cuerpo se escribe después. */
function pendiente(day: number, letter: string, title: string): Surprise {
  return {
    id: `dia-${String(day).padStart(2, "0")}`,
    day,
    type: "carta",
    title,
    hint: letter,
    subtitle: "Contenido provisional",
    placeholder: true,
    content: {
      paragraphs: [
        "Este sobre todavía está en preparación.",
        "Sebastián reemplazará este texto provisional con la sorpresa de este día.",
      ],
    },
    // Día 1: la carta incluye el cupón de gomitas Starburst.
    ...(day === 1
      ? {
          extras: [
            {
              kind: "regalo" as const,
              giftId: "gomitas-starburst",
              note: "Un dulce para empezar diciembre.",
            },
          ],
        }
      : {}),
  };
}
