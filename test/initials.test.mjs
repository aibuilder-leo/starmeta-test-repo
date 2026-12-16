import test from 'node:test';
import assert from 'node:assert/strict';

import { initials } from '../src/initials.mjs';

test('initials returns both initials for "Ada Lovelace"', () => {
  assert.equal(initials('Ada Lovelace'), 'AL');
});

test('initials ignores surrounding and repeated whitespace', () => {
  assert.equal(initials('  grace   hopper '), 'GH');
});

test('initials returns a single initial for a single word', () => {
  assert.equal(initials('alan'), 'A');
});

test('initials returns an empty string for whitespace-only input', () => {
  assert.equal(initials('   \t\n '), '');
});
