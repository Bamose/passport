import { z } from '@hono/zod-openapi';

import { approvalSchema } from '@/routes/shared/management.schema';

export const policyVersionSchema = approvalSchema
  .extend({
    id: z.uuid(),
    version: z.string(),
    configSha256: z.string(),
    thresholds: z.record(z.string(), z.number()),
    active: z.boolean(),
    simulated: z.boolean(),
    createdAt: z.string(),
  })
  .openapi('PolicyVersion');

export const policyVersionListSchema = z
  .object({ items: z.array(policyVersionSchema) })
  .openapi('PolicyVersionList');
