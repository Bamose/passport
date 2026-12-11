import { useSyncExternalStore } from 'react';
import { accessKey } from '@/lib/access-key';

export function useAccessKey() {
  return useSyncExternalStore(accessKey.subscribe, accessKey.get, () => null);
}
