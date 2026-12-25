import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import type { listKiosksRoute } from '../kiosks.route';
import { listKiosks } from '../orm/list-kiosks';

export const listKiosksHandler: RouteHandler<
  typeof listKiosksRoute,
  AppContext
> = async (c) => c.json({ items: await listKiosks() }, 200);
