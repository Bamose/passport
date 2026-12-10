import { eq } from 'drizzle-orm';

import {
  DEMO_OFFICER_SUBJECT,
  POLICY_VERSION,
  TRUST_STORE_VERSION,
} from '@/constants/pilot-references';
import { type Database, dbAdmin } from '@/db';
import {
  modelVersionsInPhotoCheck,
  policyVersionsInPhotoCheck,
  trustStoreVersionsInPhotoCheck,
} from '@/db/schema';
import { createTtlCache } from '@/lib/ttl-cache';
import { findDemoUserId } from '@/routes/shared/find-demo-user-id';

type ModelPurpose = 'face_match' | 'liveness' | 'morph';

export type ModelRef = { id: string; simulated: boolean };

export type ModelRefs = {
  faceMatch: ModelRef;
  liveness: ModelRef;
  morph: ModelRef | null;
};

export type CheckReferences = {
  operatorId: string;
  policyVersionId: string;
  trustStoreVersionId: string;
  models: ModelRefs;
};

const REFERENCE_TTL_MS = 5 * 60 * 1000;
const cachedReferences = createTtlCache<CheckReferences>(REFERENCE_TTL_MS);

async function findVersionIds(db: Database) {
  const [[policy], [trustStore], operatorId] = await Promise.all([
    db
      .select({ id: policyVersionsInPhotoCheck.id })
      .from(policyVersionsInPhotoCheck)
      .where(eq(policyVersionsInPhotoCheck.version, POLICY_VERSION)),
    db
      .select({ id: trustStoreVersionsInPhotoCheck.id })
      .from(trustStoreVersionsInPhotoCheck)
      .where(eq(trustStoreVersionsInPhotoCheck.version, TRUST_STORE_VERSION)),
    findDemoUserId(db, DEMO_OFFICER_SUBJECT),
  ]);
  if (!(policy && trustStore && operatorId)) {
    throw new Error('Reference data missing: run db:seed');
  }
  return {
    operatorId,
    policyVersionId: policy.id,
    trustStoreVersionId: trustStore.id,
  };
}

async function findModels(db: Database, engineVersion: string) {
  const rows = await db
    .select({
      id: modelVersionsInPhotoCheck.id,
      purpose: modelVersionsInPhotoCheck.purpose,
      simulated: modelVersionsInPhotoCheck.simulated,
    })
    .from(modelVersionsInPhotoCheck)
    .where(eq(modelVersionsInPhotoCheck.version, engineVersion));
  const byPurpose = (purpose: ModelPurpose) =>
    rows.find((row) => row.purpose === purpose);
  const faceMatch = byPurpose('face_match');
  const liveness = byPurpose('liveness');
  if (!(faceMatch && liveness)) {
    return null;
  }
  return { faceMatch, liveness, morph: byPurpose('morph') ?? null };
}

export const findCheckReferences = async (
  engineVersion: string,
): Promise<CheckReferences | null> =>
  await cachedReferences(engineVersion, () =>
    dbAdmin(async (db) => {
      const [models, versionIds] = await Promise.all([
        findModels(db, engineVersion),
        findVersionIds(db),
      ]);
      return models ? { ...versionIds, models } : null;
    }),
  );
