import test from 'node:test';
import assert from 'node:assert/strict';
import { displayName } from '../src/display.mjs';

test('joins first and last name after trimming surrounding whitespace', () => {
  assert.equal(displayName('  Ada  ', '  Lovelace  '), 'Ada Lovelace');
});

test('returns only the last name when the first name is empty', () => {
  assert.equal(displayName('', 'Lovelace'), 'Lovelace');
});

test('returns only the first name when the last name is empty', () => {
  assert.equal(displayName('Ada', ''), 'Ada');
});

test('returns an empty string when both parts are blank', () => {
  assert.equal(displayName('   ', '\t\n'), '');
});
