import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import pg from 'pg';

/**
 * Acceso a Postgres. Un solo pool por proceso; el servidor de Railway es un proceso
 * Node de larga vida, no un Worker por request, asi que el pool se reutiliza.
 */
export interface Db {
  all<T>(sql: string, params?: unknown[]): Promise<T[]>;
  first<T>(sql: string, params?: unknown[]): Promise<T | null>;
  run(sql: string, params?: unknown[]): Promise<{ rowCount: number; rows: Record<string, unknown>[] }>;
  /** Todas las sentencias en una transaccion: o entran todas o ninguna. */
  transaction(sentencias: Array<[sql: string, params?: unknown[]]>): Promise<void>;
}

// Tipos INT8/NUMERIC (conteos, sumas) llegan como string por defecto; los campos del
// esquema son INTEGER (INT4) y ya vienen como number, esto cubre COUNT(*) y similares.
pg.types.setTypeParser(20, (v) => Number(v));

function crearPool(): pg.Pool {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('Falta DATABASE_URL (la URL de Postgres).');
  // La red privada de Railway (*.railway.internal) no usa TLS; la URL publica si.
  // PGSSL=disable permite forzarlo a mano si hiciera falta.
  const sinSsl = process.env.PGSSL === 'disable' || /railway\.internal|localhost|127\.0\.0\.1/.test(url);
  const nuevo = new pg.Pool({ connectionString: url, ssl: sinSsl ? false : { rejectUnauthorized: false } });
  // Sin este listener, una conexion ociosa cortada (reinicio de Postgres, mantenimiento
  // de Railway) emite 'error' sin manejar y tira abajo todo el proceso.
  nuevo.on('error', (error) => console.error('Postgres: conexion ociosa caida:', error.message));
  return nuevo;
}

let pool: pg.Pool | undefined;
const getPool = () => (pool ??= crearPool());

export const db: Db = {
  async all<T>(sql: string, params: unknown[] = []) {
    return (await getPool().query(sql, params)).rows as T[];
  },
  async first<T>(sql: string, params: unknown[] = []) {
    return ((await getPool().query(sql, params)).rows[0] as T | undefined) ?? null;
  },
  async run(sql: string, params: unknown[] = []) {
    const r = await getPool().query(sql, params);
    return { rowCount: r.rowCount ?? 0, rows: r.rows };
  },
  async transaction(sentencias) {
    const cliente = await getPool().connect();
    try {
      await cliente.query('BEGIN');
      for (const [sql, params] of sentencias) await cliente.query(sql, params ?? []);
      await cliente.query('COMMIT');
    } catch (error) {
      await cliente.query('ROLLBACK');
      throw error;
    } finally {
      cliente.release();
    }
  },
};

// Se resuelve desde la raiz del proyecto (donde corre `npm start`), no desde este
// archivo: despues del build queda empaquetado dentro de dist/ y una ruta relativa a el
// ya no encuentra la carpeta db/.
const leerSql = (archivo: string) => readFileSync(join(process.cwd(), 'db', archivo), 'utf-8');

let listo: Promise<void> | undefined;

/**
 * Crea las tablas y carga el catalogo real si la tabla esta vacia. Idempotente:
 * se llama desde el middleware en cada request pero solo trabaja la primera vez.
 * Si falla (base todavia arrancando) se reintenta en el request siguiente.
 */
export function ensureSchema(): Promise<void> {
  listo ??= (async () => {
    await getPool().query(leerSql('schema.sql'));
    const hay = await db.first('SELECT 1 FROM baterias LIMIT 1');
    if (!hay) await getPool().query(leerSql('catalogo.sql'));
  })().catch((error) => {
    listo = undefined;
    throw error;
  });
  return listo;
}
