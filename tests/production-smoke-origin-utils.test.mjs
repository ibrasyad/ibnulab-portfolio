import test from 'node:test';
import assert from 'node:assert/strict';
import { assertResponseOrigin } from '../scripts/production-smoke-origin-utils.mjs';

test('accepts a final response on the expected production origin', () => {
  assert.doesNotThrow(() => assertResponseOrigin('https://ibnulab.com/writing/', 'https://ibnulab.com'));
});

test('rejects a redirect to another host', () => {
  assert.throws(
    () => assertResponseOrigin('https://attacker.example/writing/', 'https://ibnulab.com'),
    /left the expected origin/,
  );
});

test('rejects a redirect to a preview deployment', () => {
  assert.throws(
    () => assertResponseOrigin('https://preview.ibnulab.workers.dev/', 'https://ibnulab.com'),
    /left the expected origin/,
  );
});
