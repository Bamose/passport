import { metaValue } from './meta-value';

export const userName = (user: { subject: string; meta: unknown } | null) =>
  user ? metaValue(user.meta, 'displayName', user.subject) : null;
