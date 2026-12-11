import { eq, sql } from 'drizzle-orm';

import { dbAdmin } from '@/db';
import { devicesInPhotoCheck } from '@/db/schema';
import type { UpdateDevice } from '../devices.schema';

export type UpdateDeviceResult = 'updated' | 'notFound' | 'revoked';

export const updateDevice = async (
  id: string,
  { label, status }: UpdateDevice,
): Promise<UpdateDeviceResult> =>
  await dbAdmin((db) =>
    db.transaction(async (tx) => {
      const [device] = await tx
        .select({ status: devicesInPhotoCheck.status })
        .from(devicesInPhotoCheck)
        .where(eq(devicesInPhotoCheck.id, id))
        .for('update');
      if (!device) {
        return 'notFound';
      }
      if (device.status === 'revoked') {
        return 'revoked';
      }
      await tx
        .update(devicesInPhotoCheck)
        .set({
          status,
          revokedAt: status === 'revoked' ? sql`now()` : undefined,
          updatedAt: sql`now()`,
          meta: label
            ? sql`${devicesInPhotoCheck.meta} || ${JSON.stringify({ label })}::jsonb`
            : undefined,
        })
        .where(eq(devicesInPhotoCheck.id, id));
      return 'updated';
    }),
  );
