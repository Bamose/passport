import type { Light } from '@photo-check/contracts';

export const lightDotClass: Record<Light, string> = {
  green: 'bg-success',
  amber: 'bg-warning',
  red: 'bg-danger',
  grey: 'bg-muted',
};

export const lightTextClass: Record<Light, string> = {
  green: 'text-success',
  amber: 'text-warning',
  red: 'text-danger',
  grey: 'text-muted',
};
