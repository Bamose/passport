import { pgTable, pgSchema, foreignKey, unique, check, uuid, text, timestamp, jsonb, boolean, index, bigint, integer, doublePrecision } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

export const photoCheck = pgSchema("photo_check");


export const trustStoreVersionsInPhotoCheck = photoCheck.table("trust_store_versions", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	version: text().notNull(),
	manifestSha256: text("manifest_sha256").notNull(),
	validFrom: timestamp("valid_from", { withTimezone: true, mode: 'string' }).notNull(),
	validUntil: timestamp("valid_until", { withTimezone: true, mode: 'string' }),
	approvedBy: uuid("approved_by"),
	approvedAt: timestamp("approved_at", { withTimezone: true, mode: 'string' }),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.approvedBy],
			foreignColumns: [usersInPhotoCheck.id],
			name: "trust_store_versions_approved_by_fkey"
		}),
	unique("trust_store_versions_version_key").on(table.version),
	check("trust_store_versions_manifest_sha256_check", sql`manifest_sha256 ~ '^[0-9a-f]{64}$'::text`),
	check("trust_store_versions_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
	check("trust_store_versions_check", sql`(valid_until IS NULL) OR (valid_until > valid_from)`),
	check("trust_store_versions_check1", sql`(approved_by IS NULL) = (approved_at IS NULL)`),
]);

export const usersInPhotoCheck = photoCheck.table("users", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	identityProvider: text("identity_provider").notNull(),
	subject: text().notNull(),
	status: text().notNull(),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("users_identity_provider_subject_key").on(table.identityProvider, table.subject),
	check("users_identity_provider_check", sql`(length(TRIM(BOTH FROM identity_provider)) >= 1) AND (length(TRIM(BOTH FROM identity_provider)) <= 128)`),
	check("users_subject_check", sql`(length(TRIM(BOTH FROM subject)) >= 1) AND (length(TRIM(BOTH FROM subject)) <= 255)`),
	check("users_status_check", sql`status = ANY (ARRAY['active'::text, 'suspended'::text, 'revoked'::text])`),
	check("users_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
]);

export const userRolesInPhotoCheck = photoCheck.table("user_roles", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	userId: uuid("user_id").notNull(),
	role: text().notNull(),
	grantedAt: timestamp("granted_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	grantedBy: uuid("granted_by").notNull(),
	revokedAt: timestamp("revoked_at", { withTimezone: true, mode: 'string' }),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [usersInPhotoCheck.id],
			name: "user_roles_user_id_fkey"
		}),
	foreignKey({
			columns: [table.grantedBy],
			foreignColumns: [usersInPhotoCheck.id],
			name: "user_roles_granted_by_fkey"
		}),
	unique("user_roles_user_id_role_key").on(table.role, table.userId),
	check("user_roles_role_check", sql`role = ANY (ARRAY['officer'::text, 'supervisor'::text, 'administrator'::text, 'evaluator'::text])`),
	check("user_roles_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
	check("user_roles_check", sql`(revoked_at IS NULL) OR (revoked_at >= granted_at)`),
]);

export const devicesInPhotoCheck = photoCheck.table("devices", {
	id: uuid().primaryKey().notNull(),
	status: text().notNull(),
	enrolledAt: timestamp("enrolled_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	enrolledBy: uuid("enrolled_by").notNull(),
	revokedAt: timestamp("revoked_at", { withTimezone: true, mode: 'string' }),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.enrolledBy],
			foreignColumns: [usersInPhotoCheck.id],
			name: "devices_enrolled_by_fkey"
		}),
	check("devices_status_check", sql`status = ANY (ARRAY['pending'::text, 'active'::text, 'suspended'::text, 'revoked'::text])`),
	check("devices_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
	check("devices_check", sql`(revoked_at IS NULL) OR (revoked_at >= enrolled_at)`),
]);

