import type { Surprise } from "../types";

/**
 * Plantillas de referencia para cada tipo de sorpresa. Este archivo NO forma
 * parte del calendario: copia la plantilla que necesites en diciembre.ts,
 * cambia el `day`, conserva el `id` del día y reemplaza los textos.
 * TypeScript valida que cada plantilla tenga la forma correcta.
 */
export const EJEMPLOS: Record<Surprise["type"], Surprise> = {
  carta: {
    id: "dia-01",
    day: 1,
    type: "carta",
    title: "Título de la carta",
    hint: "Pista breve para la tarjeta",
    content: {
      greeting: "Saludo,",
      paragraphs: ["Primer párrafo.", "Segundo párrafo."],
      closing: "Despedida,",
      signature: "Firma",
    },
  },
  foto: {
    id: "dia-02",
    day: 2,
    type: "foto",
    title: "Título",
    content: {
      caption: "Frase asociada a las fotos.",
      photos: [
        { path: "dia-02/foto-1.jpg", alt: "Descripción de la foto", width: 1600, height: 1200 },
        { path: "dia-02/foto-2.jpg", alt: "Descripción", width: 1200, height: 1600, caption: "Pie opcional" },
      ],
    },
  },
  video: {
    id: "dia-03",
    day: 3,
    type: "video",
    title: "Título",
    content: {
      caption: "Frase opcional.",
      video: { path: "dia-03/video.mp4", poster: { path: "dia-03/portada.jpg" }, aspectRatio: 9 / 16 },
    },
  },
  audio: {
    id: "dia-04",
    day: 4,
    type: "audio",
    title: "Título",
    content: { caption: "Frase opcional.", audio: { path: "dia-04/nota-de-voz.m4a", title: "Nota de voz" } },
  },
  cancion: {
    id: "dia-05",
    day: 5,
    type: "cancion",
    title: "Título",
    content: {
      title: "Nombre de la canción",
      artist: "Artista",
      dedication: "Frase especial sobre la canción.",
      links: [{ label: "Escuchar en Spotify", url: "https://open.spotify.com/track/..." }],
    },
  },
  recuerdo: {
    id: "dia-06",
    day: 6,
    type: "recuerdo",
    title: "Título",
    content: {
      when: "Marzo de 2025",
      where: "Lugar",
      paragraphs: ["Lo que pasó ese día."],
      photos: [{ path: "dia-06/recuerdo.jpg", alt: "Descripción", width: 1600, height: 1067 }],
    },
  },
  cupon: {
    id: "dia-07",
    day: 7,
    type: "cupon",
    title: "Título",
    content: { giftId: "id-del-regalo", note: "Nota opcional." },
  },
  regalo: {
    id: "dia-08",
    day: 8,
    type: "regalo",
    title: "Título",
    content: { giftId: "id-del-regalo" },
  },
  experiencia: {
    id: "dia-09",
    day: 9,
    type: "experiencia",
    title: "Título",
    content: { giftId: "id-del-regalo" },
  },
  final: {
    id: "dia-29-final",
    day: 29,
    type: "final",
    title: "Título",
    content: {
      epigraph: "Frase de apertura.",
      chapters: [
        { kind: "mensaje", text: "Mensaje." },
        { kind: "carta", paragraphs: ["Carta."] },
        { kind: "fotos", photos: [{ path: "dia-29/foto.jpg", alt: "Descripción", width: 1600, height: 1200 }] },
        { kind: "video", video: { path: "dia-29/video.mp4" } },
        { kind: "cancion", title: "Canción", artist: "Artista" },
        { kind: "regalo", giftId: "id-del-regalo" },
      ],
    },
  },
};
