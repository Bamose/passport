import { createRoute, OpenAPIHono } from '@hono/zod-openapi';

import { errorResponse } from '@/lib/error-response';
import { requireDatabase } from '@/middlewares/require-database';
import { approvalErrorResponses } from '@/routes/shared/approval-responses';
import { idParamSchema } from '@/routes/shared/management.schema';
import type { AppContext } from '@/types/context';
import { approveTrustStoreVersionHandler } from './handler/approve-trust-store-version';
import { listTrustStoreVersionsHandler } from './handler/list-trust-store-versions';
import {
  trustStoreVersionListSchema,
  trustStoreVersionSchema,
} from './trust-store-versions.schema';

export const listTrustStoreVersionsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Configuration'],
  summary: 'List CSCA trust store versions',
  responses: {
    200: {
      content: { 'application/json': { schema: trustStoreVersionListSchema } },
      description: 'Newest first',
    },
    503: errorResponse('Database not configured'),
  },
});

export const approveTrustStoreVersionRoute = createRoute({
  method: 'post',
  path: '/{id}/approve',
  tags: ['Configuration'],
  summary: 'Approve a trust store version',
  description: 'Simulated versions can never be approved.',
  request: { params: idParamSchema },
  responses: {
    200: {
      content: { 'application/json': { schema: trustStoreVersionSchema } },
      description: 'Approved',
    },
    ...approvalErrorResponses,
  },
});

const trustStoreVersionsRoutes = new OpenAPIHono<AppContext>();

trustStoreVersionsRoutes.use('*', requireDatabase);
trustStoreVersionsRoutes.openapi(
  listTrustStoreVersionsRoute,
  listTrustStoreVersionsHandler,
);
trustStoreVersionsRoutes.openapi(
  approveTrustStoreVersionRoute,
  approveTrustStoreVersionHandler,
);

export default trustStoreVersionsRoutes;
