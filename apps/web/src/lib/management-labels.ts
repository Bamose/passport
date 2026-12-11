import type {
  DeviceStatus,
  ModelVersion,
  UserRole,
  UserStatus,
} from './api-types';

export const roleLabels: Record<UserRole, string> = {
  officer: 'Officer',
  supervisor: 'Supervisor',
  administrator: 'Administrator',
  evaluator: 'Evaluator',
};

export const roleDescriptions: Record<UserRole, string> = {
  officer: 'Runs checks at the counter',
  supervisor: 'Reviews checks and reports',
  administrator: 'Manages users, devices and configuration',
  evaluator: 'Reads records for pilot evaluation',
};

export const ROLES = Object.keys(roleLabels) as UserRole[];

export const statusTone = {
  active: 'success',
  pending: 'warning',
  suspended: 'warning',
  revoked: 'destructive',
} as const satisfies Record<UserStatus | DeviceStatus, string>;

export const statusText: Record<UserStatus | DeviceStatus, string> = {
  active: 'Active',
  pending: 'Pending',
  suspended: 'Suspended',
  revoked: 'Revoked',
};

export const purposeLabels: Record<ModelVersion['purpose'], string> = {
  face_match: 'Face match',
  liveness: 'Liveness',
  morph: 'Morph detection',
  quality: 'Image quality',
};

export const thresholdLabels: Record<string, string> = {
  printedVsChip: 'Printed photo vs chip',
  chipVsLive: 'Chip vs traveller',
  printedVsLive: 'Printed photo vs traveller',
  liveness: 'Liveness',
  morph: 'Morph',
};
