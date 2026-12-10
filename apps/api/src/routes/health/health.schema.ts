import { z } from '@hono/zod-openapi';

export const healthResponseSchema = z.object({
  status: z.enum(['ok', 'degraded']),
  database: z.enum(['connected', 'not_configured', 'unreachable']),
});
