import { useMutation } from '@tanstack/react-query';
import { scanMrz } from '@/services/mrz-scanner';

export function useMrzScan() {
  return useMutation({ mutationFn: scanMrz, retry: false });
}
