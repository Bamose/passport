import { DEMO_ADMIN_SUBJECT } from '@/constants/pilot-references';
import { dbAdmin } from '@/db';
import { devicesInPhotoCheck } from '@/db/schema';
import { createTtlCache } from '@/lib/ttl-cache';
import { findDemoUserId } from '@/routes/shared/find-demo-user-id';
import { findDevice } from '@/routes/shared/find-device';

const cachedUserId = createTtlCache<string>(5 * 60 * 1000);

export const enrollDevice = async (id: string) =>
  await dbAdmin(async (db) => {
    const existing = await findDevice(db, id);
    if (existing) {
      return existing;
    }
    const enrolledBy = await cachedUserId(DEMO_ADMIN_SUBJECT, () =>
      findDemoUserId(db, DEMO_ADMIN_SUBJECT),
    );
    if (!enrolledBy) {
      throw new Error('Reference data missing: run db:seed');
    }
    const [created] = await db
      .insert(devicesInPhotoCheck)
      .values({ id, status: 'active', enrolledBy, meta: { simulated: true } })
      .onConflictDoNothing()
      .returning({
        id: devicesInPhotoCheck.id,
        status: devicesInPhotoCheck.status,
      });
    return created ?? (await findDevice(db, id));
  });
