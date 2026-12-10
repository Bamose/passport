import type { CreateCheck } from '@photo-check/contracts';
import { desc, eq } from 'drizzle-orm';

import { AUDIT_EVENT_DECIDED } from '@/constants/pilot-references';
import { dbAdmin, type Transaction } from '@/db';
import {
  auditEventsInPhotoCheck,
  checkResultsInPhotoCheck,
  checksInPhotoCheck,
  officerDecisionsInPhotoCheck,
} from '@/db/schema';
import { toCheckRow, toResultRows } from '../lib/to-check-rows';
import type { CheckReferences } from './find-check-references';

async function appendAuditEvent(
  tx: Transaction,
  record: CreateCheck,
  actorId: string,
  checkId: string,
) {
  const [last] = await tx
    .select({
      sequenceNo: auditEventsInPhotoCheck.sequenceNo,
      eventHash: auditEventsInPhotoCheck.eventHash,
    })
    .from(auditEventsInPhotoCheck)
    .where(eq(auditEventsInPhotoCheck.deviceId, record.deviceId))
    .orderBy(desc(auditEventsInPhotoCheck.sequenceNo))
    .limit(1)
    .for('update');
  const sequenceNo = (last?.sequenceNo ?? 0) + 1;
  await tx.insert(auditEventsInPhotoCheck).values({
    deviceId: record.deviceId,
    sequenceNo,
    actorId,
    eventType: AUDIT_EVENT_DECIDED,
    checkId,
    occurredAt: record.capturedAt,
    previousHash: last?.eventHash ?? null,
    eventHash: record.hash,
    meta: { clientPreviousHash: record.prevHash },
  });
  return sequenceNo;
}

export async function createCheck(
  record: CreateCheck,
  refs: CheckReferences,
  requestSha256: string,
) {
  return await dbAdmin((db) =>
    db.transaction(async (tx) => {
      const [check] = await tx
        .insert(checksInPhotoCheck)
        .values(toCheckRow(record, refs, requestSha256))
        .returning({ id: checksInPhotoCheck.id });
      if (!check) {
        throw new Error('Check insert returned no row');
      }
      await tx
        .insert(checkResultsInPhotoCheck)
        .values(toResultRows(record, refs, check.id));
      await tx.insert(officerDecisionsInPhotoCheck).values({
        checkId: check.id,
        officerId: refs.operatorId,
        decidedAt: record.capturedAt,
        outcome: record.decision,
        overrideReasonCode: record.overrideReasonCode ?? null,
      });
      const sequenceNo = await appendAuditEvent(
        tx,
        record,
        refs.operatorId,
        check.id,
      );
      return { id: check.id, sequenceNo };
    }),
  );
}
