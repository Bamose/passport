import { dbAdmin } from '@/db';
import { findDevice } from '@/routes/shared/find-device';

export const isDeviceActive = async (id: string) =>
  await dbAdmin(async (db) => (await findDevice(db, id))?.status === 'active');
