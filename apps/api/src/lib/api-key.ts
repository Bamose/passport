import { timingSafeEqual } from 'node:crypto';

export const API_KEY_HEADER = 'x-api-key';

export const OPEN_PATHS = new Set([
  '/api/docs',
  '/api/openapi.json',
  '/api/health',
]);

export function keyMatches(given: string | undefined, expected: string) {
  const actual = Buffer.from(given ?? '');
  const wanted = Buffer.from(expected);
  return actual.length === wanted.length && timingSafeEqual(actual, wanted);
}
