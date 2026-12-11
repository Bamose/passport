import { and, eq, isNotNull, isNull, notInArray, sql } from 'drizzle-orm';

import type { Transaction } from '@/db';
import { userRolesInPhotoCheck } from '@/db/schema';
import type { UserRole } from '../users.schema';

export async function syncRoles(
  tx: Transaction,
  userId: string,
  roles: UserRole[],
  grantedBy: string,
) {
  await tx
    .insert(userRolesInPhotoCheck)
    .values(roles.map((role) => ({ userId, role, grantedBy })))
    .onConflictDoUpdate({
      target: [userRolesInPhotoCheck.userId, userRolesInPhotoCheck.role],
      set: { grantedBy, grantedAt: sql`now()`, revokedAt: null },
      setWhere: isNotNull(userRolesInPhotoCheck.revokedAt),
    });
  await tx
    .update(userRolesInPhotoCheck)
    .set({ revokedAt: sql`now()`, updatedAt: sql`now()` })
    .where(
      and(
        eq(userRolesInPhotoCheck.userId, userId),
        isNull(userRolesInPhotoCheck.revokedAt),
        notInArray(userRolesInPhotoCheck.role, roles),
      ),
    );
}
