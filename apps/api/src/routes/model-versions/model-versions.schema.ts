import { z } from '@hono/zod-openapi';

import { approvalSchema } from '@/routes/shared/management.schema';

export const modelVersionSchema = approvalSchema
  .extend({
    id: z.uuid(),
    modelName: z.string(),
    version: z.string(),
    purpose: z.enum(['face_match', 'liveness', 'morph', 'quality']),
    artifactSha256: z.string(),
    simulated: z.boolean(),
    createdAt: z.string(),
  })
  .openapi('ModelVersion');

export const modelVersionListSchema = z
  .object({ items: z.array(modelVersionSchema) })
  .openapi('ModelVersionList');
