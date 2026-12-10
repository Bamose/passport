import { checkDigit } from './mrz';

const LINE = 44;
const TO_DIGIT: Record<string, string> = {
  O: '0',
  Q: '0',
  D: '0',
  I: '1',
  L: '1',
  Z: '2',
  S: '5',
  G: '6',
  B: '8',
};
const TO_LETTER: Record<string, string> = {
  '0': 'O',
  '1': 'I',
  '2': 'Z',
  '5': 'S',
  '6': 'G',
  '8': 'B',
};
const DIGIT_SPANS: [number, number][] = [
  [9, 10],
  [13, 20],
  [21, 28],
  [42, 44],
];
const LETTER_SPANS: [number, number][] = [[10, 13]];

function normalizeLine(raw: string) {
  return raw
    .toUpperCase()
    .replace(/«/g, '<<')
    .replace(/[‹([{]/g, '<')
    .replace(/\s+/g, '')
    .replace(/[^A-Z0-9<]/g, '<');
}

function fit(line: string) {
  if (line.length >= LINE) {
    return line.slice(0, LINE);
  }
  return line.length >= LINE - 4 ? line.padEnd(LINE, '<') : null;
}

function mapSpans(
  line: string,
  spans: [number, number][],
  map: Record<string, string>,
) {
  const chars = line.split('');
  for (const [start, end] of spans) {
    for (let i = start; i < end; i += 1) {
      const char = chars[i] ?? '';
      chars[i] = map[char] ?? char;
    }
  }
  return chars.join('');
}

function fixLine1(line: string) {
  const head = `P${line.slice(1, 2).replace(/[^A-Z<]/, '<')}`;
  const rest = line.slice(2).replace(/[0-9]/g, (d) => TO_LETTER[d] ?? '<');
  return head + rest.replace(/<K</g, '<<<');
}

function documentNumberVariants(field: string) {
  let variants = [''];
  for (const char of field) {
    const alt = TO_DIGIT[char] ?? TO_LETTER[char];
    variants = variants.flatMap((prefix) =>
      alt ? [prefix + char, prefix + alt] : [prefix + char],
    );
    if (variants.length > 64) {
      return [field];
    }
  }
  return variants;
}

function fixDocumentNumber(line: string) {
  const digit = line[9] ?? '';
  const match = documentNumberVariants(line.slice(0, 9)).find(
    (value) => String(checkDigit(value)) === digit,
  );
  return match ? match + line.slice(9) : line;
}

function fixLine2(line: string) {
  const digits = mapSpans(line, DIGIT_SPANS, TO_DIGIT);
  return fixDocumentNumber(mapSpans(digits, LETTER_SPANS, TO_LETTER));
}

function candidateLines(text: string) {
  const lines = text.split(/\r?\n/).map(normalizeLine);
  const joined = lines.flatMap((line) =>
    line.length >= LINE * 2 - 4
      ? [line.slice(0, LINE), line.slice(LINE)]
      : [line],
  );
  return joined.filter((line) => line.length >= LINE - 4 && line.includes('<'));
}

export function extractMrz(text: string): string | null {
  const lines = candidateLines(text);
  const start = lines.findIndex((line) => line.startsWith('P'));
  const first = lines[start];
  const second = lines[start + 1];
  if (start < 0 || !(first && second)) {
    return null;
  }
  const line1 = fit(first);
  const line2 = fit(second);
  if (!(line1 && line2)) {
    return null;
  }
  return `${fixLine1(line1)}\n${fixLine2(line2)}`;
}
