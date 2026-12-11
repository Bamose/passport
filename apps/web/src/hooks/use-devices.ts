import { $api, defaultEntityQueryOptions } from '@/lib/hooks';
import { invalidatePath } from '@/lib/invalidate';

export function useDevices() {
  return $api.useQuery('get', '/api/devices', {}, defaultEntityQueryOptions);
}

export function useUpdateDevice() {
  return $api.useMutation('patch', '/api/devices/{id}', {
    onSuccess: () => invalidatePath('/api/devices'),
  });
}
