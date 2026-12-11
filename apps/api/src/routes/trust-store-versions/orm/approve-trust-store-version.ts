import { eq, sql } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { trustStoreVersionsInPhotoCheck } from '@/db/schema';
import type { ApprovalResult } from '@/routes/shared/approval-result';
import { findApproverId } from '@/routes/shared/find-approver-id';
import { metaValue } from '@/routes/shared/meta-value';

export const approveTrustStoreVersion = async (
  id: string,
): Promise<ApprovalResult> =>
  await dbAdmin((db) =>
    db.transaction(async (tx) => {
      const [row] = await tx
        .select({
          meta: trustStoreVersionsInPhotoCheck.meta,
          approvedAt: trustStoreVersionsInPhotoCheck.approvedAt,
        })
        .from(trustStoreVersionsInPhotoCheck)
        .where(eq(trustStoreVersionsInPhotoCheck.id, id))
        .for('update');
      if (!row) {
        return 'notFound';
      }
      if (row.approvedAt) {
        return 'alreadyApproved';
      }
      if (metaValue(row.meta, 'simulated', false)) {
        return 'simulated';
      }
      await tx
        .update(trustStoreVersionsInPhotoCheck)
        .set({
          approvedBy: await findApproverId(tx),
          approvedAt: sql`now()`,
          updatedAt: sql`now()`,
        })
        .where(eq(trustStoreVersionsInPhotoCheck.id, id));
      return 'approved';
    }),
  );
