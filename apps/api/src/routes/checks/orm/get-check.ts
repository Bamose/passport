import { type CheckDetail, checkDetailSchema } from '@photo-check/contracts';
import { eq } from 'drizzle-orm';

import { type Database, dbAdmin } from '@/db';
import {
  auditEventsInPhotoCheck,
  checkResultsInPhotoCheck,
  checksInPhotoCheck,
  modelVersionsInPhotoCheck,
  officerDecisionsInPhotoCheck,
  policyVersionsInPhotoCheck,
  trustStoreVersionsInPhotoCheck,
} from '@/db/schema';
import { checkListQuery } from '../lib/check-list-query';
import { toCheckListItem, toIso } from '../lib/to-check-list-item';

const checks = checksInPhotoCheck;
const results = checkResultsInPhotoCheck;
const audit = auditEventsInPhotoCheck;

function findContext(db: Database, id: string) {
  return db
    .select({
      deviceId: checks.deviceId,
      morphMode: checks.morphMode,
      policyVersion: policyVersionsInPhotoCheck.version,
      trustStoreVersion: trustStoreVersionsInPhotoCheck.version,
      decidedAt: officerDecisionsInPhotoCheck.decidedAt,
      overrideReasonCode: officerDecisionsInPhotoCheck.overrideReasonCode,
    })
    .from(checks)
    .innerJoin(
      policyVersionsInPhotoCheck,
      eq(policyVersionsInPhotoCheck.id, checks.policyVersionId),
    )
    .leftJoin(
      trustStoreVersionsInPhotoCheck,
      eq(trustStoreVersionsInPhotoCheck.id, checks.trustStoreVersionId),
    )
    .innerJoin(
      officerDecisionsInPhotoCheck,
      eq(officerDecisionsInPhotoCheck.checkId, checks.id),
    )
    .where(eq(checks.id, id));
}

function findResults(db: Database, id: string) {
  return db
    .select({
      kind: results.checkKind,
      requiredByPolicy: results.requiredByPolicy,
      status: results.status,
      reasonCode: results.reasonCode,
      modelVersion: modelVersionsInPhotoCheck.version,
    })
    .from(results)
    .leftJoin(
      modelVersionsInPhotoCheck,
      eq(modelVersionsInPhotoCheck.id, results.modelVersionId),
    )
    .where(eq(results.checkId, id))
    .orderBy(results.createdAt, results.checkKind);
}

function findAudit(db: Database, id: string) {
  return db
    .select({
      sequenceNo: audit.sequenceNo,
      eventHash: audit.eventHash,
      previousHash: audit.previousHash,
      meta: audit.meta,
    })
    .from(audit)
    .where(eq(audit.checkId, id));
}

function toAudit(row: Awaited<ReturnType<typeof findAudit>>[number]) {
  const { meta, ...event } = row;
  const clientPreviousHash =
    (meta as { clientPreviousHash?: string | null }).clientPreviousHash ?? null;
  return { ...event, chainContinuous: clientPreviousHash === row.previousHash };
}

export async function getCheck(id: string): Promise<CheckDetail | null> {
  const [[row], [context], resultRows, [event]] = await dbAdmin((db) =>
    Promise.all([
      checkListQuery(db).where(eq(checks.id, id)),
      findContext(db, id),
      findResults(db, id),
      findAudit(db, id),
    ]),
  );
  if (!(row && context)) {
    return null;
  }
  return checkDetailSchema.parse({
    ...toCheckListItem(row),
    ...context,
    decidedAt: toIso(context.decidedAt),
    results: resultRows,
    audit: event ? toAudit(event) : null,
  });
}
