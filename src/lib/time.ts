import "server-only";

/**
 * Instante actual según el servidor. El navegador nunca decide qué día es.
 *
 * Solo en desarrollo local se puede simular otra fecha con SAPITO_PREVIEW_NOW
 * para previsualizar días futuros; en producción la variable se ignora.
 */
export function currentInstant(): Date {
  if (process.env.NODE_ENV !== "production") {
    const preview = process.env.SAPITO_PREVIEW_NOW;
    if (preview) {
      const date = new Date(preview);
      if (!Number.isNaN(date.getTime())) return date;
    }
  }
  return new Date();
}
