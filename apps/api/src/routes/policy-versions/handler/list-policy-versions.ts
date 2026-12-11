import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import { listPolicyVersions } from '../orm/list-policy-versions';
import type { listPolicyVersionsRoute } from '../policy-versions.route';

export const listPolicyVersionsHandler: RouteHandler<
  typeof listPolicyVersionsRoute,
  AppContext
> = async (c) => c.json({ items: await listPolicyVersions() }, 200);
