import { z } from '@hono/zod-openapi';

export const idParamSchema = z.object({
  id: z.uuid().openapi({ param: { name: 'id', in: 'path' } }),
});

export const approvalSchema = z.object({
  approvedAt: z.string().nullable(),
  approvedBy: z.string().nullable(),
});

export const pageQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});
