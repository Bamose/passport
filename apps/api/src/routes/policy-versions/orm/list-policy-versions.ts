import { desc, eq } from 'drizzle-orm';

import { POLICY_VERSION } from '@/constants/pilot-references';
import { dbAdmin } from '@/db';
import { policyVersionsInPhotoCheck, usersInPhotoCheck } from '@/db/schema';
import { metaValue } from '@/routes/shared/meta-value';
import { userName } from '@/routes/shared/user-name';

export const listPolicyVersions = async (id?: string) =>
  await dbAdmin(async (db) => {
    const rows = await db
      .select({
        policy: policyVersionsInPhotoCheck,
        approver: {
          subject: usersInPhotoCheck.subject,
          meta: usersInPhotoCheck.meta,
        },
      })
      .from(policyVersionsInPhotoCheck)
      .leftJoin(
        usersInPhotoCheck,
        eq(usersInPhotoCheck.id, policyVersionsInPhotoCheck.approvedBy),
      )
      .where(id ? eq(policyVersionsInPhotoCheck.id, id) : undefined)
      .orderBy(desc(policyVersionsInPhotoCheck.createdAt));
    return rows.map(({ policy, approver }) => ({
      id: policy.id,
      version: policy.version,
      configSha256: policy.configSha256,
      thresholds: metaValue<Record<string, number>>(
        policy.meta,
        'thresholds',
        {},
      ),
      active: policy.version === POLICY_VERSION,
      simulated: metaValue(policy.meta, 'simulated', false),
      approvedAt: policy.approvedAt,
      approvedBy: userName(approver),
      createdAt: policy.createdAt,
    }));
  });
