import type { RouteHandler } from '@hono/zod-openapi';

import type { AppContext } from '@/types/context';
import type { listAuditEventsRoute } from '../audit-events.route';
import { listAuditEvents } from '../orm/list-audit-events';

export const listAuditEventsHandler: RouteHandler<
  typeof listAuditEventsRoute,
  AppContext
> = async (c) => c.json(await listAuditEvents(c.req.valid('query')), 200);
