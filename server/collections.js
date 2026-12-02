import { getDatesBetween } from '../src/jobScheduling.js';

// Tables, read scoping and write rules for every kind of record the app stores.
// Every write from the browser passes through `checkWrite` before it reaches the
// database, so the UI is no longer the only thing enforcing who may change what.

export const COLLECTIONS = {
  jobs: {
    table: 'jobs',
    label: 'lowongan',
    columns: (r) => ({
      owner_id: r.ownerId ?? null,
      title: r.title ?? null,
      status: r.status ?? null
    }),
    name: (r) => r.title
  },
  applications: {
    table: 'applications',
    label: 'lamaran',
    columns: (r) => ({
      worker_id: r.workerId ?? null,
      job_id: r.jobId ?? null,
      status: r.status ?? null
    }),
    name: (r) => r.jobTitle
  },
  candidates: {
    table: 'candidates',
    label: 'data pelamar',
    columns: (r) => ({
      worker_id: r.workerId ?? null,
      job_id: r.jobId ?? null,
      name: r.name ?? null,
      status: r.status ?? null
    }),
    name: (r) => (r.roleTarget ? `${r.name} (${r.roleTarget})` : r.name)
  },
  transactions: {
    table: 'payment_transactions',
    label: 'transaksi',
    columns: (r) => ({
      owner_id: r.ownerId ?? null,
      type: r.type ?? null,
      amount: Number.isFinite(Number(r.amount)) ? Number(r.amount) : null,
      status: r.status ?? null
    }),
    name: (r) => r.title
  },
  workerNotifications: {
    table: 'worker_notifications',
    label: 'notifikasi pekerja',
    columns: (r) => ({ worker_id: r.workerId ?? null }),
    name: (r) => r.title
  },
  hrdNotifications: {
    table: 'hrd_notifications',
    label: 'notifikasi instansi',
    columns: (r) => ({ owner_id: r.ownerId ?? null }),
    name: (r) => (r.applicantName ? `Pelamar baru: ${r.applicantName}` : r.jobTitle)
  }
};

// Order in which a sync batch is applied (jobs first so later checks see them).
export const WRITE_ORDER = [
  'jobs',
  'candidates',
  'applications',
  'transactions',
  'workerNotifications',
  'hrdNotifications',
  'ratings',
  'profile'
];

export const LABELS = {
  ...Object.fromEntries(Object.entries(COLLECTIONS).map(([k, v]) => [k, v.label])),
  ratings: 'rating pekerja',
  profile: 'profil akun'
};

const json = (v) => JSON.stringify(v === undefined ? null : v);

// Top-level fields whose value differs between two versions of a record.
export const changedKeys = (before, after) => {
  const keys = new Set([...Object.keys(before || {}), ...Object.keys(after || {})]);
  return [...keys].filter((k) => json(before?.[k]) !== json(after?.[k]));
};

const onlyChanged = (before, after, allowed) =>
  changedKeys(before, after).every((k) => allowed.includes(k));

const DENIED = 'Anda tidak memiliki izin untuk mengubah data ini.';

// Fields a worker may change on their own candidate row (profile/bank/experience sync).
const WORKER_CANDIDATE_FIELDS = [
  'name',
  'phone',
  'city',
  'locationData',
  'bankAccount',
  'experiences',
  'exp',
  'notes'
];

/**
 * Returns null when `actor` may write newRec (null = delete) over oldRec (null = create),
 * otherwise an error message. ctx helpers read the database in the active transaction.
 */
