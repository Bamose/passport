import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import { createUser } from '../orm/create-user';
import { listUsers } from '../orm/list-users';
import type { createUserRoute } from '../users.route';

export const createUserHandler: RouteHandler<
  typeof createUserRoute,
  AppContext
> = async (c) => {
  const id = await createUser(c.req.valid('json'));
  if (!id) {
    return c.json({ error: 'A user with this sign-in name exists' }, 409);
  }
  const [user] = await listUsers(id);
  if (!user) {
    throw new Error('Created user not found');
  }
  return c.json(user, 201);
};
