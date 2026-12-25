import { createRoute, OpenAPIHono } from '@hono/zod-openapi';
import { errorResponse } from '@/lib/error-response';
import { requireDatabase } from '@/middlewares/require-database';
import { idParamSchema } from '@/routes/shared/management.schema';
import type { AppContext } from '@/types/context';
import { listKiosksHandler } from './handler/list-kiosks';
import { reportKioskHandler } from './handler/report-kiosk';
import { updateKioskHandler } from './handler/update-kiosk';
import {
  kioskListSchema,
  kioskOrdersSchema,
  kioskReportSchema,
  kioskSchema,
  updateKioskSchema,
} from './kiosks.schema';

export const listKiosksRoute = createRoute({
  method: 'get',
  path: '/',
  tags: ['Kiosks'],
  summary: 'List kiosk phones with their lock state',
  responses: {
    200: {
      content: { 'application/json': { schema: kioskListSchema } },
      description: 'Kiosk phones, last seen first',
    },
    503: errorResponse('Database not configured'),
  },
});

export const updateKioskRoute = createRoute({
  method: 'patch',
  path: '/{id}',
  tags: ['Kiosks'],
  summary: 'Set the lock, the exit PIN or the allowed area',
  description:
    'The id is the device id. Send area null to remove it. The phone applies the change the next time it reports. Only a salted slow hash of the PIN is stored, and it is never returned here.',
  request: {
    params: idParamSchema,
    body: {
      content: { 'application/json': { schema: updateKioskSchema } },
      required: true,
    },
  },
  responses: {
    200: {
      content: { 'application/json': { schema: kioskSchema } },
      description: 'Updated',
    },
    400: errorResponse('Invalid change'),
    404: errorResponse('Not found'),
    409: errorResponse('Device revoked'),
    503: errorResponse('Database not configured'),
  },
});

export const reportKioskRoute = createRoute({
  method: 'post',
  path: '/report',
  tags: ['Kiosks'],
  summary: 'Report the lock state and receive the console settings',
  description:
    'For kiosk phones only: the request must be signed with the device key. The PIN hash is sent only while the phone has a different one.',
  request: {
    body: {
      content: { 'application/json': { schema: kioskReportSchema } },
      required: true,
    },
  },
  responses: {
    200: {
      content: { 'application/json': { schema: kioskOrdersSchema } },
      description: 'Settings to apply',
    },
    400: errorResponse('Invalid report'),
    401: errorResponse('Invalid device signature'),
    403: errorResponse('Unsigned request or revoked device'),
    503: errorResponse('Database not configured'),
  },
});

const kiosksRoutes = new OpenAPIHono<AppContext>();

kiosksRoutes.use('*', requireDatabase);
kiosksRoutes.openapi(listKiosksRoute, listKiosksHandler);
kiosksRoutes.openapi(reportKioskRoute, reportKioskHandler);
kiosksRoutes.openapi(updateKioskRoute, updateKioskHandler);

export default kiosksRoutes;
