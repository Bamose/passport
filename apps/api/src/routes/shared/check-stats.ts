import { count, max } from 'drizzle-orm';

import type { Database } from '@/db';
import { checksInPhotoCheck } from '@/db/schema';

export const checkStatsBy = (db: Database, column: 'deviceId' | 'operatorId') =>
  db
    .select({
      key: checksInPhotoCheck[column],
      checkCount: count().as('check_count'),
      lastCheckAt: max(checksInPhotoCheck.startedAt).as('last_check_at'),
    })
    .from(checksInPhotoCheck)
    .groupBy(checksInPhotoCheck[column])
    .as(`${column}_stats`);
