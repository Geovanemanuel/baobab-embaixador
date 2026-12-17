-- Base de dados Baobab Embaixador
DROP TABLE IF EXISTS tasks_done, points_ledger, guests, shares, users CASCADE;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  phone VARCHAR(20) UNIQUE NOT NULL,
  name VARCHAR(120) NOT NULL,
  ref_code VARCHAR(40) UNIQUE NOT NULL,
  invited_by VARCHAR(40),
  lang VARCHAR(5) DEFAULT 'pt',
  login_count INTEGER DEFAULT 0,
  app_warning_dismissed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_users_phone ON users(phone);
CREATE INDEX idx_users_ref ON users(ref_code);

CREATE TABLE guests (
  id SERIAL PRIMARY KEY,
  inviter_phone VARCHAR(20) NOT NULL,
  guest_phone VARCHAR(20) UNIQUE NOT NULL,
  guest_name VARCHAR(120) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending',   -- pending | validated
  ready_at TIMESTAMPTZ NOT NULL,
  validated_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_guests_inviter ON guests(inviter_phone);

CREATE TABLE points_ledger (
  id SERIAL PRIMARY KEY,
  user_phone VARCHAR(20) NOT NULL,
  amount INTEGER NOT NULL,
  label VARCHAR(120),
  status VARCHAR(20) DEFAULT 'pending',   -- pending | validated
  ready_at TIMESTAMPTZ NOT NULL,
  validated_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_points_user ON points_ledger(user_phone);
CREATE INDEX idx_points_status ON points_ledger(status);

CREATE TABLE tasks_done (
  id SERIAL PRIMARY KEY,
  user_phone VARCHAR(20) NOT NULL,
  task_id VARCHAR(20) NOT NULL,
  points INTEGER DEFAULT 10,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_phone, task_id)
);

CREATE TABLE shares (
  id SERIAL PRIMARY KEY,
  user_phone VARCHAR(20) UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
