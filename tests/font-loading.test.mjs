import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('editorial font loading keeps the approved Google Fonts families and optional display experiment', async () => {
  const layout = await readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
  const fontStylesheet = layout.match(/href="(https:\/\/fonts\.googleapis\.com\/css2\?[^"]+)"/)?.[1];

  assert.ok(fontStylesheet, 'Expected the shared Google Fonts stylesheet');
  assert.match(fontStylesheet, /family=Dancing\+Script/);
  assert.match(fontStylesheet, /family=Lora/);
  assert.match(fontStylesheet, /family=Playfair\+Display/);
  assert.match(fontStylesheet, /[&]display=optional(?:&|$)/);
  assert.match(layout, /rel="preconnect" href="https:\/\/fonts\.googleapis\.com"/);
  assert.match(layout, /rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin/);
});

test('editorial fonts are not preloaded from Cloudflare-only edge paths', async () => {
  const layout = await readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');

  assert.doesNotMatch(layout, /rel="preload"[^>]+\/cf-fonts\//);
});
