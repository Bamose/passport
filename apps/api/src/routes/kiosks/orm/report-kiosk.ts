import { sql } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { kiosksInPhotoCheck } from '@/db/schema';
import type { KioskReport } from '../kiosks.schema';
import { toArea } from '../lib/to-area';

export const reportKiosk = async (deviceId: string, report: KioskReport) =>
  await dbAdmin(async (db) => {
    const [kiosk] = await db
      .insert(kiosksInPhotoCheck)
      .values({ deviceId, ...report })
      .onConflictDoUpdate({
        target: kiosksInPhotoCheck.deviceId,
        set: { ...report, lastSeenAt: sql`now()` },
      })
      .returning();
    if (!kiosk) {
      throw new Error('Kiosk report returned no row');
    }
    const { pinSalt, pinHash, pinIterations, pinVersion } = kiosk;
    const isNew = pinVersion !== report.appliedPinVersion;
    return {
      lockEnabled: kiosk.lockEnabled,
      area: toArea(kiosk),
      pin:
        isNew && pinSalt && pinHash && pinIterations
          ? {
              version: pinVersion,
              salt: pinSalt,
              hash: pinHash,
              iterations: pinIterations,
            }
          : null,
    };
  });
