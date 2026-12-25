import { dbAdmin } from '@/db';
import { findDevice } from './find-device';

export const getDevice = async (id: string) =>
  await dbAdmin((db) => findDevice(db, id));
