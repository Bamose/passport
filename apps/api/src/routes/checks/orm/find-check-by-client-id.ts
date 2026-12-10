import { eq } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { auditEventsInPhotoCheck, checksInPhotoCheck } from '@/db/schema';

export async function findCheckByClientId(clientId: string) {
  const [row] = await dbAdmin((db) =>
    db
      .select({
        id: checksInPhotoCheck.id,
        requestSha256: checksInPhotoCheck.requestSha256,
        sequenceNo: auditEventsInPhotoCheck.sequenceNo,
      })
      .from(checksInPhotoCheck)
      .innerJoin(
        auditEventsInPhotoCheck,
        eq(auditEventsInPhotoCheck.checkId, checksInPhotoCheck.id),
      )
      .where(eq(checksInPhotoCheck.clientId, clientId)),
  );
  return row ?? null;
}
