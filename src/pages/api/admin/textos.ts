import type { APIRoute } from 'astro';
import { cargarTextos } from '../../../lib/textos';
import { db } from '../../../lib/db';

const json = (datos: unknown, status = 200) =>
  new Response(JSON.stringify(datos), { status, headers: { 'Content-Type': 'application/json' } });

export const GET: APIRoute = async () => {
  const textos = await cargarTextos(db);
  return json({ textos });
};

export const PUT: APIRoute = async (context) => {
  const body = (await context.request.json()) as {
    textos?: Record<string, string>;
  };
  const entradas = Object.entries(body.textos ?? {});

  // Una fila vacia vuelve al valor de fabrica (borrarla), no queda guardada como "".
  const sentencias = entradas.map(([clave, valor]): [string, unknown[]] =>
    valor?.trim()
      ? [
          `INSERT INTO textos (clave, valor) VALUES ($1, $2)
           ON CONFLICT (clave) DO UPDATE SET valor = excluded.valor`,
          [clave, valor.trim()],
        ]
      : ['DELETE FROM textos WHERE clave = $1', [clave]],
  );

  if (sentencias.length > 0) await db.transaction(sentencias);
  return json({ ok: true });
};