export const checkWrite = async (collection, actor, oldRec, newRec, ctx) => {
  if (!actor) return 'Silakan masuk terlebih dahulu.';
  const isHrd = actor.role === 'hrd';
  const isWorker = actor.role === 'worker';
  const me = actor.id;

  switch (collection) {
    case 'jobs': {
      if (isHrd) {
        if (oldRec && oldRec.ownerId !== me) return DENIED;
        if (newRec && newRec.ownerId !== me) return DENIED;
        if (newRec) {
          const startDate = newRec.workStartDate || newRec.workDate;
          const endDate = newRec.workEndDate || startDate;
          if (!getDatesBetween(startDate, endDate).length || Number(newRec.quota) < 1) {
            return 'Rentang tanggal atau kuota lowongan tidak valid.';
          }
        }
        return null;
      }
      // Workers only move the applicant counter by one (apply / cancel).
      if (isWorker && oldRec && newRec) {
        const delta = Math.abs(
          Number(newRec.applicantsCount || 0) - Number(oldRec.applicantsCount || 0)
        );
        return onlyChanged(oldRec, newRec, ['applicantsCount']) && delta <= 1
          ? null
          : DENIED;
      }
      return DENIED;
    }

    case 'applications': {
      if (isWorker) {
        if (!oldRec && newRec) {
          if (newRec.workerId !== me || newRec.status !== 'Pending') return DENIED;
          const owner = await ctx.jobOwner(newRec.jobId);
          if (owner === undefined) return 'Lowongan tidak ditemukan.';
          return ctx.validateWorkerDates(newRec.jobId, newRec);
        }
        if (oldRec && newRec) {
          if (oldRec.workerId !== me || newRec.workerId !== me) return DENIED;
          // Only cancelling a pending application.
          return onlyChanged(oldRec, newRec, ['status']) &&
            oldRec.status === 'Pending' &&
            newRec.status === 'Dibatalkan'
            ? null
            : DENIED;
        }
        return DENIED;
      }
      if (isHrd && oldRec && newRec) {
        if (oldRec.workerId !== newRec.workerId || oldRec.jobId !== newRec.jobId) {
          return DENIED;
        }
        return (await ctx.jobOwner(oldRec.jobId)) === me ? null : DENIED;
      }
      return DENIED;
    }

    case 'candidates': {
      if (isHrd) {
        for (const rec of [oldRec, newRec]) {
          if (rec && (await ctx.jobOwner(rec.jobId)) !== me) return DENIED;
        }
        const acceptedStatuses = ['Diterima', 'Gaji Cair H+2', 'Gagal/Pending'];
        const acceptedTransition =
          newRec &&
          acceptedStatuses.includes(newRec.status) &&
          (!oldRec ||
            !acceptedStatuses.includes(oldRec.status) ||
            changedKeys(oldRec, newRec).some((key) =>
              ['jobId', 'workDates', 'workStartDate', 'workEndDate'].includes(key)
            ));
        if (acceptedTransition) {
          return ctx.validateAcceptedCapacity(newRec, oldRec);
        }
        return null;
      }
      if (isWorker) {
        if (!oldRec && newRec) {
          if (newRec.workerId !== me || newRec.status !== 'Pending') return DENIED;
          const owner = await ctx.jobOwner(newRec.jobId);
          if (owner === undefined) return 'Lowongan tidak ditemukan.';
          return ctx.validateWorkerDates(newRec.jobId, newRec);
        }
        if (oldRec && !newRec) {
          // Cancelling: a worker may remove their own pending candidate row.
          return oldRec.workerId === me && oldRec.status === 'Pending' ? null : DENIED;
        }
        if (oldRec.workerId !== me || newRec.workerId !== me) return DENIED;
        return onlyChanged(oldRec, newRec, WORKER_CANDIDATE_FIELDS) ? null : DENIED;
      }
      return DENIED;
    }

    case 'transactions': {
      if (!isHrd) return DENIED;
      if (oldRec && oldRec.ownerId !== me) return DENIED;
      if (newRec && newRec.ownerId !== me) return DENIED;
      return null;
    }

    case 'workerNotifications': {
      // HRD sends notifications about its own jobs; the worker reads/removes them.
      if (isHrd && !oldRec && newRec) {
        return (await ctx.jobOwner(newRec.jobId)) === me ? null : DENIED;
      }
      if (isWorker && oldRec) {
        if (oldRec.workerId !== me) return DENIED;
        return !newRec || newRec.workerId === me ? null : DENIED;
      }
      return DENIED;
    }

    case 'hrdNotifications': {
      // A worker notifies the owner of the job they applied to; HRD manages its own.
      if (isWorker && !oldRec && newRec) {
        const owner = await ctx.jobOwner(newRec.jobId);
        return owner && newRec.ownerId === owner ? null : DENIED;
      }
      if (isHrd && oldRec) {
        if (oldRec.ownerId !== me) return DENIED;
        return !newRec || newRec.ownerId === me ? null : DENIED;
      }
      return DENIED;
    }

    case 'ratings': {
      // HRD may rate workers who applied to one of its jobs.
      if (!isHrd || !newRec) return DENIED;
      return (await ctx.workerOnActorJobs(newRec.id)) ? null : DENIED;
    }

    case 'profile': {
      if (!newRec || newRec.id !== me) return DENIED;
      return null;
    }

    default:
      return 'Jenis data tidak dikenal.';
  }
};

// Account ids an activity concerns (shown in each account's "Riwayat Aktivitas").
export const relatedIdsFor = async (collection, rec, ctx) => {
  if (!rec) return [];
  switch (collection) {
    case 'jobs':
      return [rec.ownerId];
    case 'applications':
    case 'candidates':
      return [rec.workerId, await ctx.jobOwner(rec.jobId)];
    case 'transactions':
    case 'hrdNotifications':
      return [rec.ownerId];
    case 'workerNotifications':
      return [rec.workerId];
    case 'ratings':
    case 'profile':
      return [rec.id];
    default:
      return [];
  }
};

// Strips fields other workers must not see from a candidate row.
export const publicCandidateView = (c) => ({
  id: c.id,
  jobId: c.jobId,
  roleTarget: c.roleTarget,
  status: c.status,
  workerId: c.workerId,
  ...( ['Diterima', 'Gaji Cair H+2', 'Gagal/Pending'].includes(c.status)
    ? {
        workStartDate: c.workStartDate,
        workEndDate: c.workEndDate,
        workDates: c.workDates
      }
    : {})
});

export const PUBLIC_COMPANY_FIELDS = ['companyName', 'industry', 'location', 'description'];
