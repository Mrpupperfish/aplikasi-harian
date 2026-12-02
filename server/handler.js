// HARIAN API. One Web-standard handler (Request -> Response) used both by the
// Vercel function (api/index.js) and by the Vite dev server (vite.config.ts).
import { getPool, withTransaction } from './db.js';
import {
  SESSION_COOKIE,
  createSession,
  destroySession,
  getSessionAccount,
  hashPassword,
  readCookie,
  sessionCookie,
  verifyPassword
} from './auth.js';
import {
  COLLECTIONS,
  LABELS,
  PUBLIC_COMPANY_FIELDS,
  WRITE_ORDER,
  checkWrite,
  publicCandidateView,
  relatedIdsFor
} from './collections.js';
import { actorLabel, diffForLog, logActivity, summarizeChange } from './activity.js';
import { resetDemoData, upsertProfile, upsertRating, upsertRecord } from './seed.js';
import {
  DEMO_ACCOUNTS,
  createBlankHrdProfile,
  createBlankWorkerProfile
} from '../src/seedData.js';
import { getDatesBetween } from '../src/jobScheduling.js';

const MAX_BODY_BYTES = 4 * 1024 * 1024; // Vercel functions accept up to 4.5 MB
const WRONG_LOGIN = 'Email atau Password salah, silahkan coba lagi.';
const ROLE_LABEL = { worker: 'Pekerja Harian', hrd: 'Instansi/HRD' };

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const json = (status, body, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      ...headers
    }
  });

const readJson = async (request) => {
  // JSON-only POSTs: a cross-site HTML form cannot send this content type.
  if (!(request.headers.get('content-type') || '').includes('application/json')) {
    throw new HttpError(415, 'Format permintaan harus JSON.');
  }
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    throw new HttpError(413, 'Data terlalu besar untuk disimpan sekaligus.');
  }
  try {
    return text ? JSON.parse(text) : {};
  } catch {
    throw new HttpError(400, 'Format JSON tidak valid.');
  }
};

const normalizeEmail = (email) => String(email || '').trim().toLowerCase();
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isRole = (role) => role === 'worker' || role === 'hrd';
const publicAccount = (a) => a && { id: a.id, email: a.email, role: a.role, isDemo: a.is_demo };

const pick = (source, template) =>
  Object.fromEntries(
    Object.keys(template).map((k) => [
      k,
      typeof source?.[k] === typeof template[k] ? source[k] : template[k]
    ])
  );

// ---------------------------------------------------------------------------
// State: everything the signed-in account may see.
// ---------------------------------------------------------------------------
const loadState = async (db, actor) => {
  const rows = async (sql, params = []) => (await db.query(sql, params)).rows.map((r) => r.data);
  const me = actor?.id ?? null;

  const jobs = await rows('SELECT data FROM jobs ORDER BY seq DESC');
  const ratingRows = (await db.query('SELECT worker_id, data FROM worker_ratings')).rows;
  const ratings = Object.fromEntries(ratingRows.map((r) => [r.worker_id, r.data]));

  // Public company profiles (for job details) + the full profile of the signed-in account.
  const profileRows = (
    await db.query(
      `SELECT a.id, a.role, p.data FROM accounts a JOIN account_profiles p ON p.account_id = a.id
        WHERE a.role = 'hrd' OR a.id = $1`,
      [me]
    )
  ).rows;
  const profiles = {};
  for (const r of profileRows) {
    if (r.id === me) {
      profiles[r.id] = r.data;
    } else {
      const company = r.data?.profile || {};
      profiles[r.id] = {
        profile: Object.fromEntries(PUBLIC_COMPANY_FIELDS.map((k) => [k, company[k] ?? '']))
      };
    }
  }

  const state = {
    jobs,
    ratings,
    profiles,
    applications: [],
    candidates: [],
    transactions: [],
    workerNotifications: [],
    hrdNotifications: []
  };

  if (actor?.role === 'worker') {
    state.applications = await rows(
      'SELECT data FROM applications WHERE worker_id = $1 ORDER BY seq DESC',
      [me]
    );
    // Own candidate rows in full; other applicants only as status counters (quota).
    state.candidates = (await rows('SELECT data FROM candidates ORDER BY seq DESC')).map(
      (c) => (c.workerId === me ? c : publicCandidateView(c))
    );
    state.workerNotifications = await rows(
      'SELECT data FROM worker_notifications WHERE worker_id = $1 ORDER BY seq DESC',
      [me]
    );
  } else if (actor?.role === 'hrd') {
    const ownJobs = 'SELECT id FROM jobs WHERE owner_id = $1';
    state.applications = await rows(
      `SELECT data FROM applications WHERE job_id IN (${ownJobs}) ORDER BY seq DESC`,
      [me]
    );
    state.candidates = await rows(
      `SELECT data FROM candidates WHERE job_id IN (${ownJobs}) ORDER BY seq DESC`,
      [me]
    );
    state.transactions = await rows(
      'SELECT data FROM payment_transactions WHERE owner_id = $1 ORDER BY seq DESC',
      [me]
    );
    state.hrdNotifications = await rows(
      'SELECT data FROM hrd_notifications WHERE owner_id = $1 ORDER BY seq DESC',
      [me]
    );
  }
  return state;
};

