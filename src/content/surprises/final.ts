import type { Surprise } from "../types";
import { TITULOS_PRELIMINARES } from "./titulos";

const dia29 = TITULOS_PRELIMINARES.find((entry) => entry.day === 29)!;

/**
 * 29 de diciembre — el cumpleaños de Vivi y el cierre del calendario.
 * Título preliminar del acróstico; el contenido se construye en /admin.
 */
export const FINALE: Surprise = {
  id: "dia-29-final",
  day: 29,
  type: "final",
  title: dia29.title,
  hint: dia29.letter,
  subtitle: "Contenido provisional",
  placeholder: true,
  content: {
    epigraph: "Epígrafe provisional: una frase breve para abrir el último sobre.",
    chapters: [
      {
        kind: "mensaje",
        text: "Capítulo provisional. Sebastián irá construyendo este final durante diciembre.",
      },
      {
        kind: "carta",
        greeting: "Saludo provisional,",
        paragraphs: [
          "Esta es la estructura de la carta final. Su texto definitivo todavía no está escrito.",
        ],
        signature: "Firma provisional",
      },
    ],
  },
};
