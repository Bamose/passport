import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseTd3 } from './mrz';
import { extractMrz } from './mrz-ocr';

const LINE1 = 'P<UTOERIKSSON<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<';
const LINE2 = 'L898902C36UTO7408122F1204159ZE184226B<<<<<10';
const EXPECTED = `${LINE1}\n${LINE2}`;

function valid(text: string) {
  const mrz = extractMrz(text);
  assert.ok(mrz, 'no MRZ found');
  assert.equal(mrz, EXPECTED);
  assert.equal(parseTd3(mrz)?.valid, true);
}

test('reads a clean MRZ surrounded by other page text', () => {
  valid(`PASSPORT\nRepublic of Utopia\nERIKSSON\n${LINE1}\n${LINE2}\n`);
});

test('fixes O and 0 swaps in number and name fields', () => {
  valid(
    'P<UT0ERIKSS0N<<ANNA<MARIA<<<<<<<<<<<<<<<<<<<\nL898902C36UT07408I22F12O4159ZE184226B<<<<<1O',
  );
});

test('removes spaces and maps stray symbols to fillers', () => {
  valid(
    'P < UTO ERIKSSON « ANNA < MARIA <<<<<<<<<<<<<<<<<<<\nL898902C3 6UTO 7408122 F1204159 ZE184226B<<<<< 10',
  );
});

test('splits two MRZ lines read as one', () => {
  valid(`${LINE1}${LINE2}`);
});

test('pads a first line whose trailing fillers were dropped', () => {
  valid(`${LINE1.slice(0, 41)}\n${LINE2}`);
});

test('picks the document number variant that passes its check digit', () => {
  valid(`${LINE1}\nL8989O2C36UTO7408122F1204159ZE184226B<<<<<10`);
});

test('returns null when no MRZ is present', () => {
  assert.equal(extractMrz('PASSPORT\nNo machine readable zone'), null);
});
