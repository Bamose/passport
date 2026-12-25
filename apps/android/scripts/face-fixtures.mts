import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const [pagePath, chipPath, livePath] = process.argv.slice(2);
if (!(pagePath && chipPath && livePath)) {
  throw new Error('Usage: face-fixtures.ts <page.jpg> <chip.jpg> <live.jpg>');
}

const { onnxScore } = await import('@/lib/face-engine/onnx-engine');
const require = createRequire(join(process.cwd(), 'package.json'));
const sharp = require('sharp');
const openjpeg = await require('@cornerstonejs/codec-openjpeg')();
const out = join(import.meta.dirname, '../app/src/androidTest/assets/faces');

async function toJpeg2000(jpeg: Buffer) {
  const { data, info } = await sharp(jpeg)
    .resize(413, 531, { fit: 'inside' })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const encoder = new openjpeg.J2KEncoder();
  const { width, height } = info;
  encoder
    .getDecodedBuffer({
      width,
      height,
      bitsPerSample: 8,
      componentCount: 3,
      isSigned: false,
    })
    .set(data);
  encoder.setQuality(false, 20);
  encoder.encode();
  const bytes = Buffer.from(encoder.getEncodedBuffer());
  encoder.delete();
  return bytes;
}

const [page, chipJpeg, live] = await Promise.all(
  [pagePath, chipPath, livePath].map((path) => readFile(path)),
);
const chip = await toJpeg2000(chipJpeg);
const payload = (bytes: Buffer, mimeType: 'image/jpeg' | 'image/jp2') => ({
  base64: bytes.toString('base64'),
  mimeType,
});
const { scores } = await onnxScore({
  pagePhoto: payload(page, 'image/jpeg'),
  chipPortrait: payload(chip, 'image/jp2'),
  livePhoto: payload(live, 'image/jpeg'),
});

await mkdir(out, { recursive: true });
await Promise.all([
  writeFile(join(out, 'page.jpg'), page),
  writeFile(join(out, 'chip.j2k'), chip),
  writeFile(join(out, 'live.jpg'), live),
  writeFile(join(out, 'expected.json'), JSON.stringify(scores)),
]);
process.stdout.write(`${JSON.stringify(scores)}\n`);
