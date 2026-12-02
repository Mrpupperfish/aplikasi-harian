-- HARIAN: skema awal database (Neon Postgres)
-- Dijalankan oleh `npm run db:migrate` lewat koneksi direct (DATABASE_URL_UNPOOLED).

-- Akun terdaftar. Satu email boleh punya akun Pekerja dan akun Instansi.
CREATE TABLE IF NOT EXISTS accounts (
  id             text PRIMARY KEY,
  email          text NOT NULL,
  role           text NOT NULL CHECK (role IN ('worker', 'hrd')),
  password_hash  text NOT NULL,          -- scrypt$<salt>$<hash>
  is_demo        boolean NOT NULL DEFAULT false,
  created_at     timestamptz NOT NULL DEFAULT now(),
  last_login_at  timestamptz,
  UNIQUE (email, role)
);

-- Sesi login. Yang disimpan hanya hash SHA-256 dari token cookie.
CREATE TABLE IF NOT EXISTS sessions (
  token_hash   text PRIMARY KEY,
  account_id   text NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  created_at   timestamptz NOT NULL DEFAULT now(),
  expires_at   timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_account_idx ON sessions (account_id);

-- Profil per akun (Pekerja: biodata, pengalaman, rekening; Instansi: profil + saldo).
CREATE TABLE IF NOT EXISTS account_profiles (
  account_id  text PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
  data        jsonb NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- Data aplikasi. Kolom kunci dipisah agar mudah difilter; detail lengkap di `data`.
CREATE TABLE IF NOT EXISTS jobs (
  id          text PRIMARY KEY,
  seq         bigserial,                  -- urutan tampil (terbaru = terbesar)
  owner_id    text,                       -- akun Instansi pemilik lowongan
  title       text,
  status      text,
  data        jsonb NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  text
);
CREATE INDEX IF NOT EXISTS jobs_owner_idx ON jobs (owner_id);

CREATE TABLE IF NOT EXISTS applications (
  id          text PRIMARY KEY,
  seq         bigserial,                  -- urutan tampil (terbaru = terbesar)
  worker_id   text,                       -- akun Pekerja pelamar
  job_id      text,
  status      text,
  data        jsonb NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  text
);
CREATE INDEX IF NOT EXISTS applications_worker_idx ON applications (worker_id);
CREATE INDEX IF NOT EXISTS applications_job_idx ON applications (job_id);

-- Data pelamar seperti yang dilihat HRD (skor MFEP, berkas, status, pencairan).
CREATE TABLE IF NOT EXISTS candidates (
  id          text PRIMARY KEY,
  seq         bigserial,                  -- urutan tampil (terbaru = terbesar)
  worker_id   text,
  job_id      text,
  name        text,
  status      text,
  data        jsonb NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  text
);
CREATE INDEX IF NOT EXISTS candidates_worker_idx ON candidates (worker_id);
CREATE INDEX IF NOT EXISTS candidates_job_idx ON candidates (job_id);

CREATE TABLE IF NOT EXISTS payment_transactions (
  id          text PRIMARY KEY,
  seq         bigserial,                  -- urutan tampil (terbaru = terbesar)
  owner_id    text,                       -- akun Instansi
  type        text,
  amount      numeric,
  status      text,
  data        jsonb NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  text
);
CREATE INDEX IF NOT EXISTS payment_transactions_owner_idx ON payment_transactions (owner_id);

CREATE TABLE IF NOT EXISTS worker_notifications (
  id          text PRIMARY KEY,
  seq         bigserial,                  -- urutan tampil (terbaru = terbesar)
  worker_id   text,
  data        jsonb NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  text
);
CREATE INDEX IF NOT EXISTS worker_notifications_worker_idx ON worker_notifications (worker_id);

CREATE TABLE IF NOT EXISTS hrd_notifications (
  id          text PRIMARY KEY,
  seq         bigserial,                  -- urutan tampil (terbaru = terbesar)
  owner_id    text,
  data        jsonb NOT NULL,
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  text
);
CREATE INDEX IF NOT EXISTS hrd_notifications_owner_idx ON hrd_notifications (owner_id);

-- Rating integritas pekerja (rata-rata 4 kriteria + jumlah ulasan).
CREATE TABLE IF NOT EXISTS worker_ratings (
  worker_id   text PRIMARY KEY,
  data        jsonb NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  text
);

-- Log aktivitas: setiap pendaftaran, login, dan perubahan data tercatat di sini.
CREATE TABLE IF NOT EXISTS activity_log (
  id           bigserial PRIMARY KEY,
  created_at   timestamptz NOT NULL DEFAULT now(),
  actor_id     text,
  actor_email  text,
  actor_role   text,
  action       text NOT NULL,             -- register, login, login_failed, logout, create, update, delete, reset_demo
  entity       text,                      -- tabel yang berubah
  entity_id    text,
  summary      text NOT NULL,
  changes      jsonb,                     -- { field: { from, to } }
  related_ids  text[] NOT NULL DEFAULT '{}'  -- akun yang terkait (untuk halaman Riwayat Aktivitas)
);
CREATE INDEX IF NOT EXISTS activity_log_created_idx ON activity_log (created_at DESC);
CREATE INDEX IF NOT EXISTS activity_log_related_idx ON activity_log USING gin (related_ids);
