import { queryClient } from './react-query';

export const invalidatePath = (path: string) =>
  queryClient.invalidateQueries({ queryKey: ['get', path] });
