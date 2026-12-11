import { eq } from 'drizzle-orm';

import type { Database } from '@/db';
import { userRolesInPhotoCheck, usersInPhotoCheck } from '@/db/schema';

export async function cleanupUser(db: Database, subject: string) {
  await db.transaction(async (tx) => {
    const [user] = await tx
      .select({ id: usersInPhotoCheck.id })
      .from(usersInPhotoCheck)
      .where(eq(usersInPhotoCheck.subject, subject));
    if (!user) {
      return;
    }
    await tx
      .delete(userRolesInPhotoCheck)
      .where(eq(userRolesInPhotoCheck.userId, user.id));
    await tx.delete(usersInPhotoCheck).where(eq(usersInPhotoCheck.id, user.id));
  });
}
