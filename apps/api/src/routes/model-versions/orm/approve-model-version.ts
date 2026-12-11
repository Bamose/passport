import { eq, sql } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { modelVersionsInPhotoCheck } from '@/db/schema';
import type { ApprovalResult } from '@/routes/shared/approval-result';
import { findApproverId } from '@/routes/shared/find-approver-id';

export const approveModelVersion = async (
  id: string,
): Promise<ApprovalResult> =>
  await dbAdmin((db) =>
    db.transaction(async (tx) => {
      const [row] = await tx
        .select({
          simulated: modelVersionsInPhotoCheck.simulated,
          approvedAt: modelVersionsInPhotoCheck.approvedAt,
        })
        .from(modelVersionsInPhotoCheck)
        .where(eq(modelVersionsInPhotoCheck.id, id))
        .for('update');
      if (!row) {
        return 'notFound';
      }
      if (row.approvedAt) {
        return 'alreadyApproved';
      }
      if (row.simulated) {
        return 'simulated';
      }
      await tx
        .update(modelVersionsInPhotoCheck)
        .set({
          approvedBy: await findApproverId(tx),
          approvedAt: sql`now()`,
          updatedAt: sql`now()`,
        })
        .where(eq(modelVersionsInPhotoCheck.id, id));
      return 'approved';
    }),
  );
