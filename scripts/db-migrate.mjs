// Applies db/migrations/*.sql in order, once each, over the direct connection.
// Usage: npm run db:migrate
import { readdir, readFile } from 'node:fs/promises';
import pg from 'pg';
import { normalizeConnectionString } from '../server/db.js';

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_URL_UNPOOLED belum diatur (jalankan `neon deploy`).');

const client = new pg.Client({ connectionString: normalizeConnectionString(url) });
await client.connect();
try {
  await client.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())`);
  const dir = new URL('../db/migrations/', import.meta.url);
  const files = (await readdir(dir)).filter((f) => f.endsWith('.sql')).sort();
  const { rows } = await client.query('SELECT version FROM schema_migrations');
  const done = new Set(rows.map((r) => r.version));
  for (const file of files) {
    if (done.has(file)) {
      console.log(`- ${file} (sudah diterapkan)`);
      continue;
    }
    const sql = await readFile(new URL(file, dir), 'utf8');
    await client.query('BEGIN');
    try {
      await client.query(sql);
      await client.query('INSERT INTO schema_migrations (version) VALUES ($1)', [file]);
      await client.query('COMMIT');
      console.log(`✓ ${file} diterapkan`);
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    }
  }
} finally {
  await client.end();
}
