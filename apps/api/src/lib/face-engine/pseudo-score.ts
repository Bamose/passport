import { createHash } from 'node:crypto';

export function pseudoScore(seed: string, low: number, high: number) {
  const digest = createHash('sha256').update(seed).digest();
  const unit = (digest.readUInt32BE(0) % 10_000) / 10_000;
  return Number((low + unit * (high - low)).toFixed(3));
}
