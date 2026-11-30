/**
 * Textos generales de la experiencia.
 * Semilla / valores por defecto. En runtime la fuente de verdad es `site_copy` en Supabase
 * (editable desde /admin/textos).
 */

export interface SiteCopy {
  name: string;
  welcome: {
    eyebrow: string;
    line: string;
    intro: string;
    rhythm: string;
    cta: string;
  };
  calendar: {
    anticipation: string;
    before: string;
    birthday: string;
    after: string;
  };
  gate: {
    title: string;
    body: string;
  };
}

export const DEFAULT_SITE_COPY: SiteCopy = {
  name: "El sapito de oro",
  welcome: {
    eyebrow: "Una carta para Vivi",
    line: "Frase provisional: aquí irán unas palabras de Sebastián para recibirte.",
    intro:
      "Del 1 al 29 de diciembre, cada día guarda una pequeña sorpresa. Algunas son para leer, otras para mirar, escuchar o reclamar.",
    rhythm: "A medianoche, hora de Lima, se abre un sobre nuevo.",
    cta: "Abrir el calendario",
  },
  calendar: {
    anticipation: "Mensaje provisional: Sebastián escribirá aquí algo para esperar cada día.",
    before: "El primer sobre se abre el 1 de diciembre.",
    birthday: "Hoy es tu día.",
    after: "Todas las cartas siguen aquí, para cuando quieras volver.",
  },
  gate: {
    title: "Esta carta tiene destinataria",
    body: "Para entrar, abre el enlace privado que recibiste en este dispositivo.",
  },
};

/** @deprecated Usa loadSiteCopy() en el servidor. Se mantiene como alias de la semilla. */
export const SITE_COPY = DEFAULT_SITE_COPY;