export const modelVersionsInPhotoCheck = photoCheck.table("model_versions", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	modelName: text("model_name").notNull(),
	version: text().notNull(),
	purpose: text().notNull(),
	artifactSha256: text("artifact_sha256").notNull(),
	simulated: boolean().notNull(),
	approvedBy: uuid("approved_by"),
	approvedAt: timestamp("approved_at", { withTimezone: true, mode: 'string' }),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.approvedBy],
			foreignColumns: [usersInPhotoCheck.id],
			name: "model_versions_approved_by_fkey"
		}),
	unique("model_versions_model_name_version_key").on(table.modelName, table.version),
	unique("model_versions_version_purpose_key").on(table.purpose, table.version),
	check("model_versions_purpose_check", sql`purpose = ANY (ARRAY['face_match'::text, 'liveness'::text, 'morph'::text, 'quality'::text])`),
	check("model_versions_artifact_sha256_check", sql`artifact_sha256 ~ '^[0-9a-f]{64}$'::text`),
	check("model_versions_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
	check("model_versions_check", sql`(approved_by IS NULL) = (approved_at IS NULL)`),
]);

export const policyVersionsInPhotoCheck = photoCheck.table("policy_versions", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	version: text().notNull(),
	configSha256: text("config_sha256").notNull(),
	approvedBy: uuid("approved_by"),
	approvedAt: timestamp("approved_at", { withTimezone: true, mode: 'string' }),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.approvedBy],
			foreignColumns: [usersInPhotoCheck.id],
			name: "policy_versions_approved_by_fkey"
		}),
	unique("policy_versions_version_key").on(table.version),
	check("policy_versions_config_sha256_check", sql`config_sha256 ~ '^[0-9a-f]{64}$'::text`),
	check("policy_versions_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
	check("policy_versions_check", sql`(approved_by IS NULL) = (approved_at IS NULL)`),
]);

