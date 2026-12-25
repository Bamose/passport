import { createRoute, OpenAPIHono } from '@hono/zod-openapi';
import { deviceSchema, enrollDeviceSchema } from '@photo-check/contracts';
import { errorResponse } from '@/lib/error-response';
import { requireDatabase } from '@/middlewares/require-database';
import { idParamSchema } from '@/routes/shared/management.schema';
import type { AppContext } from '@/types/context';
import {
  deviceListItemSchema,
  deviceListSchema,
  updateDeviceSchema,
} from './devices.schema';
import { enrollDeviceHandler } from './handler/enroll-device';
import { listDevicesHandler } from './handler/list-devices';
import { updateDeviceHandler } from './handler/update-device';

export const enrollDeviceRoute = createRoute({
  method: 'post',
  path: '/',
  tags: ['Demonstration'],
  summary: 'Enrol a demonstration device',
  description:
    'Demonstration only: self-enrolment without approval. Returns 403 in production. A publicKey (P-256, SPKI, base64) is kept from the first request that sends one; later checks from that device must be signed with it.',
  request: {
    body: {
      content: { 'application/json': { schema: enrollDeviceSchema } },
      required: true,
    },
  },
  responses: {
    200: {
      content: { 'application/json': { schema: deviceSchema } },
      description: 'Device and its current status',
    },
    400: errorResponse('Invalid public key'),
    403: errorResponse('Disabled in production'),
    409: errorResponse('Device already has a different key'),
    503: errorResponse('Database not configured'),
  },
});

export const listDevicesRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Devices'],
  summary: 'List devices with check counts',
  responses: {
    200: {
      content: { 'application/json': { schema: deviceListSchema } },
      description: 'Devices, newest enrolment first',
    },
    503: errorResponse('Database not configured'),
  },
});

export const updateDeviceRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Devices'],
  summary: 'Label, activate, suspend or revoke a device',
  description:
    'Suspended and revoked devices cannot record checks. Revocation is final.',
  request: {
    params: idParamSchema,
    body: {
      content: { 'application/json': { schema: updateDeviceSchema } },
      required: true,
    },
  },
  responses: {
    200: {
      content: { 'application/json': { schema: deviceListItemSchema } },
      description: 'Updated',
    },
    400: errorResponse('Invalid change'),
    404: errorResponse('Not found'),
    409: errorResponse('Device revoked'),
    503: errorResponse('Database not configured'),
  },
});

const devicesRoutes = new OpenAPIHono<AppContext>();

devicesRoutes.use('*', requireDatabase);
devicesRoutes.openapi(enrollDeviceRoute, enrollDeviceHandler);
devicesRoutes.openapi(listDevicesRoute, listDevicesHandler);
devicesRoutes.openapi(updateDeviceRoute, updateDeviceHandler);

export default devicesRoutes;
