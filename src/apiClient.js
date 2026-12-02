// Browser client for the HARIAN API (server/handler.js). The session lives in an
// httpOnly cookie, so nothing secret is stored in the browser.

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const request = async (path, { method = 'GET', body } = {}) => {
  let response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      credentials: 'same-origin',
      headers: body !== undefined ? { 'content-type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined
    });
  } catch {
    throw new ApiError(0, 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.');
  }
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }
  if (!response.ok) {
    throw new ApiError(
      response.status,
      data?.error || `Server mengembalikan kesalahan (${response.status}).`
    );
  }
  return data;
};

export const api = {
  getState: () => request('/state'),
  getDemoAccounts: () => request('/demo-accounts'),
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  logout: () => request('/auth/logout', { method: 'POST', body: {} }),
  sync: (changes) => request('/sync', { method: 'POST', body: { changes } }),
  resetDemo: () => request('/demo/reset', { method: 'POST', body: {} }),
  getActivity: (limit = 100) => request(`/activity?limit=${limit}`)
};

// Collections synced with the database, and how they map to App state.
export const SYNCED_COLLECTIONS = [
  'jobs',
  'applications',
  'candidates',
  'transactions',
  'workerNotifications',
  'hrdNotifications'
];

// Uploaded files above this size are kept only for the current browser session
// (Vercel functions accept at most ~4.5 MB per request).
const MAX_SYNCED_FILE_CHARS = 700000;

export const compactRecordForSync = (record) => {
  if (!Array.isArray(record?.documents)) return record;
  return {
    ...record,
    documents: record.documents.map((d) =>
      d?.dataUrl && d.dataUrl.length > MAX_SYNCED_FILE_CHARS
        ? { ...d, dataUrl: null, storedLocallyOnly: true }
        : d
    )
  };
};

// Builds { upserts, deletes } between the last synced snapshot (Map id -> json)
// and the current list.
export const diffCollection = (snapshot, list) => {
  const upserts = [];
  const seen = new Set();
  for (const record of list) {
    if (!record || typeof record.id !== 'string') continue;
    seen.add(record.id);
    const compact = compactRecordForSync(record);
    const text = JSON.stringify(compact);
    if (snapshot.get(record.id) !== text) upserts.push(compact);
  }
  const deletes = [...snapshot.keys()].filter((id) => !seen.has(id));
  return { upserts, deletes };
};

export const snapshotOf = (list) =>
  new Map(
    list
      .filter((r) => r && typeof r.id === 'string')
      .map((r) => [r.id, JSON.stringify(compactRecordForSync(r))])
  );
