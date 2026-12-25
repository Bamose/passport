import { bodyLimit } from 'hono/body-limit';
import { every } from 'hono/combine';
import { createMiddleware } from 'hono/factory';
import { z } from 'zod';
import { isDatabaseConfigured } from '@/db';
import {
  DEVICE_ID_HEADER,
  DEVICE_SIGNATURE_HEADER,
  DEVICE_TIME_HEADER,
  isFresh,
  signatureMatches,
} from '@/lib/device-signature';
import { getDevice } from '@/routes/shared/get-device';
import type { AppContext } from '@/types/context';

const MAX_RECORD_BYTES = 64 * 1024;

const checkSignature = createMiddleware<AppContext>(async (c, next) => {
  const signature = c.req.header(DEVICE_SIGNATURE_HEADER);
  if (!(signature && isDatabaseConfigured())) {
    return await next();
  }
  const id = z.uuid().safeParse(c.req.header(DEVICE_ID_HEADER));
  const time = c.req.header(DEVICE_TIME_HEADER) ?? '';
  const serverTime = Date.now();
  if (!isFresh(time, serverTime)) {
    return c.json({ error: 'The device clock is wrong', serverTime }, 401);
  }
  const device = id.success ? await getDevice(id.data) : null;
  const body = new Uint8Array(await c.req.arrayBuffer());
  const { method, path } = c.req;
  if (
    !(
      device?.publicKey &&
      signatureMatches(device.publicKey, {
        method,
        path,
        time,
        body,
        signature,
      })
    )
  ) {
    return c.json({ error: 'Invalid device signature' }, 401);
  }
  c.set('signedDeviceId', device.id);
  await next();
});

export const deviceSignatureMiddleware = every(
  bodyLimit({ maxSize: MAX_RECORD_BYTES }),
  checkSignature,
);
