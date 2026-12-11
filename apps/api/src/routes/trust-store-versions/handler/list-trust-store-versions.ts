import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import { listTrustStoreVersions } from '../orm/list-trust-store-versions';
import type { listTrustStoreVersionsRoute } from '../trust-store-versions.route';

export const listTrustStoreVersionsHandler: RouteHandler<
  typeof listTrustStoreVersionsRoute,
  AppContext
> = async (c) => c.json({ items: await listTrustStoreVersions() }, 200);
