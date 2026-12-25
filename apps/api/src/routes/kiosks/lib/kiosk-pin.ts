import { pbkdf2, randomBytes } from 'node:crypto';
import { promisify } from 'node:util';

const PIN_ITERATIONS = 210_000;
const SALT_BYTES = 16;
const HASH_BYTES = 32;
const derive = promisify(pbkdf2);

export function isSimplePin(pin: string) {
  const digits = [...pin].map(Number);
  const steps = new Set(
    digits.slice(1).map((digit, index) => digit - (digits[index] ?? 0)),
  );
  return steps.size === 1 && [...steps].every((step) => Math.abs(step) <= 1);
}

export async function hashPin(pin: string, salt = randomBytes(SALT_BYTES)) {
  const hash = await derive(pin, salt, PIN_ITERATIONS, HASH_BYTES, 'sha256');
  return {
    pinSalt: salt.toString('base64'),
    pinHash: hash.toString('base64'),
    pinIterations: PIN_ITERATIONS,
  };
}
