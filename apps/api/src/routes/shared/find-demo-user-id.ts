import { and, eq } from 'drizzle-orm';

import { DEMO_IDENTITY_PROVIDER } from '@/constants/pilot-references';
import type { Database, Transaction } from '@/db';
import { usersInPhotoCheck } from '@/db/schema';

export async function findDemoUserId(
  db: Database | Transaction,
  subject: string,
) {
  const [user] = await db
    .select({ id: usersInPhotoCheck.id })
    .from(usersInPhotoCheck)
    .where(
      and(
        eq(usersInPhotoCheck.identityProvider, DEMO_IDENTITY_PROVIDER),
        eq(usersInPhotoCheck.subject, subject),
        eq(usersInPhotoCheck.status, 'active'),
      ),
    );
  return user?.id ?? null;
}
