import { $api, defaultEntityQueryOptions } from '@/lib/hooks';
import { invalidatePath } from '@/lib/invalidate';

export function useModelVersions() {
  return $api.useQuery(
    'get',
    '/api/model-versions',
    {},
    defaultEntityQueryOptions,
  );
}

export function usePolicyVersions() {
  return $api.useQuery(
    'get',
    '/api/policy-versions',
    {},
    defaultEntityQueryOptions,
  );
}

export function useTrustStoreVersions() {
  return $api.useQuery(
    'get',
    '/api/trust-store-versions',
    {},
    defaultEntityQueryOptions,
  );
}

export function useApproveModelVersion() {
  return $api.useMutation('post', '/api/model-versions/{id}/approve', {
    onSuccess: () => invalidatePath('/api/model-versions'),
  });
}

export function useApprovePolicyVersion() {
  return $api.useMutation('post', '/api/policy-versions/{id}/approve', {
    onSuccess: () => invalidatePath('/api/policy-versions'),
  });
}

export function useApproveTrustStoreVersion() {
  return $api.useMutation('post', '/api/trust-store-versions/{id}/approve', {
    onSuccess: () => invalidatePath('/api/trust-store-versions'),
  });
}
