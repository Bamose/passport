import { z } from '@hono/zod-openapi';

export const errorResponseSchema = z.object({
  error: z.string(),
  issues: z.array(z.unknown()).optional(),
});

export function errorResponse(description: string) {
  return {
    content: { 'application/json': { schema: errorResponseSchema } },
    description,
  };
}
