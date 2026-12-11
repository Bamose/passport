import { z } from '@hono/zod-openapi';

import { pageQuerySchema } from '@/routes/shared/management.schema';

export const listAuditEventsQuerySchema = pageQuerySchema.extend({
  deviceId: z.uuid().optional(),
});

export const auditEventSchema = z
  .object({
    id: z.uuid(),
    deviceId: z.uuid(),
    sequenceNo: z.number().int(),
    eventType: z.string(),
    checkId: z.uuid().nullable(),
    actor: z.string(),
    occurredAt: z.string(),
    receivedAt: z.string(),
    eventHash: z.string(),
    chainContinuous: z.boolean(),
  })
  .openapi('AuditEvent');

export const auditEventListSchema = z
  .object({ items: z.array(auditEventSchema), total: z.number().int() })
  .openapi('AuditEventList');

export type ListAuditEventsQuery = z.infer<typeof listAuditEventsQuerySchema>;
