export const EMPTY_VALUE = '—';

export function formatPercent(part: number, total: number) {
  if (total === 0) {
    return EMPTY_VALUE;
  }
  return `${((part / total) * 100).toFixed(1)}%`;
}

export function formatSeconds(ms: number | null) {
  if (ms === null) {
    return EMPTY_VALUE;
  }
  return (ms / 1000).toFixed(1);
}
