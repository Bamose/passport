import { dbAdmin, isDatabaseConfigured } from '@/db';
import { policyVersionsInPhotoCheck } from '@/db/schema';

export async function pingDatabase() {
  if (!isDatabaseConfigured()) {
    return 'not_configured' as const;
  }
  try {
    await dbAdmin((db) => db.$count(policyVersionsInPhotoCheck));
    return 'connected' as const;
  } catch {
    return 'unreachable' as const;
  }
}
