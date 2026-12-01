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
    line: "Un diciembre lleno de pequeños momentos para ti.",
    intro:
      "Del 1 al 29 de diciembre, te espera una sorpresa cada día. Abre cada sobre para descubrir un mensaje, un recuerdo o un regalo preparado especialmente para ti.",
    rhythm: "Cada noche, a las 12:00 a. m. (hora de Lima), se abrirá una nueva sorpresa.",
    cta: "Abrir el calendario",
  },
  calendar: {
    anticipation:
      "Mi Vivi, este pequeño espacio está lleno de cositas que me hacen pensar en ti. Ojalá pudiera ver tu carita cada vez que descubras una sorpresa. ¡Te amo muchísimo, mi amor!",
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
