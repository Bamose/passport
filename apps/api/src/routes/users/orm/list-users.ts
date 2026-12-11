import { and, asc, eq, isNull } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { userRolesInPhotoCheck, usersInPhotoCheck } from '@/db/schema';
import { checkStatsBy } from '@/routes/shared/check-stats';
import { metaValue } from '@/routes/shared/meta-value';
import { isSystemUser } from '../lib/is-system-user';
import type { UserRole } from '../users.schema';

export const listUsers = async (id?: string) =>
  await dbAdmin(async (db) => {
    const stats = checkStatsBy(db, 'operatorId');
    const [rows, roles] = await Promise.all([
      db
        .select({
          user: usersInPhotoCheck,
          checkCount: stats.checkCount,
          lastCheckAt: stats.lastCheckAt,
        })
        .from(usersInPhotoCheck)
        .leftJoin(stats, eq(stats.key, usersInPhotoCheck.id))
        .where(id ? eq(usersInPhotoCheck.id, id) : undefined)
        .orderBy(asc(usersInPhotoCheck.createdAt)),
      db
        .select({
          userId: userRolesInPhotoCheck.userId,
          role: userRolesInPhotoCheck.role,
        })
        .from(userRolesInPhotoCheck)
        .where(
          and(
            isNull(userRolesInPhotoCheck.revokedAt),
            id ? eq(userRolesInPhotoCheck.userId, id) : undefined,
          ),
        ),
    ]);
    return rows.map(({ user, checkCount, lastCheckAt }) => ({
      id: user.id,
      subject: user.subject,
      displayName: metaValue(user.meta, 'displayName', user.subject),
      status: user.status as 'active' | 'suspended' | 'revoked',
      roles: roles
        .filter((row) => row.userId === user.id)
        .map((row) => row.role as UserRole),
      system: isSystemUser(user),
      simulated: metaValue(user.meta, 'simulated', false),
      checkCount: checkCount ?? 0,
      lastCheckAt: lastCheckAt ?? null,
      createdAt: user.createdAt,
    }));
  });
