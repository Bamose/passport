import TextRecognition from '@react-native-ml-kit/text-recognition';
import { NativeModules } from 'react-native';
import { env } from '@/lib/env';
import { type ParsedMrz, parseTd3 } from '@/lib/mrz';
import { extractMrz } from '@/lib/mrz-ocr';

const SPECIMEN_MRZ = [
  'P<ETHSPECIMEN<<ABEBE<KEBEDE<<<<<<<<<<<<<<<<<',
  'EP12345671ETH9003152M3003149<<<<<<<<<<<<<<00',
].join('\n');

export type MrzScan =
  | { status: 'read'; mrz: ParsedMrz }
  | { status: 'invalid'; mrz: ParsedMrz }
  | { status: 'not-found' };

export function isOcrAvailable() {
  return Boolean(NativeModules.TextRecognition);
}

async function recognizeText(uri: string) {
  const result = await TextRecognition.recognize(uri);
  return result.text;
}

async function readMrzText(uri: string) {
  if (isOcrAvailable()) {
    return extractMrz(await recognizeText(uri));
  }
  if (env.mockHardware) {
    return SPECIMEN_MRZ;
  }
  throw new Error('Text recognition is not available on this device.');
}

export async function scanMrz(uri: string): Promise<MrzScan> {
  const text = await readMrzText(uri);
  const mrz = text ? parseTd3(text) : null;
  if (!mrz) {
    return { status: 'not-found' };
  }
  return { status: mrz.valid ? 'read' : 'invalid', mrz };
}
