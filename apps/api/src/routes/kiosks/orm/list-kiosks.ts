import { desc, eq } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { devicesInPhotoCheck, kiosksInPhotoCheck } from '@/db/schema';
import { metaValue } from '@/routes/shared/meta-value';
import type { LocationState } from '../kiosks.schema';
import { toArea } from '../lib/to-area';

export const listKiosks = async (deviceId?: string) =>
  await dbAdmin(async (db) => {
    const rows = await db
      .select({
        kiosk: kiosksInPhotoCheck,
        status: devicesInPhotoCheck.status,
        meta: devicesInPhotoCheck.meta,
      })
      .from(kiosksInPhotoCheck)
      .innerJoin(
        devicesInPhotoCheck,
        eq(devicesInPhotoCheck.id, kiosksInPhotoCheck.deviceId),
      )
      .where(deviceId ? eq(kiosksInPhotoCheck.deviceId, deviceId) : undefined)
      .orderBy(desc(kiosksInPhotoCheck.lastSeenAt));
    return rows.map(({ kiosk, status, meta }) => ({
      deviceId: kiosk.deviceId,
      label: metaValue<string | null>(meta, 'label', null),
      deviceStatus: status as 'pending' | 'active' | 'suspended' | 'revoked',
      lockEnabled: kiosk.lockEnabled,
      lockMode: kiosk.lockMode as 'locked' | 'pinned' | 'off',
      deviceOwner: kiosk.deviceOwner,
      escapeCount: kiosk.escapeCount,
      pinSource: kiosk.pinSource as 'phone' | 'console',
      pinPending:
        kiosk.pinVersion > 0 && kiosk.pinVersion !== kiosk.appliedPinVersion,
      pinSetAt: kiosk.pinSetAt,
      area: toArea(kiosk),
      locationState: kiosk.locationState as LocationState,
      distanceM: kiosk.distanceM,
      appVersion: kiosk.appVersion,
      lastSeenAt: kiosk.lastSeenAt,
    }));
  });
