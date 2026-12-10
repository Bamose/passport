import { and, eq } from 'drizzle-orm';

import type { Database } from '@/db';
import {
  checkResultsInPhotoCheck,
  checksInPhotoCheck,
  modelVersionsInPhotoCheck,
  officerDecisionsInPhotoCheck,
} from '@/db/schema';

const checks = checksInPhotoCheck;

export const checkListColumns = {
  id: checks.id,
  startedAt: checks.startedAt,
  receivedAt: checks.receivedAt,
  mode: checks.mode,
  simulated: checks.simulated,
  referenceType: checks.referenceType,
  referenceTrust: checks.referenceTrust,
  chipSignatureStatus: checks.chipSignatureStatus,
  chipCloneStatus: checks.chipCloneStatus,
  advisory: checks.advisory,
  outcome: officerDecisionsInPhotoCheck.outcome,
  durationMs: checks.durationMs,
  engineVersion: modelVersionsInPhotoCheck.version,
};

export function checkListQuery(db: Database) {
  return db
    .select(checkListColumns)
    .from(checks)
    .innerJoin(
      officerDecisionsInPhotoCheck,
      eq(officerDecisionsInPhotoCheck.checkId, checks.id),
    )
    .leftJoin(
      checkResultsInPhotoCheck,
      and(
        eq(checkResultsInPhotoCheck.checkId, checks.id),
        eq(checkResultsInPhotoCheck.checkKind, 'printed_live'),
      ),
    )
    .leftJoin(
      modelVersionsInPhotoCheck,
      eq(modelVersionsInPhotoCheck.id, checkResultsInPhotoCheck.modelVersionId),
    )
    .$dynamic();
}

export type CheckListRow = Awaited<
  ReturnType<ReturnType<typeof checkListQuery>['execute']>
>[number];