export const checksInPhotoCheck = photoCheck.table("checks", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	clientId: uuid("client_id").notNull(),
	requestSha256: text("request_sha256").notNull(),
	deviceId: uuid("device_id").notNull(),
	operatorId: uuid("operator_id").notNull(),
	specimenId: uuid("specimen_id"),
	mode: text().notNull(),
	simulated: boolean().notNull(),
	startedAt: timestamp("started_at", { withTimezone: true, mode: 'string' }).notNull(),
	resultAt: timestamp("result_at", { withTimezone: true, mode: 'string' }),
	receivedAt: timestamp("received_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	durationMs: bigint("duration_ms", { mode: "number" }),
	attemptStatus: text("attempt_status").notNull(),
	referenceType: text("reference_type").notNull(),
	referenceTrust: text("reference_trust").notNull(),
	chipReadStatus: text("chip_read_status").notNull(),
	chipSignatureStatus: text("chip_signature_status").notNull(),
	chipCloneStatus: text("chip_clone_status").notNull(),
	advisory: text(),
	morphMode: text("morph_mode").notNull(),
	policyVersionId: uuid("policy_version_id").notNull(),
	trustStoreVersionId: uuid("trust_store_version_id"),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("checks_device_started_idx").using("btree", table.deviceId.asc().nullsLast().op("timestamptz_ops"), table.startedAt.desc().nullsFirst().op("timestamptz_ops")),
	index("checks_policy_started_idx").using("btree", table.policyVersionId.asc().nullsLast().op("timestamptz_ops"), table.startedAt.desc().nullsFirst().op("timestamptz_ops")),
	index("checks_specimen_idx").using("btree", table.specimenId.asc().nullsLast().op("uuid_ops")).where(sql`(specimen_id IS NOT NULL)`),
	index("checks_started_at_idx").using("btree", table.startedAt.desc().nullsFirst().op("timestamptz_ops")),
	foreignKey({
			columns: [table.deviceId],
			foreignColumns: [devicesInPhotoCheck.id],
			name: "checks_device_id_fkey"
		}),
	foreignKey({
			columns: [table.operatorId],
			foreignColumns: [usersInPhotoCheck.id],
			name: "checks_operator_id_fkey"
		}),
	foreignKey({
			columns: [table.specimenId],
			foreignColumns: [specimensInPhotoCheck.id],
			name: "checks_specimen_id_fkey"
		}),
	foreignKey({
			columns: [table.policyVersionId],
			foreignColumns: [policyVersionsInPhotoCheck.id],
			name: "checks_policy_version_id_fkey"
		}),
	foreignKey({
			columns: [table.trustStoreVersionId],
			foreignColumns: [trustStoreVersionsInPhotoCheck.id],
			name: "checks_trust_store_version_id_fkey"
		}),
	unique("checks_client_id_key").on(table.clientId),
	check("checks_request_sha256_check", sql`request_sha256 ~ '^[0-9a-f]{64}$'::text`),
	check("checks_mode_check", sql`mode = ANY (ARRAY['demonstration'::text, 'pilot'::text])`),
	check("checks_duration_ms_check", sql`duration_ms >= 0`),
	check("checks_attempt_status_check", sql`attempt_status = ANY (ARRAY['completed'::text, 'failed'::text, 'cancelled'::text])`),
	check("checks_reference_type_check", sql`reference_type = ANY (ARRAY['chip'::text, 'simulated_record'::text, 'none'::text])`),
	check("checks_reference_trust_check", sql`reference_trust = ANY (ARRAY['verified'::text, 'unverified'::text, 'failed'::text, 'not_checked'::text])`),
	check("checks_chip_read_status_check", sql`chip_read_status = ANY (ARRAY['read'::text, 'unavailable'::text, 'failed'::text, 'not_attempted'::text])`),
	check("checks_chip_signature_status_check", sql`chip_signature_status = ANY (ARRAY['verified'::text, 'unverified'::text, 'failed'::text, 'not_checked'::text])`),
	check("checks_chip_clone_status_check", sql`chip_clone_status = ANY (ARRAY['passed'::text, 'failed'::text, 'unsupported'::text, 'not_checked'::text])`),
	check("checks_advisory_check", sql`advisory = ANY (ARRAY['clear'::text, 'review'::text])`),
	check("checks_morph_mode_check", sql`morph_mode = ANY (ARRAY['off'::text, 'silent'::text, 'advisory'::text])`),
	check("checks_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
	check("checks_check", sql`(result_at IS NULL) OR (result_at >= started_at)`),
	check("checks_check1", sql`(mode <> 'pilot'::text) OR (NOT simulated)`),
	check("checks_check2", sql`(reference_type <> 'simulated_record'::text) OR ((mode = 'demonstration'::text) AND simulated)`),
	check("checks_check3", sql`(reference_type = 'chip'::text) OR (reference_trust <> 'verified'::text)`),
	check("checks_check4", sql`(reference_trust <> 'verified'::text) OR ((chip_read_status = 'read'::text) AND (chip_signature_status = 'verified'::text) AND (trust_store_version_id IS NOT NULL))`),
	check("checks_check5", sql`(chip_signature_status <> 'verified'::text) OR ((chip_read_status = 'read'::text) AND (trust_store_version_id IS NOT NULL))`),
	check("checks_check6", sql`(advisory IS DISTINCT FROM 'clear'::text) OR ((reference_trust = 'verified'::text) AND (chip_signature_status <> 'failed'::text) AND (chip_clone_status <> 'failed'::text))`),
	check("checks_check7", sql`((attempt_status = 'completed'::text) AND (advisory IS NOT NULL) AND (result_at IS NOT NULL)) OR ((attempt_status <> 'completed'::text) AND (advisory IS NULL))`),
]);

export const specimensInPhotoCheck = photoCheck.table("specimens", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	protocolCaseCode: text("protocol_case_code").notNull(),
	category: text().notNull(),
	attackCategory: text("attack_category"),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	unique("specimens_protocol_case_code_key").on(table.protocolCaseCode),
	check("specimens_category_check", sql`category = ANY (ARRAY['genuine'::text, 'attack'::text, 'unknown'::text])`),
	check("specimens_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
	check("specimens_check", sql`(category = 'attack'::text) OR (attack_category IS NULL)`),
]);

export const checkResultsInPhotoCheck = photoCheck.table("check_results", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	checkId: uuid("check_id").notNull(),
	checkKind: text("check_kind").notNull(),
	requiredByPolicy: boolean("required_by_policy").notNull(),
	status: text().notNull(),
	reasonCode: text("reason_code"),
	modelVersionId: uuid("model_version_id"),
	elapsedMs: bigint("elapsed_ms", { mode: "number" }),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.checkId],
			foreignColumns: [checksInPhotoCheck.id],
			name: "check_results_check_id_fkey"
		}),
	foreignKey({
			columns: [table.modelVersionId],
			foreignColumns: [modelVersionsInPhotoCheck.id],
			name: "check_results_model_version_id_fkey"
		}),
	unique("check_results_check_id_check_kind_key").on(table.checkId, table.checkKind),
	check("check_results_check_kind_check", sql`check_kind = ANY (ARRAY['printed_reference'::text, 'reference_live'::text, 'printed_live'::text, 'quality'::text, 'liveness'::text, 'morph'::text])`),
	check("check_results_status_check", sql`status = ANY (ARRAY['passed'::text, 'failed'::text, 'unavailable'::text, 'not_checked'::text])`),
	check("check_results_elapsed_ms_check", sql`elapsed_ms >= 0`),
	check("check_results_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
]);

