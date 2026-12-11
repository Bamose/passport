import { $api, defaultEntityQueryOptions } from '@/lib/hooks';
import { invalidatePath } from '@/lib/invalidate';

const onSuccess = () => invalidatePath('/api/users');

export function useUsers() {
  return $api.useQuery('get', '/api/users', {}, defaultEntityQueryOptions);
}

export function useCreateUser() {
  return $api.useMutation('post', '/api/users', { onSuccess });
}

export function useUpdateUser() {
  return $api.useMutation('patch', '/api/users/{id}', { onSuccess });
}
