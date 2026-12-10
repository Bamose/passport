import type {
  CheckKind,
  ResultStatus,
  TrustStatus,
} from '@photo-check/contracts';

export const kindLabels: Record<CheckKind, string> = {
  printed_reference: 'Printed photo ↔ chip',
  reference_live: 'Traveller ↔ chip',
  printed_live: 'Printed photo ↔ traveller',
  quality: 'Image quality',
  liveness: 'Liveness',
  morph: 'Morph check',
};

export const kindOrder = Object.keys(kindLabels) as CheckKind[];

export const statusVariants = {
  passed: 'success',
  failed: 'destructive',
  unavailable: 'warning',
  not_checked: 'secondary',
} as const satisfies Record<ResultStatus, string>;

export const statusLabels: Record<ResultStatus, string> = {
  passed: 'Pass',
  failed: 'Fail',
  unavailable: 'Unavailable',
  not_checked: 'Not checked',
};

export const trustLabels: Record<TrustStatus, string> = {
  verified: 'Verified',
  unverified: 'Unverified',
  failed: 'Failed',
  not_checked: 'Not checked',
};