export const officerDecisionsInPhotoCheck = photoCheck.table("officer_decisions", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	checkId: uuid("check_id").notNull(),
	officerId: uuid("officer_id").notNull(),
	decidedAt: timestamp("decided_at", { withTimezone: true, mode: 'string' }).notNull(),
	outcome: text().notNull(),
	overrideReasonCode: text("override_reason_code"),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.checkId],
			foreignColumns: [checksInPhotoCheck.id],
			name: "officer_decisions_check_id_fkey"
		}),
	foreignKey({
			columns: [table.officerId],
			foreignColumns: [usersInPhotoCheck.id],
			name: "officer_decisions_officer_id_fkey"
		}),
	unique("officer_decisions_check_id_key").on(table.checkId),
	check("officer_decisions_outcome_check", sql`outcome = ANY (ARRAY['admit'::text, 'refer'::text])`),
	check("officer_decisions_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
]);

export const auditEventsInPhotoCheck = photoCheck.table("audit_events", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	deviceId: uuid("device_id").notNull(),
	sequenceNo: bigint("sequence_no", { mode: "number" }).notNull(),
	actorId: uuid("actor_id").notNull(),
	eventType: text("event_type").notNull(),
	checkId: uuid("check_id"),
	occurredAt: timestamp("occurred_at", { withTimezone: true, mode: 'string' }).notNull(),
	receivedAt: timestamp("received_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	previousHash: text("previous_hash"),
	eventHash: text("event_hash").notNull(),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	index("audit_events_check_idx").using("btree", table.checkId.asc().nullsLast().op("uuid_ops")).where(sql`(check_id IS NOT NULL)`),
	foreignKey({
			columns: [table.deviceId],
			foreignColumns: [devicesInPhotoCheck.id],
			name: "audit_events_device_id_fkey"
		}),
	foreignKey({
			columns: [table.actorId],
			foreignColumns: [usersInPhotoCheck.id],
			name: "audit_events_actor_id_fkey"
		}),
	foreignKey({
			columns: [table.checkId],
			foreignColumns: [checksInPhotoCheck.id],
			name: "audit_events_check_id_fkey"
		}),
	unique("audit_events_device_id_sequence_no_key").on(table.deviceId, table.sequenceNo),
	unique("audit_events_device_id_sequence_no_event_hash_key").on(table.deviceId, table.eventHash, table.sequenceNo),
	unique("audit_events_device_id_event_hash_key").on(table.deviceId, table.eventHash),
	check("audit_events_sequence_no_check", sql`sequence_no > 0`),
	check("audit_events_previous_hash_check", sql`(previous_hash IS NULL) OR (previous_hash ~ '^[0-9a-f]{64}$'::text)`),
	check("audit_events_event_hash_check", sql`event_hash ~ '^[0-9a-f]{64}$'::text`),
	check("audit_events_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
	check("audit_events_check", sql`((sequence_no = 1) AND (previous_hash IS NULL)) OR ((sequence_no > 1) AND (previous_hash IS NOT NULL))`),
]);

export const auditCheckpointsInPhotoCheck = photoCheck.table("audit_checkpoints", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	deviceId: uuid("device_id").notNull(),
	sequenceNo: bigint("sequence_no", { mode: "number" }).notNull(),
	eventHash: text("event_hash").notNull(),
	externalReceiptRef: text("external_receipt_ref").notNull(),
	checkpointedAt: timestamp("checkpointed_at", { withTimezone: true, mode: 'string' }).notNull(),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.deviceId],
			foreignColumns: [devicesInPhotoCheck.id],
			name: "audit_checkpoints_device_id_fkey"
		}),
	foreignKey({
			columns: [table.deviceId, table.sequenceNo, table.eventHash],
			foreignColumns: [auditEventsInPhotoCheck.deviceId, auditEventsInPhotoCheck.sequenceNo, auditEventsInPhotoCheck.eventHash],
			name: "audit_checkpoints_device_id_sequence_no_event_hash_fkey"
		}),
	unique("audit_checkpoints_device_id_sequence_no_key").on(table.deviceId, table.sequenceNo),
	check("audit_checkpoints_event_hash_check", sql`event_hash ~ '^[0-9a-f]{64}$'::text`),
	check("audit_checkpoints_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
]);

