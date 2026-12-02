// Postgres connection for HARIAN (Neon). Uses node-postgres with the pooled
// DATABASE_URL; on Vercel the pool is attached to Fluid compute so idle
// connections are released before the function instance is suspended.
import pg from 'pg';
import { attachDatabasePool } from '@vercel/functions';

// Keep today's strict TLS behaviour explicit (pg warns that "require" will
// become weaker in its next major version).
export const normalizeConnectionString = (url) =>
  String(url || '').replace(/sslmode=(require|prefer|verify-ca)/, 'sslmode=verify-full');

let pool = null;

export const getPool = () => {
  if (pool) return pool;
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      'DATABASE_URL belum diatur. Jalankan `neon deploy` (lokal) atau tambahkan env var di Vercel.'
    );
  }
  pool = new pg.Pool({
    connectionString: normalizeConnectionString(connectionString),
    max: 5,
    idleTimeoutMillis: 5000
  });
  if (process.env.VERCEL) attachDatabasePool(pool);
  return pool;
};

export const query = (text, params) => getPool().query(text, params);

// Runs fn(client) inside a transaction; rolls back on any error.
export const withTransaction = async (fn) => {
  const client = await getPool().connect();
  try {
    await client.query('BEGIN');
    const result = await fn(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {});
    throw error;
  } finally {
    client.release();
  }
};
