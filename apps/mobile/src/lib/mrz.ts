const WEIGHTS = [7, 3, 1] as const;

function charValue(char: string) {
  if (char === '<') {
    return 0;
  }
  if (char >= '0' && char <= '9') {
    return char.charCodeAt(0) - 48;
  }
  if (char >= 'A' && char <= 'Z') {
    return char.charCodeAt(0) - 55;
  }
  return -1;
}

export function checkDigit(field: string) {
  let sum = 0;
  for (let i = 0; i < field.length; i += 1) {
    const value = charValue(field[i] ?? '');
    if (value < 0) {
      return -1;
    }
    sum += value * WEIGHTS[i % 3];
  }
  return sum % 10;
}

export type MrzKey = {
  documentNumber: string;
  dateOfBirth: string;
  dateOfExpiry: string;
};

export type ParsedMrz = MrzKey & {
  issuingState: string;
  nationality: string;
  surname: string;
  givenNames: string;
  sex: string;
  valid: boolean;
  errors: string[];
};

const LINE_LENGTH = 44;

function clean(value: string) {
  return value.replace(/</g, ' ').trim().replace(/\s+/g, ' ');
}

export function parseTd3(input: string): ParsedMrz | null {
  const lines = input
    .toUpperCase()
    .split(/\r?\n/)
    .map((line) => line.replace(/\s/g, ''))
    .filter(Boolean);

  const [line1, line2] = lines;
  if (
    !(line1 && line2) ||
    line1.length !== LINE_LENGTH ||
    line2.length !== LINE_LENGTH
  ) {
    return null;
  }

  const [surname = '', given = ''] = line1.slice(5).split('<<');
  const documentNumber = line2.slice(0, 9);
  const dateOfBirth = line2.slice(13, 19);
  const dateOfExpiry = line2.slice(21, 27);
  const errors: string[] = [];

  const fields: [string, string, string][] = [
    ['document number', documentNumber, line2[9] ?? ''],
    ['date of birth', dateOfBirth, line2[19] ?? ''],
    ['date of expiry', dateOfExpiry, line2[27] ?? ''],
  ];
  for (const [name, value, digit] of fields) {
    if (String(checkDigit(value)) !== digit) {
      errors.push(`Check digit failed for ${name}`);
    }
  }

  const composite =
    line2.slice(0, 10) + line2.slice(13, 20) + line2.slice(21, 43);
  if (String(checkDigit(composite)) !== line2[43]) {
    errors.push('Composite check digit failed');
  }

  return {
    documentNumber: clean(documentNumber).replace(/ /g, ''),
    dateOfBirth,
    dateOfExpiry,
    issuingState: line1.slice(2, 5).replace(/</g, ''),
    nationality: line2.slice(10, 13).replace(/</g, ''),
    surname: clean(surname),
    givenNames: clean(given),
    sex: line2[20] ?? '',
    valid: errors.length === 0,
    errors,
  };
}

export function isYymmdd(value: string) {
  if (!/^\d{6}$/.test(value)) {
    return false;
  }
  const month = Number(value.slice(2, 4));
  const day = Number(value.slice(4, 6));
  return month >= 1 && month <= 12 && day >= 1 && day <= 31;
}
