import { desc } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { checksInPhotoCheck } from '@/db/schema';
import { checkListQuery } from '../lib/check-list-query';
import { toCheckListItem } from '../lib/to-check-list-item';

export async function listChecks({
  limit,
  offset,
}: {
  limit: number;
  offset: number;
}) {
  return await dbAdmin(async (db) => {
    const [rows, total] = await Promise.all([
      checkListQuery(db)
        .orderBy(
          desc(checksInPhotoCheck.startedAt),
          desc(checksInPhotoCheck.id),
        )
        .limit(limit)
        .offset(offset),
      db.$count(checksInPhotoCheck),
    ]);
    return { items: rows.map(toCheckListItem), total };
  });
}
