import { and, eq, sql } from 'drizzle-orm';
import { DEMO_ADMIN_SUBJECT } from '@/constants/pilot-references';
import { type Database, dbAdmin } from '@/db';
import { devicesInPhotoCheck } from '@/db/schema';
import { createTtlCache } from '@/lib/ttl-cache';
import { findDemoUserId } from '@/routes/shared/find-demo-user-id';
import { findDevice } from '@/routes/shared/find-device';

const cachedUserId = createTtlCache<string>(5 * 60 * 1000);

async function keepFirstKey(db: Database, id: string, publicKey: string) {
  const { meta } = devicesInPhotoCheck;
  const key = JSON.stringify({ publicKey });
  await db
    .update(devicesInPhotoCheck)
    .set({ meta: sql`${meta} || ${key}::jsonb` })
    .where(
      and(eq(devicesInPhotoCheck.id, id), sql`${meta} ->> 'publicKey' is null`),
    );
}

async function insertDevice(db: Database, id: string) {
  const enrolledBy = await cachedUserId(DEMO_ADMIN_SUBJECT, () =>
    findDemoUserId(db, DEMO_ADMIN_SUBJECT),
  );
  if (!enrolledBy) {
    throw new Error('Reference data missing: run db:seed');
  }
  await db
    .insert(devicesInPhotoCheck)
    .values({ id, status: 'active', enrolledBy, meta: { simulated: true } })
    .onConflictDoNothing();
}

export const enrollDevice = async (id: string, publicKey?: string) =>
  await dbAdmin(async (db) => {
    const existing = await findDevice(db, id);
    if (existing && (existing.publicKey || !publicKey)) {
      return existing;
    }
    if (!existing) {
      await insertDevice(db, id);
    }
    if (publicKey) {
      await keepFirstKey(db, id, publicKey);
    }
    return await findDevice(db, id);
  });
