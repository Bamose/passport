import { eq, sql } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { kiosksInPhotoCheck } from '@/db/schema';

type NewPin = { pinSalt: string; pinHash: string; pinIterations: number };

export const updateKiosk = async (
  deviceId: string,
  lockEnabled?: boolean,
  pin?: NewPin,
) =>
  await dbAdmin(async (db) => {
    const { pinVersion } = kiosksInPhotoCheck;
    const newPin = pin && {
      ...pin,
      pinVersion: sql`${pinVersion} + 1`,
      pinSetAt: sql`now()`,
    };
    await db
      .update(kiosksInPhotoCheck)
      .set({ lockEnabled, ...newPin, updatedAt: sql`now()` })
      .where(eq(kiosksInPhotoCheck.deviceId, deviceId));
  });
