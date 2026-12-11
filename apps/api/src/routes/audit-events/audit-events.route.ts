import { createRoute, OpenAPIHono } from '@hono/zod-openapi';

import { errorResponse } from '@/lib/error-response';
import { requireDatabase } from '@/middlewares/require-database';
import type { AppContext } from '@/types/context';
import {
  auditEventListSchema,
  listAuditEventsQuerySchema,
} from './audit-events.schema';
import { listAuditEventsHandler } from './handler/list-audit-events';

export const listAuditEventsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Audit'],
  summary: 'List audit events, newest first',
  description:
    'chainContinuous is false when the phone chain skips records the server has not received.',
  request: { query: listAuditEventsQuerySchema },
  responses: {
    200: {
      content: { 'application/json': { schema: auditEventListSchema } },
      description: 'Audit events',
    },
    503: errorResponse('Database not configured'),
  },
});

const auditEventsRoutes = new OpenAPIHono<AppContext>();

auditEventsRoutes.use('*', requireDatabase);
auditEventsRoutes.openapi(listAuditEventsRoute, listAuditEventsHandler);

export default auditEventsRoutes;
