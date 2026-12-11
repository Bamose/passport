import { eq, sql } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { usersInPhotoCheck } from '@/db/schema';
import { findApproverId } from '@/routes/shared/find-approver-id';
import { isSystemUser } from '../lib/is-system-user';
import type { UpdateUser } from '../users.schema';
import { syncRoles } from './sync-roles';

export type UpdateUserResult = 'updated' | 'notFound' | 'revoked' | 'system';

const blocked = (
  user: { status: string; identityProvider: string; subject: string },
  changesAccess: boolean,
): UpdateUserResult | null => {
  if (user.status === 'revoked') {
    return 'revoked';
  }
  return isSystemUser(user) && changesAccess ? 'system' : null;
};

export const updateUser = async (
  id: string,
  { displayName, status, roles }: UpdateUser,
): Promise<UpdateUserResult> =>
  await dbAdmin((db) =>
    db.transaction(async (tx) => {
      const [user] = await tx
        .select()
        .from(usersInPhotoCheck)
        .where(eq(usersInPhotoCheck.id, id))
        .for('update');
      if (!user) {
        return 'notFound';
      }
      const refusal = blocked(user, Boolean(status || roles));
      if (refusal) {
        return refusal;
      }
      await tx
        .update(usersInPhotoCheck)
        .set({
          status,
          updatedAt: sql`now()`,
          meta: displayName
            ? sql`${usersInPhotoCheck.meta} || ${JSON.stringify({ displayName })}::jsonb`
            : undefined,
        })
        .where(eq(usersInPhotoCheck.id, id));
      if (roles) {
        await syncRoles(tx, id, roles, await findApproverId(tx));
      }
      return 'updated';
    }),
  );
