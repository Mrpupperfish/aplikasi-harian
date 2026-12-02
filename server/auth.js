// Password hashing and login sessions.
// - Passwords: scrypt with a random salt per account ("scrypt$salt$hash").
// - Sessions: a random token in an httpOnly cookie; only its SHA-256 is stored.
import { randomBytes, scrypt as scryptCb, timingSafeEqual, createHash } from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(scryptCb);
const KEY_LENGTH = 64;
export const SESSION_COOKIE = 'harian_session';
const SESSION_DAYS = 7;

export const hashPassword = async (password) => {
  const salt = randomBytes(16).toString('hex');
  const derived = await scrypt(String(password), salt, KEY_LENGTH);
  return `scrypt$${salt}$${derived.toString('hex')}`;
};

export const verifyPassword = async (password, stored) => {
  const [scheme, salt, hashHex] = String(stored || '').split('$');
  if (scheme !== 'scrypt' || !salt || !hashHex) return false;
  const expected = Buffer.from(hashHex, 'hex');
  const derived = await scrypt(String(password), salt, expected.length);
  return expected.length === derived.length && timingSafeEqual(expected, derived);
};

const hashToken = (token) => createHash('sha256').update(token).digest('hex');

export const createSession = async (db, accountId) => {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await db.query(
    'INSERT INTO sessions (token_hash, account_id, expires_at) VALUES ($1, $2, $3)',
    [hashToken(token), accountId, expiresAt]
  );
  return { token, expiresAt };
};

export const getSessionAccount = async (db, token) => {
  if (!token) return null;
  const { rows } = await db.query(
    `SELECT a.id, a.email, a.role, a.is_demo
       FROM sessions s JOIN accounts a ON a.id = s.account_id
      WHERE s.token_hash = $1 AND s.expires_at > now()`,
    [hashToken(token)]
  );
  return rows[0] || null;
};

export const destroySession = async (db, token) => {
  if (!token) return;
  await db.query('DELETE FROM sessions WHERE token_hash = $1', [hashToken(token)]);
};

export const readCookie = (request, name) => {
  const header = request.headers.get('cookie') || '';
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return null;
};

export const sessionCookie = (request, token, expiresAt) => {
  const secure = new URL(request.url).protocol === 'https:' ? '; Secure' : '';
  if (!token) {
    return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`;
  }
  return `${SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Expires=${expiresAt.toUTCString()}${secure}`;
};
