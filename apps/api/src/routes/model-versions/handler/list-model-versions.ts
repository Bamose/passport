import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import type { listModelVersionsRoute } from '../model-versions.route';
import { listModelVersions } from '../orm/list-model-versions';

export const listModelVersionsHandler: RouteHandler<
  typeof listModelVersionsRoute,
  AppContext
> = async (c) => c.json({ items: await listModelVersions() }, 200);
