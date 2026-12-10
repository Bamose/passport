import type { RouteHandler } from '@hono/zod-openapi';
import type { AppContext } from '@/types/context';
import type { healthRoute } from '../health.route';
import { pingDatabase } from '../orm/ping-database';

export const healthHandler: RouteHandler<
  typeof healthRoute,
  AppContext
> = async (c) => {
  const database = await pingDatabase();
  const status = database === 'unreachable' ? 'degraded' : 'ok';
  return c.json({ status, database }, 200);
};
