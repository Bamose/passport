import sharp from 'sharp';
import { toPlanarBgr } from './planar';
import { type RgbImage, rawInput } from './rgb-image';
import { runModel } from './sessions';
import { decodeYunet, type Face } from './yunet-decode';

const SIZE = 640;

export async function detectFace(image: RgbImage): Promise<Face | null> {
  const ratio = Math.min(SIZE / image.width, SIZE / image.height);
  const width = Math.max(1, Math.round(image.width * ratio));
  const height = Math.max(1, Math.round(image.height * ratio));
  const resized = await sharp(image.data, rawInput(image))
    .resize(width, height, { fit: 'fill' })
    .raw()
    .toBuffer();
  const outputs = await runModel(
    'detector',
    toPlanarBgr(resized, width, height, SIZE),
    [1, 3, SIZE, SIZE],
  );
  const read = (name: string) => outputs[name]?.data as Float32Array;
  return decodeYunet(read, SIZE, ratio);
}
