import { desc, eq } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { devicesInPhotoCheck } from '@/db/schema';
import { checkStatsBy } from '@/routes/shared/check-stats';
import { metaValue } from '@/routes/shared/meta-value';

export const listDevices = async (id?: string) =>
  await dbAdmin(async (db) => {
    const stats = checkStatsBy(db, 'deviceId');
    const rows = await db
      .select({
        device: devicesInPhotoCheck,
        checkCount: stats.checkCount,
        lastCheckAt: stats.lastCheckAt,
      })
      .from(devicesInPhotoCheck)
      .leftJoin(stats, eq(stats.key, devicesInPhotoCheck.id))
      .where(id ? eq(devicesInPhotoCheck.id, id) : undefined)
      .orderBy(desc(devicesInPhotoCheck.enrolledAt));
    return rows.map(({ device, checkCount, lastCheckAt }) => ({
      id: device.id,
      label: metaValue<string | null>(device.meta, 'label', null),
      status: device.status as 'pending' | 'active' | 'suspended' | 'revoked',
      simulated: metaValue(device.meta, 'simulated', false),
      enrolledAt: device.enrolledAt,
      revokedAt: device.revokedAt,
      checkCount: checkCount ?? 0,
      lastCheckAt: lastCheckAt ?? null,
    }));
  });
