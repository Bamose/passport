import { eq, sql } from 'drizzle-orm';

import type { Database } from '@/db';
import { devicesInPhotoCheck } from '@/db/schema';

export async function findDevice(db: Database, id: string) {
  const [device] = await db
    .select({
      id: devicesInPhotoCheck.id,
      status: devicesInPhotoCheck.status,
      publicKey: sql<
        string | null
      >`${devicesInPhotoCheck.meta} ->> 'publicKey'`,
    })
    .from(devicesInPhotoCheck)
    .where(eq(devicesInPhotoCheck.id, id));
  return device ?? null;
}
