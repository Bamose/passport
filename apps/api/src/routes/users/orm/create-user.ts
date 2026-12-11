import { DEMO_IDENTITY_PROVIDER } from '@/constants/pilot-references';
import { dbAdmin } from '@/db';
import { usersInPhotoCheck } from '@/db/schema';
import { findApproverId } from '@/routes/shared/find-approver-id';
import type { CreateUser } from '../users.schema';
import { syncRoles } from './sync-roles';

export const createUser = async ({ subject, displayName, roles }: CreateUser) =>
  await dbAdmin((db) =>
    db.transaction(async (tx) => {
      const grantedBy = await findApproverId(tx);
      const [user] = await tx
        .insert(usersInPhotoCheck)
        .values({
          identityProvider: DEMO_IDENTITY_PROVIDER,
          subject,
          status: 'active',
          meta: { displayName },
        })
        .onConflictDoNothing()
        .returning({ id: usersInPhotoCheck.id });
      if (!user) {
        return null;
      }
      await syncRoles(tx, user.id, roles, grantedBy);
      return user.id;
    }),
  );
