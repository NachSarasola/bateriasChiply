/** Carpeta donde se guardan las fotos que sube el panel: un volumen de Railway montado en /data. */
export const DIR_FOTOS = process.env.UPLOAD_DIR ?? './data/fotos';

/** Tope por archivo: el navegador ya las reduce (FotoUploader), así que esto es solo un freno. */
export const MAX_BYTES_FOTO = 3 * 1024 * 1024;
