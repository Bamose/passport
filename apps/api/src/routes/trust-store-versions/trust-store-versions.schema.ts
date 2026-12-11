import { z } from '@hono/zod-openapi';

import { approvalSchema } from '@/routes/shared/management.schema';

export const trustStoreVersionSchema = approvalSchema
  .extend({
    id: z.uuid(),
    version: z.string(),
    manifestSha256: z.string(),
    anchors: z.number().int(),
    validFrom: z.string(),
    validUntil: z.string().nullable(),
    active: z.boolean(),
    simulated: z.boolean(),
    createdAt: z.string(),
  })
  .openapi('TrustStoreVersion');

export const trustStoreVersionListSchema = z
  .object({ items: z.array(trustStoreVersionSchema) })
  .openapi('TrustStoreVersionList');
