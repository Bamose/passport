import {
  DEMO_ADMIN_SUBJECT,
  DEMO_IDENTITY_PROVIDER,
  DEMO_OFFICER_SUBJECT,
} from '@/constants/pilot-references';

const SYSTEM_SUBJECTS = new Set([DEMO_ADMIN_SUBJECT, DEMO_OFFICER_SUBJECT]);

export const isSystemUser = (user: {
  identityProvider: string;
  subject: string;
}) =>
  user.identityProvider === DEMO_IDENTITY_PROVIDER &&
  SYSTEM_SUBJECTS.has(user.subject);
