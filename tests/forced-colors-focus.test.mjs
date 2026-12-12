import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const styles = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');

test('keyboard focus remains visible in Windows forced-colors mode', () => {
  assert.match(styles, /@media\s*\(forced-colors:\s*active\)/);
  assert.match(styles, /:focus-visible\s*\{[^}]*outline:\s*2px solid CanvasText/);
  assert.match(styles, /:focus-visible\s*\{[^}]*outline-offset:\s*3px/);
  assert.match(styles, /:focus-visible\s*\{[^}]*box-shadow:\s*none/);
});
