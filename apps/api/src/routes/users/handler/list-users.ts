import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import { listUsers } from '../orm/list-users';
import type { listUsersRoute } from '../users.route';

export const listUsersHandler: RouteHandler<
  typeof listUsersRoute,
  AppContext
> = async (c) => c.json({ items: await listUsers() }, 200);
