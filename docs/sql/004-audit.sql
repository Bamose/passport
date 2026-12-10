CREATE TABLE IF NOT EXISTS photo_check.audit_events (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id uuid NOT NULL REFERENCES photo_check.devices(id),
  sequence_no bigint NOT NULL CHECK (sequence_no > 0),
  actor_id uuid NOT NULL REFERENCES photo_check.users(id),
  event_type text NOT NULL,
  check_id uuid REFERENCES photo_check.checks(id),
  occurred_at timestamptz NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now(),
  previous_hash text CHECK (previous_hash IS NULL OR previous_hash ~ '^[0-9a-f]{64}$'),
  event_hash text NOT NULL CHECK (event_hash ~ '^[0-9a-f]{64}$'),
  meta jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(meta) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (device_id, sequence_no),
  UNIQUE (device_id, sequence_no, event_hash),
  UNIQUE (device_id, event_hash),
  CHECK ((sequence_no = 1 AND previous_hash IS NULL) OR
    (sequence_no > 1 AND previous_hash IS NOT NULL))
);
CREATE INDEX IF NOT EXISTS audit_events_check_idx
  ON photo_check.audit_events (check_id) WHERE check_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS photo_check.audit_checkpoints (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  device_id uuid NOT NULL REFERENCES photo_check.devices(id),
  sequence_no bigint NOT NULL,
  event_hash text NOT NULL CHECK (event_hash ~ '^[0-9a-f]{64}$'),
  external_receipt_ref text NOT NULL,
  checkpointed_at timestamptz NOT NULL,
  meta jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(meta) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (device_id, sequence_no),
  FOREIGN KEY (device_id, sequence_no, event_hash)
    REFERENCES photo_check.audit_events(device_id, sequence_no, event_hash)
);
