// Seeds the demo accounts + dummy data, or resets them to their initial state.
// Accounts that users registered themselves, and everything they own, are kept.
import { buildSeedData, DEMO_PASSWORD } from '../src/seedData.js';
import { COLLECTIONS } from './collections.js';
import { hashPassword } from './auth.js';

export const upsertRecord = async (db, collection, record, actorId = null) => {
  const cfg = COLLECTIONS[collection];
  const cols = cfg.columns(record);
  const names = ['id', ...Object.keys(cols), 'data', 'updated_by'];
  const values = [record.id, ...Object.values(cols), JSON.stringify(record), actorId];
  const placeholders = values.map((_, i) => `$${i + 1}`);
  const updates = names
    .filter((n) => n !== 'id')
    .map((n) => `${n} = EXCLUDED.${n}`)
    .concat('updated_at = now()');
  await db.query(
    `INSERT INTO ${cfg.table} (${names.join(', ')}) VALUES (${placeholders.join(', ')})
     ON CONFLICT (id) DO UPDATE SET ${updates.join(', ')}`,
    values
  );
};

export const upsertRating = (db, workerId, rating, actorId = null) =>
  db.query(
    `INSERT INTO worker_ratings (worker_id, data, updated_by) VALUES ($1, $2, $3)
     ON CONFLICT (worker_id) DO UPDATE SET data = EXCLUDED.data, updated_at = now(), updated_by = EXCLUDED.updated_by`,
    [workerId, JSON.stringify(rating), actorId]
  );

export const upsertProfile = (db, accountId, data) =>
  db.query(
    `INSERT INTO account_profiles (account_id, data) VALUES ($1, $2)
     ON CONFLICT (account_id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()`,
    [accountId, JSON.stringify(data)]
  );

export const resetDemoData = async (db) => {
  const seed = buildSeedData();
  const demoIds = seed.accounts.map((a) => a.id);

  // Demo accounts always exist with the known demo password.
  for (const acc of seed.accounts) {
    await db.query(
      `INSERT INTO accounts (id, email, role, password_hash, is_demo)
       VALUES ($1, $2, $3, $4, true)
       ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, role = EXCLUDED.role,
         password_hash = EXCLUDED.password_hash, is_demo = true`,
      [acc.id, acc.email, acc.role, await hashPassword(DEMO_PASSWORD)]
    );
  }

  const { rows: users } = await db.query(
    'SELECT id, role FROM accounts WHERE NOT is_demo'
  );
  const userIds = users.map((u) => u.id);
  const userWorkerIds = users.filter((u) => u.role === 'worker').map((u) => u.id);
  const ids = (list) => list.map((r) => r.id);

  // Remove demo-owned data and every seed record; keep what user accounts own.
  await db.query(
    `DELETE FROM candidates
      WHERE id = ANY($1)
         OR NOT (worker_id = ANY($2)
                 OR job_id IN (SELECT id FROM jobs WHERE owner_id = ANY($3)))`,
    [ids(seed.candidates), userWorkerIds, userIds]
  );
  await db.query(
    'DELETE FROM applications WHERE id = ANY($1) OR NOT (worker_id = ANY($2))',
    [ids(seed.applications), userWorkerIds]
  );
  await db.query(
    'DELETE FROM jobs WHERE id = ANY($1) OR owner_id IS NULL OR NOT (owner_id = ANY($2))',
    [ids(seed.jobs), userIds]
  );
  await db.query(
    'DELETE FROM payment_transactions WHERE id = ANY($1) OR owner_id IS NULL OR NOT (owner_id = ANY($2))',
    [ids(seed.transactions), userIds]
  );
  await db.query(
    'DELETE FROM worker_notifications WHERE id = ANY($1) OR worker_id IS NULL OR NOT (worker_id = ANY($2))',
    [ids(seed.workerNotifications), userWorkerIds]
  );
  await db.query(
    'DELETE FROM hrd_notifications WHERE id = ANY($1) OR owner_id IS NULL OR NOT (owner_id = ANY($2))',
    [ids(seed.hrdNotifications), userIds]
  );

  // Lists are read back newest-first (ORDER BY seq DESC), so insert them in
  // reverse to keep the seed's original order on screen.
  const insertAll = async (collection, list) => {
    for (const record of [...list].reverse()) await upsertRecord(db, collection, record);
  };
  await insertAll('jobs', seed.jobs);
  await insertAll('applications', seed.applications);
  await insertAll('candidates', seed.candidates);
  await insertAll('transactions', seed.transactions);
  await insertAll('workerNotifications', seed.workerNotifications);
  await insertAll('hrdNotifications', seed.hrdNotifications);
  for (const [workerId, rating] of Object.entries(seed.ratings)) {
    await upsertRating(db, workerId, rating);
  }
  for (const id of demoIds) await upsertProfile(db, id, seed.profiles[id]);

  return {
    accounts: demoIds.length,
    jobs: seed.jobs.length,
    candidates: seed.candidates.length,
    keptUserAccounts: userIds.length
  };
};
