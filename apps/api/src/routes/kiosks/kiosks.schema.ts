import { z } from '@hono/zod-openapi';
import { deviceStatusSchema } from '@/routes/devices/devices.schema';
import { isSimplePin } from './lib/kiosk-pin';

const lockModeSchema = z.enum(['locked', 'pinned', 'off']);
const pinSourceSchema = z.enum(['phone', 'console']);
const countSchema = z.number().int().min(0).max(1_000_000);

export const kioskReportSchema = z
  .object({
    lockMode: lockModeSchema,
    deviceOwner: z.boolean(),
    escapeCount: countSchema,
    appliedPinVersion: countSchema,
    pinSource: pinSourceSchema,
    appVersion: z.string().trim().min(1).max(40),
  })
  .openapi('KioskReport');

export const kioskOrdersSchema = z
  .object({
    lockEnabled: z.boolean(),
    pin: z
      .object({
        version: z.number().int(),
        salt: z.string(),
        hash: z.string(),
        iterations: z.number().int(),
      })
      .nullable(),
  })
  .openapi('KioskOrders');

export const kioskSchema = z
  .object({
    deviceId: z.uuid(),
    label: z.string().nullable(),
    deviceStatus: deviceStatusSchema,
    lockEnabled: z.boolean(),
    lockMode: lockModeSchema,
    deviceOwner: z.boolean(),
    escapeCount: z.number().int(),
    pinSource: pinSourceSchema,
    pinPending: z.boolean(),
    pinSetAt: z.string().nullable(),
    appVersion: z.string(),
    lastSeenAt: z.string(),
  })
  .openapi('Kiosk');

export const kioskListSchema = z
  .object({ items: z.array(kioskSchema) })
  .openapi('KioskList');

export const updateKioskSchema = z
  .object({
    lockEnabled: z.boolean().optional(),
    pin: z
      .string()
      .regex(/^\d{6}$/, 'The PIN must be 6 digits')
      .refine((pin) => !isSimplePin(pin), 'This PIN is too easy to guess')
      .optional(),
  })
  .refine((value) => Object.values(value).some((v) => v !== undefined), {
    message: 'Nothing to update',
  })
  .openapi('UpdateKiosk');

export type KioskReport = z.infer<typeof kioskReportSchema>;
