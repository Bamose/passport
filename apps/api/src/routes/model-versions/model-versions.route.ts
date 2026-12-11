import { createRoute, OpenAPIHono } from '@hono/zod-openapi';

import { errorResponse } from '@/lib/error-response';
import { requireDatabase } from '@/middlewares/require-database';
import { approvalErrorResponses } from '@/routes/shared/approval-responses';
import { idParamSchema } from '@/routes/shared/management.schema';
import type { AppContext } from '@/types/context';
import { approveModelVersionHandler } from './handler/approve-model-version';
import { listModelVersionsHandler } from './handler/list-model-versions';
import {
  modelVersionListSchema,
  modelVersionSchema,
} from './model-versions.schema';

export const listModelVersionsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Configuration'],
  summary: 'List registered face engine model versions',
  responses: {
    200: {
      content: { 'application/json': { schema: modelVersionListSchema } },
      description: 'Model versions, newest first',
    },
    503: errorResponse('Database not configured'),
  },
});

export const approveModelVersionRoute = createRoute({
  method: 'post',
  path: '/{id}/approve',
  tags: ['Configuration'],
  summary: 'Approve an evaluated model version',
  description: 'Simulated model versions can never be approved.',
  request: { params: idParamSchema },
  responses: {
    200: {
      content: { 'application/json': { schema: modelVersionSchema } },
      description: 'Approved',
    },
    ...approvalErrorResponses,
  },
});

const modelVersionsRoutes = new OpenAPIHono<AppContext>();

modelVersionsRoutes.use('*', requireDatabase);
modelVersionsRoutes.openapi(listModelVersionsRoute, listModelVersionsHandler);
modelVersionsRoutes.openapi(
  approveModelVersionRoute,
  approveModelVersionHandler,
);

export default modelVersionsRoutes;
