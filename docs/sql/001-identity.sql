CREATE SCHEMA IF NOT EXISTS photo_check;

CREATE TABLE IF NOT EXISTS photo_check.users (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  identity_provider text NOT NULL
    CHECK (length(trim(identity_provider)) BETWEEN 1 AND 128),
  subject text NOT NULL CHECK (length(trim(subject)) BETWEEN 1 AND 255),
  status text NOT NULL CHECK (status IN ('active', 'suspended', 'revoked')),
  meta jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(meta) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (identity_provider, subject)
);

CREATE TABLE IF NOT EXISTS photo_check.user_roles (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid NOT NULL REFERENCES photo_check.users(id),
  role text NOT NULL
    CHECK (role IN ('officer', 'supervisor', 'administrator', 'evaluator')),
  granted_at timestamptz NOT NULL DEFAULT now(),
  granted_by uuid NOT NULL REFERENCES photo_check.users(id),
  revoked_at timestamptz,
  meta jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(meta) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role),
  CHECK (revoked_at IS NULL OR revoked_at >= granted_at)
);

CREATE TABLE IF NOT EXISTS photo_check.devices (
  id uuid NOT NULL PRIMARY KEY,
  status text NOT NULL
    CHECK (status IN ('pending', 'active', 'suspended', 'revoked')),
  enrolled_at timestamptz NOT NULL DEFAULT now(),
  enrolled_by uuid NOT NULL REFERENCES photo_check.users(id),
  revoked_at timestamptz,
  meta jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(meta) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (revoked_at IS NULL OR revoked_at >= enrolled_at)
);
