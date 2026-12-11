import { z } from '@hono/zod-openapi';

export const deviceStatusSchema = z
  .enum(['pending', 'active', 'suspended', 'revoked'])
  .openapi('DeviceStatus');

export const deviceListItemSchema = z
  .object({
    id: z.uuid(),
    label: z.string().nullable(),
    status: deviceStatusSchema,
    simulated: z.boolean(),
    enrolledAt: z.string(),
    revokedAt: z.string().nullable(),
    checkCount: z.number().int(),
    lastCheckAt: z.string().nullable(),
  })
  .openapi('DeviceListItem');

export const deviceListSchema = z
  .object({ items: z.array(deviceListItemSchema) })
  .openapi('DeviceList');

export const updateDeviceSchema = z
  .object({
    label: z.string().trim().min(1).max(80).optional(),
    status: z.enum(['active', 'suspended', 'revoked']).optional(),
  })
  .refine((value) => Object.values(value).some((v) => v !== undefined), {
    message: 'Nothing to update',
  })
  .openapi('UpdateDevice');

export type UpdateDevice = z.infer<typeof updateDeviceSchema>;
