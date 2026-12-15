import assert from 'node:assert/strict';
import { formatName } from '../src/format.mjs';

const cases = [
  ['  Ada Lovelace  ', 'Ada Lovelace'],
  ['\tLin\n', 'Lin'],
  ['', 'Guest'],
  ['  \t ', 'Guest'],
  [null, 'Guest'],
  [undefined, 'Guest'],
  [0, '0'],
];

let failed = 0;
for (const [input, expected] of cases) {
  try {
    assert.equal(formatName(input), expected);
  } catch (error) {
    failed++;
    console.error('Input', input, error.message);
  }
}

console.log(`STARMATE_RESULT passed=${cases.length - failed} failed=${failed}`);
if (failed) process.exitCode = 1;
