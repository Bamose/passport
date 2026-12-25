import { eq, inArray } from 'drizzle-orm';

import type { Database } from '@/db';
import {
  auditEventsInPhotoCheck,
  checkResultsInPhotoCheck,
  checksInPhotoCheck,
  devicesInPhotoCheck,
  kiosksInPhotoCheck,
  officerDecisionsInPhotoCheck,
} from '@/db/schema';

export async function cleanupDevice(db: Database, deviceId: string) {
  await db.transaction(async (tx) => {
    const checkIds = tx
      .select({ id: checksInPhotoCheck.id })
      .from(checksInPhotoCheck)
      .where(eq(checksInPhotoCheck.deviceId, deviceId));
    await tx
      .delete(auditEventsInPhotoCheck)
      .where(eq(auditEventsInPhotoCheck.deviceId, deviceId));
    await tx
      .delete(checkResultsInPhotoCheck)
      .where(inArray(checkResultsInPhotoCheck.checkId, checkIds));
    await tx
      .delete(officerDecisionsInPhotoCheck)
      .where(inArray(officerDecisionsInPhotoCheck.checkId, checkIds));
    await tx
      .delete(checksInPhotoCheck)
      .where(eq(checksInPhotoCheck.deviceId, deviceId));
    await tx
      .delete(kiosksInPhotoCheck)
      .where(eq(kiosksInPhotoCheck.deviceId, deviceId));
    await tx
      .delete(devicesInPhotoCheck)
      .where(eq(devicesInPhotoCheck.id, deviceId));
  });
}
