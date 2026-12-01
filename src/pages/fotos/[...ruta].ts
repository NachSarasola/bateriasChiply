import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { DIR_FOTOS } from '../../lib/fotos';

/**
 * Sirve las fotos subidas desde el panel, que viven en el volumen del servidor
 * (UPLOAD_DIR). Pública a propósito: el middleware solo protege /admin y /api/admin.
 */
export const GET: APIRoute = async (context) => {
  const ruta = context.params.ruta;
  if (!ruta || !ruta.endsWith('.webp')) return new Response('No encontrada', { status: 404 });

  // Sin salir del directorio de fotos: "../" en la ruta no puede llegar a otro archivo.
  const base = resolve(DIR_FOTOS);
  const archivo = resolve(base, ruta);
  if (!archivo.startsWith(base + sep)) return new Response('No encontrada', { status: 404 });

  try {
    const datos = await readFile(archivo);
    return new Response(datos, {
      headers: {
        'Content-Type': 'image/webp',
        'X-Content-Type-Options': 'nosniff',
        // El nombre incluye timestamp + random y nunca se reescribe: cachear para siempre es seguro.
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch {
    return new Response('No encontrada', { status: 404 });
  }
};
