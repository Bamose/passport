CREATE TABLE IF NOT EXISTS photo_check.checks (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  client_id uuid NOT NULL UNIQUE,
  request_sha256 text NOT NULL CHECK (request_sha256 ~ '^[0-9a-f]{64}$'),
  device_id uuid NOT NULL REFERENCES photo_check.devices(id),
  operator_id uuid NOT NULL REFERENCES photo_check.users(id),
  specimen_id uuid REFERENCES photo_check.specimens(id),
  mode text NOT NULL CHECK (mode IN ('demonstration', 'pilot')),
  simulated boolean NOT NULL,
  started_at timestamptz NOT NULL,
  result_at timestamptz,
  received_at timestamptz NOT NULL DEFAULT now(),
  duration_ms bigint CHECK (duration_ms >= 0),
  attempt_status text NOT NULL
    CHECK (attempt_status IN ('completed', 'failed', 'cancelled')),
  reference_type text NOT NULL
    CHECK (reference_type IN ('chip', 'simulated_record', 'none')),
  reference_trust text NOT NULL
    CHECK (reference_trust IN ('verified', 'unverified', 'failed', 'not_checked')),
  chip_read_status text NOT NULL
    CHECK (chip_read_status IN ('read', 'unavailable', 'failed', 'not_attempted')),
  chip_signature_status text NOT NULL
    CHECK (chip_signature_status IN ('verified', 'unverified', 'failed', 'not_checked')),
  chip_clone_status text NOT NULL
    CHECK (chip_clone_status IN ('passed', 'failed', 'unsupported', 'not_checked')),
  advisory text CHECK (advisory IN ('clear', 'review')),
  morph_mode text NOT NULL CHECK (morph_mode IN ('off', 'silent', 'advisory')),
  policy_version_id uuid NOT NULL REFERENCES photo_check.policy_versions(id),
  trust_store_version_id uuid REFERENCES photo_check.trust_store_versions(id),
  meta jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(meta) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (result_at IS NULL OR result_at >= started_at),
  CHECK (mode <> 'pilot' OR NOT simulated),
  CHECK (reference_type <> 'simulated_record' OR (mode = 'demonstration' AND simulated)),
  CHECK (reference_type = 'chip' OR reference_trust <> 'verified'),
  CHECK (reference_trust <> 'verified' OR
    (chip_read_status = 'read' AND chip_signature_status = 'verified'
      AND trust_store_version_id IS NOT NULL)),
  CHECK (chip_signature_status <> 'verified' OR
    (chip_read_status = 'read' AND trust_store_version_id IS NOT NULL)),
  CHECK (advisory IS DISTINCT FROM 'clear' OR
    (reference_trust = 'verified' AND chip_signature_status <> 'failed'
      AND chip_clone_status <> 'failed')),
  CHECK ((attempt_status = 'completed' AND advisory IS NOT NULL AND result_at IS NOT NULL) OR
    (attempt_status <> 'completed' AND advisory IS NULL))
);
CREATE INDEX IF NOT EXISTS checks_started_at_idx
  ON photo_check.checks (started_at DESC);
CREATE INDEX IF NOT EXISTS checks_device_started_idx
  ON photo_check.checks (device_id, started_at DESC);
CREATE INDEX IF NOT EXISTS checks_policy_started_idx
  ON photo_check.checks (policy_version_id, started_at DESC);
CREATE INDEX IF NOT EXISTS checks_specimen_idx
  ON photo_check.checks (specimen_id) WHERE specimen_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS photo_check.check_results (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  check_id uuid NOT NULL REFERENCES photo_check.checks(id),
  check_kind text NOT NULL CHECK (check_kind IN
    ('printed_reference', 'reference_live', 'printed_live', 'quality', 'liveness', 'morph')),
  required_by_policy boolean NOT NULL,
  status text NOT NULL
    CHECK (status IN ('passed', 'failed', 'unavailable', 'not_checked')),
  reason_code text,
  model_version_id uuid REFERENCES photo_check.model_versions(id),
  elapsed_ms bigint CHECK (elapsed_ms >= 0),
  meta jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(meta) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (check_id, check_kind)
);

CREATE TABLE IF NOT EXISTS photo_check.officer_decisions (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  check_id uuid NOT NULL UNIQUE REFERENCES photo_check.checks(id),
  officer_id uuid NOT NULL REFERENCES photo_check.users(id),
  decided_at timestamptz NOT NULL,
  outcome text NOT NULL CHECK (outcome IN ('admit', 'refer')),
  override_reason_code text,
  meta jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(meta) = 'object'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