// ---------------------------------------------------------------------------
// Sync: apply the browser's changes after checking each one.
// ---------------------------------------------------------------------------
const validRecord = (r) =>
  r && typeof r === 'object' && !Array.isArray(r) && typeof r.id === 'string' && r.id.length > 0 && r.id.length <= 200;

const applySync = (actor, changes) =>
  withTransaction(async (db) => {
    const jobOwnerCache = new Map();
    const ctx = {
      // undefined = job does not exist; null = job without owner
      jobOwner: async (jobId) => {
        if (!jobId) return undefined;
        if (jobOwnerCache.has(jobId)) return jobOwnerCache.get(jobId);
        const { rows } = await db.query('SELECT owner_id FROM jobs WHERE id = $1', [jobId]);
        const owner = rows.length ? rows[0].owner_id : undefined;
        jobOwnerCache.set(jobId, owner);
        return owner;
      },
      workerOnActorJobs: async (workerId) => {
        const { rows } = await db.query(
          `SELECT 1 FROM candidates
            WHERE worker_id = $1 AND job_id IN (SELECT id FROM jobs WHERE owner_id = $2) LIMIT 1`,
          [workerId, actor.id]
        );
        return rows.length > 0;
      },
      lockJob: async (jobId) => {
        await db.query('SELECT pg_advisory_xact_lock(hashtext($1))', [jobId]);
      },
      getJob: async (jobId) => {
        const { rows } = await db.query('SELECT data FROM jobs WHERE id = $1', [jobId]);
        return rows[0]?.data;
      },
      datesForRecord: (record, job) => {
        const start = record.workStartDate || record.workDate || job.workStartDate || job.workDate;
        const end = record.workEndDate || start;
        const dates = getDatesBetween(start, end);
        const jobStart = job.workStartDate || job.workDate;
        const jobEnd = job.workEndDate || jobStart;
        if (
          !dates.length ||
          start < jobStart ||
          end > jobEnd ||
          (Array.isArray(record.workDates) &&
            JSON.stringify(record.workDates) !== JSON.stringify(dates))
        ) {
          return null;
        }
        return dates;
      },
      acceptedCounts: async (job, excludedCandidateId = '') => {
        const { rows } = await db.query(
          `SELECT data FROM candidates
            WHERE job_id = $1 AND id <> $2
              AND status = ANY($3)`,
          [job.id, excludedCandidateId, ['Diterima', 'Gaji Cair H+2', 'Gagal/Pending']]
        );
        const counts = new Map();
        for (const { data } of rows) {
          const start =
            data.workStartDate || data.workDate || job.workStartDate || job.workDate;
          const end = data.workEndDate || start;
          const dates =
            Array.isArray(data.workDates) && data.workDates.length
              ? data.workDates
              : getDatesBetween(start, end);
          for (const date of dates) counts.set(date, (counts.get(date) || 0) + 1);
        }
        return counts;
      },
      validateWorkerDates: async (jobId, record) => {
        await ctx.lockJob(jobId);
        const job = await ctx.getJob(jobId);
        if (!job) return 'Lowongan tidak ditemukan.';
        const dates = ctx.datesForRecord(record, job);
        if (!dates) return 'Rentang tanggal lamaran tidak valid.';
        const counts = await ctx.acceptedCounts(job);
        return dates.some((date) => (counts.get(date) || 0) >= Number(job.quota || 0))
          ? 'Kuota pekerja pada tanggal pilihan sudah terpenuhi.'
          : null;
      },
      validateAcceptedCapacity: async (record, oldRecord) => {
        await ctx.lockJob(record.jobId);
        const job = await ctx.getJob(record.jobId);
        if (!job) return 'Lowongan tidak ditemukan.';
        const dates = ctx.datesForRecord(record, job);
        if (!dates) return 'Rentang tanggal kandidat tidak valid.';
        const counts = await ctx.acceptedCounts(job, oldRecord?.id || record.id);
        return dates.some((date) => (counts.get(date) || 0) >= Number(job.quota || 0))
          ? 'Kuota pekerja pada tanggal pilihan sudah terpenuhi.'
          : null;
      }
    };

    let applied = 0;
    for (const collection of WRITE_ORDER) {
      const entry = changes?.[collection];
      if (!entry) continue;
      const upserts = Array.isArray(entry.upserts) ? entry.upserts : [];
      const deletes = Array.isArray(entry.deletes) ? entry.deletes : [];
      const label = LABELS[collection];

      for (const record of upserts) {
        if (!validRecord(record)) throw new HttpError(400, `Data ${label} tidak valid.`);
        let oldRec = null;
        if (collection === 'ratings') {
          const { rows } = await db.query('SELECT data FROM worker_ratings WHERE worker_id = $1', [record.id]);
          oldRec = rows[0] ? { id: record.id, ...rows[0].data } : null;
        } else if (collection === 'profile') {
          const { rows } = await db.query('SELECT data FROM account_profiles WHERE account_id = $1', [record.id]);
          oldRec = rows[0] ? { id: record.id, ...rows[0].data } : null;
        } else {
          const { rows } = await db.query(`SELECT data FROM ${COLLECTIONS[collection].table} WHERE id = $1`, [record.id]);
          oldRec = rows[0]?.data ?? null;
        }

        const denied = await checkWrite(collection, actor, oldRec, record, ctx);
        if (denied) throw new HttpError(403, `${denied} (${label} ${record.id})`);

        if (collection === 'ratings') {
          const { id, ...rating } = record;
          await upsertRating(db, id, rating, actor.id);
        } else if (collection === 'profile') {
          const { id, ...data } = record;
          await upsertProfile(db, id, data);
        } else {
          await upsertRecord(db, collection, record, actor.id);
          if (collection === 'jobs') jobOwnerCache.delete(record.id);
        }

        const changesForLog = diffForLog(oldRec, record);
        const name =
          COLLECTIONS[collection]?.name(record) ??
          (collection === 'profile'
            ? record.profile?.companyName || record.profile?.fullName
            : record.id);
        await logActivity(db, {
          actor,
          action: oldRec ? 'update' : 'create',
          entity: collection,
          entityId: record.id,
          summary: summarizeChange({ action: oldRec ? 'update' : 'create', collection, name, actor, changes: changesForLog }),
          changes: changesForLog,
          relatedIds: await relatedIdsFor(collection, record, ctx)
        });
        applied += 1;
      }

      if (!COLLECTIONS[collection]) continue; // ratings/profile cannot be deleted
      for (const id of deletes) {
        if (typeof id !== 'string') continue;
        const table = COLLECTIONS[collection].table;
        const { rows } = await db.query(`SELECT data FROM ${table} WHERE id = $1`, [id]);
        const oldRec = rows[0]?.data;
        if (!oldRec) continue;
        const denied = await checkWrite(collection, actor, oldRec, null, ctx);
        if (denied) throw new HttpError(403, `${denied} (${label} ${id})`);
        const related = await relatedIdsFor(collection, oldRec, ctx);
        await db.query(`DELETE FROM ${table} WHERE id = $1`, [id]);
        await logActivity(db, {
          actor,
          action: 'delete',
          entity: collection,
          entityId: id,
          summary: summarizeChange({ action: 'delete', collection, name: COLLECTIONS[collection].name(oldRec), actor }),
          relatedIds: related
        });
        applied += 1;
      }
    }
    return applied;
  });

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------
export const handleApiRequest = async (request) => {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, '');
  const method = request.method.toUpperCase();

  try {
    const db = getPool();
    const token = readCookie(request, SESSION_COOKIE);
    const actor = await getSessionAccount(db, token);

    if (method === 'GET' && path === '/api/health') {
      const { rows } = await db.query(
        `SELECT (SELECT count(*) FROM accounts)::int AS accounts,
                (SELECT count(*) FROM jobs)::int AS jobs,
                (SELECT count(*) FROM activity_log)::int AS activity`
      );
      return json(200, { ok: true, database: 'connected', counts: rows[0] });
    }

    if (method === 'GET' && path === '/api/session') {
      return json(200, { account: publicAccount(actor) });
    }

    if (method === 'GET' && path === '/api/demo-accounts') {
      const { rows } = await db.query(
        `SELECT a.email, a.role, p.data->'profile'->>'companyName' AS company
           FROM accounts a LEFT JOIN account_profiles p ON p.account_id = a.id
          WHERE a.is_demo ORDER BY a.role DESC, a.email`
      );
      return json(200, { accounts: rows });
    }

    if (method === 'GET' && path === '/api/state') {
      return json(200, { account: publicAccount(actor), state: await loadState(db, actor) });
    }

    if (method === 'POST' && path === '/api/auth/register') {
      const body = await readJson(request);
      const email = normalizeEmail(body.email);
      const role = body.role;
      const password = String(body.password || '');
      if (!isRole(role)) throw new HttpError(400, 'Peran akun tidak valid.');
      if (!isValidEmail(email)) throw new HttpError(400, 'Format email tidak valid. Contoh: nama@email.com');
      if (password.length < 6) throw new HttpError(400, 'Kata sandi minimal 6 karakter agar akun Anda aman.');

      const result = await withTransaction(async (tx) => {
        const exists = await tx.query('SELECT 1 FROM accounts WHERE email = $1 AND role = $2', [email, role]);
        if (exists.rows.length) {
          throw new HttpError(409, `Email ${email} sudah terdaftar sebagai ${ROLE_LABEL[role]}. Silakan masuk.`);
        }
        const id = `${role}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
        await tx.query(
          'INSERT INTO accounts (id, email, role, password_hash, last_login_at) VALUES ($1, $2, $3, $4, now())',
          [id, email, role, await hashPassword(password)]
        );
        const profileData =
          role === 'worker'
            ? { profile: { ...pick(body.profile, createBlankWorkerProfile()), id, experiences: [] } }
            : { profile: pick(body.profile, createBlankHrdProfile()), walletBalance: 0 };
        await upsertProfile(tx, id, profileData);
        const account = { id, email, role, is_demo: false };
        await logActivity(tx, {
          actor: account,
          action: 'register',
          entity: 'accounts',
          entityId: id,
          summary: `Akun baru terdaftar: ${actorLabel(account)}.`
        });
        const session = await createSession(tx, id);
        return { account, profileData, session };
      });
      return json(
        201,
        { account: publicAccount(result.account) },
        { 'set-cookie': sessionCookie(request, result.session.token, result.session.expiresAt) }
      );
    }

    if (method === 'POST' && path === '/api/auth/login') {
      const body = await readJson(request);
      const email = normalizeEmail(body.email);
      const role = body.role;
      const password = String(body.password || '');
      const { rows } = await db.query('SELECT * FROM accounts WHERE email = $1', [email]);
      const account = rows.find((a) => a.role === role);
      const ok = account ? await verifyPassword(password, account.password_hash) : false;
      if (!ok) {
        await logActivity(db, {
          email,
          role: isRole(role) ? role : null,
          action: 'login_failed',
          entity: 'accounts',
          summary: `Percobaan masuk gagal untuk ${email || '(email kosong)'}.`,
          relatedIds: account ? [account.id] : []
        });
        let hint = '';
        const other = rows.find((a) => a.role !== role);
        if (other && (await verifyPassword(password, other.password_hash))) {
          hint = ` Email ini terdaftar sebagai ${ROLE_LABEL[other.role]}, pilih tab peran yang sesuai.`;
        }
        return json(401, { error: WRONG_LOGIN + hint });
      }
      await db.query('UPDATE accounts SET last_login_at = now() WHERE id = $1', [account.id]);
      const session = await createSession(db, account.id);
      await logActivity(db, {
        actor: account,
        action: 'login',
        entity: 'accounts',
        entityId: account.id,
        summary: `${actorLabel(account)} masuk ke aplikasi.`
      });
      return json(
        200,
        { account: publicAccount(account) },
        { 'set-cookie': sessionCookie(request, session.token, session.expiresAt) }
      );
    }

    if (method === 'POST' && path === '/api/auth/logout') {
      if (actor) {
        await destroySession(db, token);
        await logActivity(db, {
          actor,
          action: 'logout',
          entity: 'accounts',
          entityId: actor.id,
          summary: `${actorLabel(actor)} keluar dari aplikasi.`
        });
      }
      return json(200, { ok: true }, { 'set-cookie': sessionCookie(request, null) });
    }

    if (method === 'POST' && path === '/api/sync') {
      if (!actor) throw new HttpError(401, 'Sesi berakhir. Silakan masuk kembali.');
      const body = await readJson(request);
      const applied = await applySync(actor, body.changes || {});
      return json(200, { ok: true, applied });
    }

    if (method === 'POST' && path === '/api/demo/reset') {
      await readJson(request);
      const summary = await withTransaction(async (tx) => {
        const result = await resetDemoData(tx);
        await logActivity(tx, {
          actor,
          action: 'reset_demo',
          entity: 'demo',
          summary: `${actorLabel(actor)} mengembalikan data akun demo ke kondisi awal.`,
          relatedIds: DEMO_ACCOUNTS.map((acc) => acc.id)
        });
        return result;
      });
      return json(200, { ok: true, ...summary });
    }

    if (method === 'GET' && path === '/api/activity') {
      if (!actor) throw new HttpError(401, 'Silakan masuk terlebih dahulu.');
      const limit = Math.min(200, Math.max(1, Number(url.searchParams.get('limit')) || 100));
      const { rows } = await db.query(
        `SELECT id, created_at, actor_email, actor_role, action, entity, entity_id, summary, changes
           FROM activity_log WHERE $1 = ANY(related_ids)
          ORDER BY id DESC LIMIT $2`,
        [actor.id, limit]
      );
      return json(200, { activity: rows });
    }

    return json(404, { error: 'Endpoint tidak ditemukan.' });
  } catch (error) {
    if (error instanceof HttpError) return json(error.status, { error: error.message });
    console.error('[api]', error);
    return json(500, { error: 'Terjadi kesalahan pada server database. Coba lagi sebentar.' });
  }
};
