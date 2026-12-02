// Prints registered accounts and the latest activity. Usage: npm run db:lihat
import { query, getPool } from '../server/db.js';

const accounts = await query(
  `SELECT email, role, CASE WHEN is_demo THEN 'demo' ELSE 'terdaftar' END AS jenis,
          to_char(created_at AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI') AS dibuat,
          to_char(last_login_at AT TIME ZONE 'Asia/Jakarta', 'YYYY-MM-DD HH24:MI') AS login_terakhir
     FROM accounts ORDER BY is_demo, created_at`
);
console.log(`\nAkun terdaftar (${accounts.rowCount}):`);
console.table(accounts.rows);

const activity = await query(
  `SELECT to_char(created_at AT TIME ZONE 'Asia/Jakarta', 'MM-DD HH24:MI:SS') AS waktu, action AS aksi, summary AS ringkasan
     FROM activity_log ORDER BY id DESC LIMIT 25`
);
console.log('\nAktivitas terbaru (25):');
console.table(activity.rows);
await getPool().end();
