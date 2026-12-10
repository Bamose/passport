import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import type { getCheckRoute } from '../checks.route';
import { getCheck } from '../orm/get-check';

export const getCheckHandler: RouteHandler<
  typeof getCheckRoute,
  AppContext
> = async (c) => {
  const check = await getCheck(c.req.valid('param').id);
  if (!check) {
    return c.json({ error: 'Check not found' }, 404);
  }
  return c.json(check, 200);
};
