import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import type { listChecksRoute } from '../checks.route';
import { listChecks } from '../orm/list-checks';

export const listChecksHandler: RouteHandler<
  typeof listChecksRoute,
  AppContext
> = async (c) => c.json(await listChecks(c.req.valid('query')), 200);
