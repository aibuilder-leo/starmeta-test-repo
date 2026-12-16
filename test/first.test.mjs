import test from 'node:test';
import assert from 'node:assert/strict';

import { firstName } from '../src/first.mjs';

test('returns the first word of a two-word name', () => {
  assert.equal(firstName('Ada Lovelace'), 'Ada');
});

test('ignores leading spaces and tabs', () => {
  assert.equal(firstName('  \tAda Lovelace'), 'Ada');
});

test('returns a single name unchanged', () => {
  assert.equal(firstName('Ada'), 'Ada');
});

test('returns an empty string for whitespace-only input', () => {
  assert.equal(firstName('   \t\n '), '');
});
