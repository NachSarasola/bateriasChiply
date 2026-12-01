import type { Db } from './db';

/** Los textos editables del sitio: una tabla clave/valor en Postgres. */
export async function cargarTextos(db: Db): Promise<Record<string, string>> {
  const filas = await db.all<{ clave: string; valor: string }>('SELECT clave, valor FROM textos');
  const textos: Record<string, string> = {};
  for (const fila of filas) textos[fila.clave] = fila.valor;
  return textos;
}
