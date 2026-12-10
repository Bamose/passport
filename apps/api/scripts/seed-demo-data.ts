import { createHash } from 'node:crypto';
import { defaultThresholds } from '@photo-check/contracts';
import { and, eq } from 'drizzle-orm';

import {
  DEMO_ADMIN_SUBJECT,
  DEMO_IDENTITY_PROVIDER,
  DEMO_OFFICER_SUBJECT,
  POLICY_VERSION,
  TRUST_STORE_VERSION,
} from '@/constants/pilot-references';
import { closeDb, type Database, dbAdmin } from '@/db';
import {
  modelVersionsInPhotoCheck,
  policyVersionsInPhotoCheck,
  trustStoreVersionsInPhotoCheck,
  userRolesInPhotoCheck,
  usersInPhotoCheck,
} from '@/db/schema';
import { MOCK_ENGINE_VERSION } from '@/lib/face-engine/mock-engine';
import { onnxModelRows } from './onnx-model-rows';

const sha256 = (value: string) =>
  createHash('sha256').update(value).digest('hex');

const MOCK_PURPOSES = ['face_match', 'liveness', 'morph'] as const;

async function seedReferences(db: Database) {
  await db
    .insert(policyVersionsInPhotoCheck)
    .values({
      version: POLICY_VERSION,
      configSha256: sha256(JSON.stringify(defaultThresholds)),
      meta: { thresholds: defaultThresholds, simulated: true },
    })
    .onConflictDoNothing();
  await db
    .insert(trustStoreVersionsInPhotoCheck)
    .values({
      version: TRUST_STORE_VERSION,
      manifestSha256: sha256('[]'),
      validFrom: new Date(0).toISOString(),
      meta: { anchors: 0, simulated: true },
    })
    .onConflictDoNothing();
  await db
    .insert(modelVersionsInPhotoCheck)
    .values(
      MOCK_PURPOSES.map((purpose) => ({
        modelName: `mock-${purpose.replace('_', '-')}`,
        version: MOCK_ENGINE_VERSION,
        purpose,
        artifactSha256: sha256(`${MOCK_ENGINE_VERSION}:${purpose}`),
        simulated: true,
      })),
    )
    .onConflictDoNothing();
  await db
    .insert(modelVersionsInPhotoCheck)
    .values(onnxModelRows())
    .onConflictDoNothing();
}

async function upsertUser(db: Database, subject: string) {
  await db
    .insert(usersInPhotoCheck)
    .values({
      identityProvider: DEMO_IDENTITY_PROVIDER,
      subject,
      status: 'active',
      meta: { simulated: true },
    })
    .onConflictDoNothing();
  const [user] = await db
    .select({ id: usersInPhotoCheck.id })
    .from(usersInPhotoCheck)
    .where(
      and(
        eq(usersInPhotoCheck.identityProvider, DEMO_IDENTITY_PROVIDER),
        eq(usersInPhotoCheck.subject, subject),
      ),
    );
  if (!user) {
    throw new Error(`Seed user ${subject} missing`);
  }
  return user.id;
}

async function seedUsers(db: Database) {
  const adminId = await upsertUser(db, DEMO_ADMIN_SUBJECT);
  const officerId = await upsertUser(db, DEMO_OFFICER_SUBJECT);
  await db
    .insert(userRolesInPhotoCheck)
    .values([
      { userId: adminId, role: 'administrator', grantedBy: adminId },
      { userId: officerId, role: 'officer', grantedBy: adminId },
    ])
    .onConflictDoNothing();
}

await dbAdmin(async (db) => {
  await seedUsers(db);
  await seedReferences(db);
});
await closeDb();
process.stdout.write('seeded photo_check demo data\n');
