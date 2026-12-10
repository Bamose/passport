import type { ImagePayload } from '@photo-check/contracts';
import sharp from 'sharp';
import { env } from '@/lib/env';
import { UnreadableImageError } from './errors';
import { decodeJp2 } from './jp2';

if (env.faceThreads > 0) {
  sharp.concurrency(env.faceThreads);
}

export type RgbImage = { data: Uint8Array; width: number; height: number };

const MAX_SIDE = 1280;

export const rawInput = (image: RgbImage) => ({
  raw: { width: image.width, height: image.height, channels: 3 as const },
});

async function decodeRaster(bytes: Buffer): Promise<RgbImage> {
  const { data, info } = await sharp(bytes)
    .rotate()
    .resize(MAX_SIDE, MAX_SIDE, { fit: 'inside', withoutEnlargement: true })
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer({ resolveWithObject: true })
    .catch(() => {
      throw new UnreadableImageError('A photo could not be decoded.');
    });
  return { data, width: info.width, height: info.height };
}

export function decodeImage(payload: ImagePayload): Promise<RgbImage> {
  const bytes = Buffer.from(payload.base64, 'base64');
  return payload.mimeType === 'image/jp2'
    ? decodeJp2(bytes)
    : decodeRaster(bytes);
}

export async function toJpegBase64(image: RgbImage) {
  const jpeg = await sharp(image.data, rawInput(image))
    .jpeg({ quality: 90 })
    .toBuffer();
  return jpeg.toString('base64');
}
