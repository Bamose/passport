import type { Kiosk } from './api-types';

export const lockLabels: Record<Kiosk['lockMode'], string> = {
  locked: 'Full lock',
  pinned: 'Basic lock',
  off: 'Not locked',
};

export function lockTone({ lockMode, lockEnabled }: Kiosk) {
  if (lockMode === 'locked') {
    return 'success' as const;
  }
  return lockMode === 'off' && lockEnabled ? 'destructive' : 'warning';
}

export function lockNote({ lockMode, lockEnabled }: Kiosk) {
  if (!lockEnabled) {
    return lockMode === 'off'
      ? 'Turned off here'
      : 'Unlocks when the phone connects';
  }
  if (lockMode === 'off') {
    return 'Should be locked';
  }
  return lockMode === 'pinned' ? 'Can be left without the PIN' : null;
}

export function pinText({ pinPending, pinSource }: Kiosk) {
  if (pinPending) {
    return 'New PIN waiting for the phone';
  }
  return pinSource === 'console' ? 'Set here' : 'Set on the phone';
}
