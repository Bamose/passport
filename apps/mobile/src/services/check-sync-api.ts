import {
  type CreateCheck,
  createCheckResponseSchema,
  deviceSchema,
} from '@photo-check/contracts';
import { env } from '@/lib/env';
import { isMockEngine } from '@/lib/is-mock-engine';
import { ApiError, isTransientError, postJson } from '@/services/api-request';

export type SubmitOutcome =
  | { synced: true }
  | { synced: false; reason: 'simulation' | 'unavailable' | 'rejected' };

const enrolledDevices = new Set<string>();

async function ensureEnrolled(deviceId: string) {
  if (enrolledDevices.has(deviceId)) {
    return;
  }
  const device = deviceSchema.parse(
    await postJson('/api/devices', { deviceId }),
  );
  if (device.status !== 'active') {
    throw new ApiError('/api/devices', 403);
  }
  enrolledDevices.add(deviceId);
}

function isRejection(error: unknown) {
  return error instanceof ApiError && !isTransientError(error);
}

export async function submitCheck(check: CreateCheck): Promise<SubmitOutcome> {
  if (isMockEngine(check.engineVersion) && !env.demoAllowed) {
    return { synced: false, reason: 'simulation' };
  }
  try {
    await ensureEnrolled(check.deviceId);
    const saved = createCheckResponseSchema.parse(
      await postJson('/api/checks', check),
    );
    if (saved.clientId !== check.clientId) {
      throw new Error('Server acknowledged a different record.');
    }
    return { synced: true };
  } catch (error) {
    return {
      synced: false,
      reason: isRejection(error) ? 'rejected' : 'unavailable',
    };
  }
}