export const kiosksInPhotoCheck = photoCheck.table("kiosks", {
	id: uuid().defaultRandom().primaryKey().notNull(),
	deviceId: uuid("device_id").notNull(),
	lockEnabled: boolean("lock_enabled").default(true).notNull(),
	pinVersion: integer("pin_version").default(0).notNull(),
	pinSalt: text("pin_salt"),
	pinHash: text("pin_hash"),
	pinIterations: integer("pin_iterations"),
	pinSetAt: timestamp("pin_set_at", { withTimezone: true, mode: 'string' }),
	lockMode: text("lock_mode").notNull(),
	deviceOwner: boolean("device_owner").notNull(),
	escapeCount: integer("escape_count").notNull(),
	appliedPinVersion: integer("applied_pin_version").notNull(),
	pinSource: text("pin_source").notNull(),
	appVersion: text("app_version").notNull(),
	lastSeenAt: timestamp("last_seen_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	meta: jsonb().default({}).notNull(),
	createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow().notNull(),
	areaLat: doublePrecision("area_lat"),
	areaLng: doublePrecision("area_lng"),
	areaRadiusM: integer("area_radius_m"),
	locationState: text("location_state").default('off').notNull(),
	distanceM: integer("distance_m"),
}, (table) => [
	foreignKey({
			columns: [table.deviceId],
			foreignColumns: [devicesInPhotoCheck.id],
			name: "kiosks_device_id_fkey"
		}),
	unique("kiosks_device_id_key").on(table.deviceId),
	check("kiosks_pin_version_check", sql`pin_version >= 0`),
	check("kiosks_pin_iterations_check", sql`pin_iterations >= 210000`),
	check("kiosks_lock_mode_check", sql`lock_mode = ANY (ARRAY['locked'::text, 'pinned'::text, 'off'::text])`),
	check("kiosks_escape_count_check", sql`escape_count >= 0`),
	check("kiosks_applied_pin_version_check", sql`applied_pin_version >= 0`),
	check("kiosks_pin_source_check", sql`pin_source = ANY (ARRAY['phone'::text, 'console'::text])`),
	check("kiosks_meta_check", sql`jsonb_typeof(meta) = 'object'::text`),
	check("kiosks_check", sql`((pin_version = 0) AND (num_nonnulls(pin_salt, pin_hash, pin_iterations, pin_set_at) = 0)) OR ((pin_version > 0) AND (num_nonnulls(pin_salt, pin_hash, pin_iterations, pin_set_at) = 4))`),
	check("kiosks_area_lat_check", sql`(area_lat >= ('-90'::integer)::double precision) AND (area_lat <= (90)::double precision)`),
	check("kiosks_area_lng_check", sql`(area_lng >= ('-180'::integer)::double precision) AND (area_lng <= (180)::double precision)`),
	check("kiosks_area_radius_m_check", sql`(area_radius_m >= 50) AND (area_radius_m <= 50000)`),
	check("kiosks_check1", sql`num_nonnulls(area_lat, area_lng, area_radius_m) = ANY (ARRAY[0, 3])`),
	check("kiosks_location_state_check", sql`location_state = ANY (ARRAY['off'::text, 'inside'::text, 'outside'::text, 'searching'::text, 'denied'::text, 'disabled'::text, 'fake'::text])`),
	check("kiosks_distance_m_check", sql`distance_m >= 0`),
]);
