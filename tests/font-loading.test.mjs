import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('editorial font loading keeps the approved Google Fonts families and display behavior', async () => {
  const layout = await readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
  const fontStylesheet = layout.match(/href="(https:\/\/fonts\.googleapis\.com\/css2\?[^"]+)"/)?.[1];

  assert.ok(fontStylesheet, 'Expected the shared Google Fonts stylesheet');
  assert.match(fontStylesheet, /family=Dancing\+Script/);
  assert.match(fontStylesheet, /family=Lora/);
  assert.match(fontStylesheet, /family=Playfair\+Display/);
  assert.match(fontStylesheet, /[&]display=swap(?:&|$)/);
  assert.match(layout, /rel="preconnect" href="https:\/\/fonts\.googleapis\.com"/);
  assert.match(layout, /rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin/);
});

test('Lora and Playfair Display use platform-specific metric-adjusted local fallbacks', async () => {
  const css = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');

  for (const family of ['Georgia', 'Times', 'Noto']) {
    assert.match(css, new RegExp(`font-family: "Lora Fallback ${family}"`));
    assert.match(css, new RegExp(`font-family: "Playfair Display Fallback ${family}"`));
  }

  assert.match(css, /--font-body:'Lora','Lora Fallback Georgia','Lora Fallback Times','Lora Fallback Noto',Georgia,serif/);
  assert.match(css, /--font-display:'Playfair Display','Playfair Display Fallback Georgia','Playfair Display Fallback Times','Playfair Display Fallback Noto',Georgia,serif/);

  for (const descriptor of ['size-adjust', 'ascent-override', 'descent-override', 'line-gap-override']) {
    assert.equal((css.match(new RegExp(descriptor, 'g')) ?? []).length, 6, `Expected each editorial fallback face to define ${descriptor}`);
  }

  assert.match(css, /local\("Georgia"\)/);
  assert.match(css, /local\("Times New Roman"\)/);
  assert.match(css, /local\("Noto Serif"\)/);
  assert.match(css, /size-adjust: 113\.14%;\s+ascent-override: 88\.91%;\s+descent-override: 24\.22%;/);
});

test('metric-adjusted fallbacks retain the existing font families and do not preload edge-only URLs', async () => {
  const layout = await readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
  const css = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');

  assert.match(layout, /family=Dancing\+Script/);
  assert.match(layout, /family=Lora/);
  assert.match(layout, /family=Playfair\+Display/);
  assert.match(css, /--font-script:'Dancing Script',cursive/);
  assert.doesNotMatch(layout, /rel="preload"[^>]+\/cf-fonts\//);
});
