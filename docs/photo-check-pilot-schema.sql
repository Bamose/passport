-- Photo Check: proposed PostgreSQL 17 specimen-pilot schema
--
-- DESIGN FOR REVIEW ONLY. This is not a migration for the existing
-- photo_check.checks table, has not been deployed, and is not wired to the API.
-- It uses a separate schema so it cannot silently alter prototype records.
-- Reconcile this design and migrate data explicitly after pilot approval.
--
-- The application must authenticate users/devices, enforce roles and policy,
-- secure transport/storage, validate trust and models, and audit privileged
-- changes. Foreign keys and status constraints do not implement those controls.
-- No images, MRZ, document numbers, biometric templates, raw scores, passwords,
-- unrestricted free text, or certificate private keys belong in these tables.
-- The authority must approve data use, access, retention, deletion and recovery.

BEGIN;

CREATE SCHEMA photo_check_pilot;

-- Identity comes from an approved identity provider; this is not a credential
-- store. Provider/subject are opaque identifiers, not personal contact details.
CREATE TABLE photo_check_pilot.users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  identity_provider text NOT NULL CHECK (length(trim(identity_provider)) BETWEEN 1 AND 128),
  subject text NOT NULL CHECK (length(trim(subject)) BETWEEN 1 AND 255),
  status text NOT NULL CHECK (status IN ('active', 'suspended', 'revoked')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (identity_provider, subject)
);

CREATE TABLE photo_check_pilot.user_roles (
  user_id uuid NOT NULL REFERENCES photo_check_pilot.users(id),
  role text NOT NULL CHECK (role IN ('officer', 'supervisor', 'administrator', 'evaluator')),
  granted_at timestamptz NOT NULL DEFAULT now(),
  granted_by uuid NOT NULL REFERENCES photo_check_pilot.users(id),
  revoked_at timestamptz,
  PRIMARY KEY (user_id, role),
  CHECK (revoked_at IS NULL OR revoked_at >= granted_at)
);

CREATE TABLE photo_check_pilot.devices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  status text NOT NULL CHECK (status IN ('pending', 'active', 'suspended', 'revoked')),
  enrolled_at timestamptz NOT NULL DEFAULT now(),
  enrolled_by uuid NOT NULL REFERENCES photo_check_pilot.users(id),
  revoked_at timestamptz,
  CHECK (revoked_at IS NULL OR revoked_at >= enrolled_at)
);

-- Version rows are intended to be immutable once used. Content digests point
-- to externally controlled artifacts; they do not prove approval or authenticity.
CREATE TABLE photo_check_pilot.model_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  model_name text NOT NULL,
  version text NOT NULL,
  purpose text NOT NULL CHECK (purpose IN ('face_match', 'liveness', 'morph', 'quality')),
  artifact_sha256 bytea NOT NULL CHECK (octet_length(artifact_sha256) = 32),
  simulated boolean NOT NULL,
  approved_by uuid REFERENCES photo_check_pilot.users(id),
  approved_at timestamptz,
  UNIQUE (model_name, version),
  CHECK ((approved_by IS NULL) = (approved_at IS NULL))
);

CREATE TABLE photo_check_pilot.trust_store_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  version text NOT NULL UNIQUE,
  manifest_sha256 bytea NOT NULL CHECK (octet_length(manifest_sha256) = 32),
  valid_from timestamptz NOT NULL,
  valid_until timestamptz,
  approved_by uuid REFERENCES photo_check_pilot.users(id),
  approved_at timestamptz,
  CHECK (valid_until IS NULL OR valid_until > valid_from),
  CHECK ((approved_by IS NULL) = (approved_at IS NULL))
);

CREATE TABLE photo_check_pilot.policy_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  version text NOT NULL UNIQUE,
  -- Digest covers the policy and threshold profile stored in an approved,
  -- versioned configuration system. It is not proof that policy was followed.
  config_sha256 bytea NOT NULL CHECK (octet_length(config_sha256) = 32),
  approved_by uuid REFERENCES photo_check_pilot.users(id),
  approved_at timestamptz,
  CHECK ((approved_by IS NULL) = (approved_at IS NULL))
);

-- The frozen test protocol supplies the permitted, synthetic/specimen cases and
-- ground truth. NULL is unknown, not a genuine-document classification.
CREATE TABLE photo_check_pilot.specimens (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  protocol_case_code text NOT NULL UNIQUE,
  category text NOT NULL CHECK (category IN ('genuine', 'attack', 'unknown')),
  attack_category text,
  CHECK (category = 'attack' OR attack_category IS NULL)
);

