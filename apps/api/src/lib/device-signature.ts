import {
  createHash,
  createPublicKey,
  type KeyObject,
  verify,
} from 'node:crypto';

export const DEVICE_ID_HEADER = 'x-device-id';
export const DEVICE_TIME_HEADER = 'x-device-time';
export const DEVICE_SIGNATURE_HEADER = 'x-device-signature';
export const SIGNATURE_WINDOW_MS = 5 * 60 * 1000;

type SignedRequest = {
  method: string;
  path: string;
  time: string;
  body: Uint8Array;
  signature: string;
};

export function readDeviceKey(spki: string): KeyObject | null {
  try {
    const key = createPublicKey({
      key: Buffer.from(spki, 'base64'),
      format: 'der',
      type: 'spki',
    });
    return key.asymmetricKeyDetails?.namedCurve === 'prime256v1' ? key : null;
  } catch {
    return null;
  }
}

export const isFresh = (time: string, now: number) =>
  Math.abs(now - Number(time)) <= SIGNATURE_WINDOW_MS;

export const signedMessage = (request: Omit<SignedRequest, 'signature'>) =>
  [
    request.method,
    request.path,
    request.time,
    createHash('sha256').update(request.body).digest('hex'),
  ].join('\n');

export function signatureMatches(spki: string, request: SignedRequest) {
  const key = readDeviceKey(spki);
  return (
    key !== null &&
    verify(
      'sha256',
      Buffer.from(signedMessage(request)),
      key,
      Buffer.from(request.signature, 'base64'),
    )
  );
}
