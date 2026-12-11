import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import { listUsers } from '../orm/list-users';
import { updateUser } from '../orm/update-user';
import type { updateUserRoute } from '../users.route';

const conflicts = {
  revoked: 'Revoked users cannot be changed',
  system: 'System accounts keep their status and roles',
} as const;

export const updateUserHandler: RouteHandler<
  typeof updateUserRoute,
  AppContext
> = async (c) => {
  const { id } = c.req.valid('param');
  const result = await updateUser(id, c.req.valid('json'));
  if (result === 'notFound') {
    return c.json({ error: 'User not found' }, 404);
  }
  if (result !== 'updated') {
    return c.json({ error: conflicts[result] }, 409);
  }
  const [user] = await listUsers(id);
  if (!user) {
    throw new Error('Updated user not found');
  }
  return c.json(user, 200);
};
