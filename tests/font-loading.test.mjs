import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('Google Fonts avoid late swaps that cause cumulative layout shifts', async () => {
  const layout = await readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
  const fontStylesheet = layout.match(/href="(https:\/\/fonts\.googleapis\.com\/css2\?[^"]+)"/)?.[1];

  assert.ok(fontStylesheet, 'Expected the shared Google Fonts stylesheet');
  assert.match(fontStylesheet, /[&]display=optional(?:&|$)/);
  assert.doesNotMatch(fontStylesheet, /[&]display=swap(?:&|$)/);
  assert.match(layout, /rel="preconnect" href="https:\/\/fonts\.googleapis\.com"/);
  assert.match(layout, /rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin/);
});
