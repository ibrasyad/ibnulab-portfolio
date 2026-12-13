import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('global design tokens match the accepted Ibnulab editorial palette', async () => {
  const css = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');
  assert.match(css, /--color-paper:\s*#F8F5ED\b/);
  assert.match(css, /--color-surface:\s*#F5EFE6\b/);
  assert.match(css, /--color-ink:\s*#2F2F2F\b/);
  assert.match(css, /--color-sage:\s*#6B8F5B\b/);
  assert.match(css, /--color-earth:\s*#8B6F4E\b/);
});
