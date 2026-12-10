import factory, {
  type OpenJpegModule,
} from '@cornerstonejs/codec-openjpeg/decodewasmjs';
import { UnreadableImageError } from './errors';
import type { RgbImage } from './rgb-image';

let codec: Promise<OpenJpegModule> | null = null;

const silent = () => undefined;
const loadCodec = () => {
  codec ??= factory({ print: silent, printErr: silent });
  return codec;
};

function toRgb(raw: Uint8Array, pixels: number, components: number) {
  const data = new Uint8Array(pixels * 3);
  for (let i = 0; i < pixels; i++) {
    for (let c = 0; c < 3; c++) {
      data[i * 3 + c] = raw[i * components + (components >= 3 ? c : 0)] ?? 0;
    }
  }
  return data;
}

export async function decodeJp2(bytes: Uint8Array): Promise<RgbImage> {
  const { J2KDecoder } = await loadCodec();
  const decoder = new J2KDecoder();
  try {
    decoder.getEncodedBuffer(bytes.length).set(bytes);
    decoder.decode();
    const { width, height, componentCount, bitsPerSample } =
      decoder.getFrameInfo();
    if (bitsPerSample !== 8) {
      throw new UnreadableImageError('Unsupported chip portrait depth.');
    }
    const raw = decoder.getDecodedBuffer();
    return { data: toRgb(raw, width * height, componentCount), width, height };
  } catch (error) {
    if (error instanceof UnreadableImageError) {
      throw error;
    }
    throw new UnreadableImageError('The chip portrait could not be decoded.');
  } finally {
    decoder.delete();
  }
}
