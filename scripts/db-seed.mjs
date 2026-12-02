// Creates/resets the demo accounts (password harian123) and dummy data.
// Accounts registered by users are kept. Usage: npm run db:seed
import { withTransaction, getPool } from '../server/db.js';
import { resetDemoData } from '../server/seed.js';
import { logActivity } from '../server/activity.js';

const result = await withTransaction(async (db) => {
  const summary = await resetDemoData(db);
  await logActivity(db, {
    action: 'reset_demo',
    entity: 'demo',
    summary: 'Data akun demo diisi ulang lewat `npm run db:seed`.'
  });
  return summary;
});
console.log('✓ Data demo siap:', result);
await getPool().end();
