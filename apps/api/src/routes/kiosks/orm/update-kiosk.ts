import { eq, sql } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { kiosksInPhotoCheck } from '@/db/schema';
import type { UpdateKiosk } from '../kiosks.schema';
import { toAreaColumns } from '../lib/to-area';

type NewPin = { pinSalt: string; pinHash: string; pinIterations: number };

export const updateKiosk = async (
  deviceId: string,
  { lockEnabled, area }: Omit<UpdateKiosk, 'pin'>,
  pin?: NewPin,
) =>
  await dbAdmin(async (db) => {
    const { pinVersion } = kiosksInPhotoCheck;
    const newArea = area === undefined ? undefined : toAreaColumns(area);
    const newPin = pin && {
      ...pin,
      pinVersion: sql`${pinVersion} + 1`,
      pinSetAt: sql`now()`,
    };
    await db
      .update(kiosksInPhotoCheck)
      .set({ lockEnabled, ...newArea, ...newPin, updatedAt: sql`now()` })
      .where(eq(kiosksInPhotoCheck.deviceId, deviceId));
  });
