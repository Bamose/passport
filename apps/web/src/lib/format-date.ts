import { EMPTY_VALUE } from './format';

const DATE_TIME = new Intl.DateTimeFormat(undefined, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

const DATE = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });

export const formatDateTime = (value: string | null | undefined) =>
  value ? DATE_TIME.format(new Date(value)) : EMPTY_VALUE;

export const formatDate = (value: string | null | undefined) =>
  value ? DATE.format(new Date(value)) : EMPTY_VALUE;

export const shortId = (id: string) => id.slice(0, 8);
