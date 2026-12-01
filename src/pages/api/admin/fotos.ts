import type { APIRoute } from 'astro';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { DIR_FOTOS, MAX_BYTES_FOTO } from '../../../lib/fotos';

const json = (datos: unknown, status = 200) =>
  new Response(JSON.stringify(datos), { status, headers: { 'Content-Type': 'application/json' } });

/**
 * Recibe dos blobs ya redimensionados por el navegador (FotoUploader.astro hace el
 * redimensionado: no hay librería de imágenes en el servidor) y los guarda en el
 * volumen del servidor.
 */
export const POST: APIRoute = async (context) => {
  const form = await context.request.formData();
  const principal = form.get('principal');
  const chica = form.get('chica');

  if (!(principal instanceof File) || !(chica instanceof File)) {
    return json({ error: 'Faltan los archivos.' }, 400);
  }
  if (principal.type !== 'image/webp' || chica.type !== 'image/webp') {
    return json({ error: 'Las fotos tienen que ser WebP.' }, 415);
  }
  if (principal.size > MAX_BYTES_FOTO || chica.size > MAX_BYTES_FOTO) {
    return json({ error: 'La foto pesa demasiado.' }, 413);
  }

  const [bytesPrincipal, bytesChica] = await Promise.all([
    principal.arrayBuffer().then((b) => Buffer.from(b)),
    chica.arrayBuffer().then((b) => Buffer.from(b)),
  ]);
  // El type lo declara el navegador; la cabecera RIFF....WEBP confirma que de verdad es WebP.
  const esWebp = (b: Buffer) => b.subarray(0, 4).toString() === 'RIFF' && b.subarray(8, 12).toString() === 'WEBP';
  if (!esWebp(bytesPrincipal) || !esWebp(bytesChica)) {
    return json({ error: 'Las fotos tienen que ser WebP.' }, 415);
  }

  const nombre = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const carpeta = join(DIR_FOTOS, 'productos');
  await mkdir(carpeta, { recursive: true });
  await Promise.all([
    writeFile(join(carpeta, `${nombre}.webp`), bytesPrincipal),
    writeFile(join(carpeta, `${nombre}-sm.webp`), bytesChica),
  ]);

  return json(
    { url: `/fotos/productos/${nombre}.webp`, urlChica: `/fotos/productos/${nombre}-sm.webp` },
    201,
  );
};
