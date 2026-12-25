import { $api, defaultEntityQueryOptions } from '@/lib/hooks';
import { invalidatePath } from '@/lib/invalidate';

export function useKiosks() {
  return $api.useQuery('get', '/api/kiosks', {}, defaultEntityQueryOptions);
}

export function useUpdateKiosk() {
  return $api.useMutation('patch', '/api/kiosks/{id}', {
    onSuccess: () => invalidatePath('/api/kiosks'),
  });
}
