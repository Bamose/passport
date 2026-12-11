import { desc, eq } from 'drizzle-orm';

import { TRUST_STORE_VERSION } from '@/constants/pilot-references';
import { dbAdmin } from '@/db';
import { trustStoreVersionsInPhotoCheck, usersInPhotoCheck } from '@/db/schema';
import { metaValue } from '@/routes/shared/meta-value';
import { userName } from '@/routes/shared/user-name';

export const listTrustStoreVersions = async (id?: string) =>
  await dbAdmin(async (db) => {
    const rows = await db
      .select({
        store: trustStoreVersionsInPhotoCheck,
        approver: {
          subject: usersInPhotoCheck.subject,
          meta: usersInPhotoCheck.meta,
        },
      })
      .from(trustStoreVersionsInPhotoCheck)
      .leftJoin(
        usersInPhotoCheck,
        eq(usersInPhotoCheck.id, trustStoreVersionsInPhotoCheck.approvedBy),
      )
      .where(id ? eq(trustStoreVersionsInPhotoCheck.id, id) : undefined)
      .orderBy(desc(trustStoreVersionsInPhotoCheck.createdAt));
    return rows.map(({ store, approver }) => ({
      id: store.id,
      version: store.version,
      manifestSha256: store.manifestSha256,
      anchors: metaValue(store.meta, 'anchors', 0),
      validFrom: store.validFrom,
      validUntil: store.validUntil,
      active: store.version === TRUST_STORE_VERSION,
      simulated: metaValue(store.meta, 'simulated', false),
      approvedAt: store.approvedAt,
      approvedBy: userName(approver),
      createdAt: store.createdAt,
    }));
  });