-- An attempt may fail or be cancelled before a result. Include these records
-- in acquisition/failure denominators when the approved protocol requires it.
CREATE TABLE photo_check_pilot.checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  -- Stable device-generated ID. The service must compare request_sha256 on
  -- retries and reject a reused ID with different canonical content.
  client_id uuid NOT NULL UNIQUE,
  request_sha256 bytea NOT NULL CHECK (octet_length(request_sha256) = 32),
  device_id uuid NOT NULL REFERENCES photo_check_pilot.devices(id),
  operator_id uuid NOT NULL REFERENCES photo_check_pilot.users(id),
  specimen_id uuid REFERENCES photo_check_pilot.specimens(id),
  mode text NOT NULL CHECK (mode IN ('demonstration', 'pilot')),
  simulated boolean NOT NULL,
  started_at timestamptz NOT NULL,
  result_at timestamptz,
  received_at timestamptz NOT NULL DEFAULT now(),
  duration_ms bigint CHECK (duration_ms >= 0),
  attempt_status text NOT NULL CHECK (attempt_status IN ('completed', 'failed', 'cancelled')),
  reference_type text NOT NULL CHECK (reference_type IN ('chip', 'simulated_record', 'none')),
  reference_trust text NOT NULL CHECK (reference_trust IN ('verified', 'unverified', 'failed', 'not_checked')),
  chip_read_status text NOT NULL CHECK (chip_read_status IN ('read', 'unavailable', 'failed', 'not_attempted')),
  chip_signature_status text NOT NULL CHECK (chip_signature_status IN ('verified', 'unverified', 'failed', 'not_checked')),
  chip_clone_status text NOT NULL CHECK (chip_clone_status IN ('passed', 'failed', 'unsupported', 'not_checked')),
  advisory text CHECK (advisory IN ('clear', 'review')),
  policy_version_id uuid NOT NULL REFERENCES photo_check_pilot.policy_versions(id),
  trust_store_version_id uuid REFERENCES photo_check_pilot.trust_store_versions(id),
  CHECK (result_at IS NULL OR result_at >= started_at),
  CHECK (mode <> 'pilot' OR NOT simulated),
  CHECK (reference_type <> 'simulated_record' OR (mode = 'demonstration' AND simulated)),
  CHECK (reference_type = 'chip' OR reference_trust <> 'verified'),
  CHECK (reference_trust <> 'verified' OR
    (chip_read_status = 'read' AND chip_signature_status = 'verified' AND trust_store_version_id IS NOT NULL)),
  CHECK (chip_signature_status <> 'verified' OR (chip_read_status = 'read' AND trust_store_version_id IS NOT NULL)),
  CHECK (advisory IS DISTINCT FROM 'clear' OR
    (reference_trust = 'verified' AND chip_signature_status <> 'failed' AND chip_clone_status <> 'failed')),
  CHECK ((attempt_status = 'completed' AND advisory IS NOT NULL AND result_at IS NOT NULL) OR
    (attempt_status <> 'completed' AND advisory IS NULL))
);
CREATE INDEX checks_started_at_idx ON photo_check_pilot.checks (started_at DESC);
CREATE INDEX checks_device_started_idx ON photo_check_pilot.checks (device_id, started_at DESC);
CREATE INDEX checks_policy_started_idx ON photo_check_pilot.checks (policy_version_id, started_at DESC);
CREATE INDEX checks_specimen_idx ON photo_check_pilot.checks (specimen_id) WHERE specimen_id IS NOT NULL;

-- Check status is not inferred from a missing score. Backend policy evaluation
-- must verify that every policy-mandatory row exists and passed before clear.
-- No scores are retained here; add a separate approved design only if needed.
CREATE TABLE photo_check_pilot.check_results (
  check_id uuid NOT NULL REFERENCES photo_check_pilot.checks(id),
  check_kind text NOT NULL CHECK (check_kind IN
    ('printed_reference', 'reference_live', 'printed_live', 'quality', 'liveness', 'morph')),
  required_by_policy boolean NOT NULL,
  status text NOT NULL CHECK (status IN ('passed', 'failed', 'unavailable', 'not_checked')),
  reason_code text,
  model_version_id uuid REFERENCES photo_check_pilot.model_versions(id),
  elapsed_ms bigint CHECK (elapsed_ms >= 0),
  PRIMARY KEY (check_id, check_kind)
);

-- Only approved category codes are retained. Backend must require an override
-- reason when the human outcome differs from the advisory, and verify that the
-- decision maker is an authorized officer for this check at decision time.
CREATE TABLE photo_check_pilot.officer_decisions (
  check_id uuid PRIMARY KEY REFERENCES photo_check_pilot.checks(id),
  officer_id uuid NOT NULL REFERENCES photo_check_pilot.users(id),
  decided_at timestamptz NOT NULL,
  outcome text NOT NULL CHECK (outcome IN ('admit', 'refer')),
  override_reason_code text
);

-- Hashes alone are not tamper-proof. Application-owned canonicalization,
-- restricted append-only privileges, verification, independent checkpoints,
-- and an approved deletion/device-loss procedure are separately required.
CREATE TABLE photo_check_pilot.audit_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id uuid NOT NULL REFERENCES photo_check_pilot.devices(id),
  sequence_no bigint NOT NULL CHECK (sequence_no > 0),
  actor_id uuid NOT NULL REFERENCES photo_check_pilot.users(id),
  event_type text NOT NULL,
  check_id uuid REFERENCES photo_check_pilot.checks(id),
  occurred_at timestamptz NOT NULL,
  received_at timestamptz NOT NULL DEFAULT now(),
  previous_hash bytea CHECK (previous_hash IS NULL OR octet_length(previous_hash) = 32),
  event_hash bytea NOT NULL CHECK (octet_length(event_hash) = 32),
  UNIQUE (device_id, sequence_no),
  UNIQUE (device_id, sequence_no, event_hash),
  UNIQUE (device_id, event_hash),
  CHECK ((sequence_no = 1 AND previous_hash IS NULL) OR (sequence_no > 1 AND previous_hash IS NOT NULL))
);
CREATE INDEX audit_events_check_idx ON photo_check_pilot.audit_events (check_id) WHERE check_id IS NOT NULL;

-- Store only checkpoint metadata; the independent service must actually keep
-- and verify its own copy. A row here is not an independent checkpoint.
CREATE TABLE photo_check_pilot.audit_checkpoints (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id uuid NOT NULL REFERENCES photo_check_pilot.devices(id),
  sequence_no bigint NOT NULL,
  event_hash bytea NOT NULL CHECK (octet_length(event_hash) = 32),
  external_receipt_ref text NOT NULL,
  checkpointed_at timestamptz NOT NULL,
  UNIQUE (device_id, sequence_no),
  FOREIGN KEY (device_id, sequence_no, event_hash)
    REFERENCES photo_check_pilot.audit_events(device_id, sequence_no, event_hash)
);

COMMIT;
