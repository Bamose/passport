import { createRoute, OpenAPIHono } from '@hono/zod-openapi';

import { errorResponse } from '@/lib/error-response';
import { requireDatabase } from '@/middlewares/require-database';
import { approvalErrorResponses } from '@/routes/shared/approval-responses';
import { idParamSchema } from '@/routes/shared/management.schema';
import type { AppContext } from '@/types/context';
import { approvePolicyVersionHandler } from './handler/approve-policy-version';
import { listPolicyVersionsHandler } from './handler/list-policy-versions';
import {
  policyVersionListSchema,
  policyVersionSchema,
} from './policy-versions.schema';

export const listPolicyVersionsRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Configuration'],
  summary: 'List policy versions and thresholds',
  responses: {
    200: {
      content: { 'application/json': { schema: policyVersionListSchema } },
      description: 'Newest first',
    },
    503: errorResponse('Database not configured'),
  },
});

export const approvePolicyVersionRoute = createRoute({
  method: 'post',
  path: '/{id}/approve',
  tags: ['Configuration'],
  summary: 'Approve a policy version',
  description: 'Simulated versions can never be approved.',
  request: { params: idParamSchema },
  responses: {
    200: {
      content: { 'application/json': { schema: policyVersionSchema } },
      description: 'Approved',
    },
    ...approvalErrorResponses,
  },
});

const policyVersionsRoutes = new OpenAPIHono<AppContext>();

policyVersionsRoutes.use('*', requireDatabase);
policyVersionsRoutes.openapi(
  listPolicyVersionsRoute,
  listPolicyVersionsHandler,
);
policyVersionsRoutes.openapi(
  approvePolicyVersionRoute,
  approvePolicyVersionHandler,
);

export default policyVersionsRoutes;
