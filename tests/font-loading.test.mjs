import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('critical editorial fonts are preloaded before the Google Fonts stylesheet', async () => {
  const layout = await readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
  const stylesheetIndex = layout.indexOf('fonts.googleapis.com/css2?');
  const loraIndex = layout.indexOf('/cf-fonts/v/lora/5.2.8/latin/wght/normal.woff2');
  const playfairIndex = layout.indexOf('/cf-fonts/v/playfair-display/5.2.8/latin/wght/normal.woff2');
  const dancingIndex = layout.indexOf('/cf-fonts/v/dancing-script/5.2.8/latin/wght/normal.woff2');

  assert.ok(stylesheetIndex > -1, 'Expected the shared Google Fonts stylesheet');
  assert.ok(loraIndex > -1 && loraIndex < stylesheetIndex, 'Lora must be preloaded before the stylesheet');
  assert.ok(playfairIndex > -1 && playfairIndex < stylesheetIndex, 'Playfair Display must be preloaded before the stylesheet');
  assert.ok(dancingIndex > -1 && dancingIndex < stylesheetIndex, 'Dancing Script must be preloaded before the stylesheet');
  assert.match(layout, /href="\/cf-fonts\/v\/lora\/5\.2\.8\/latin\/wght\/normal\.woff2" as="font" type="font\/woff2" crossorigin/);
  assert.match(layout, /href="\/cf-fonts\/v\/playfair-display\/5\.2\.8\/latin\/wght\/normal\.woff2" as="font" type="font\/woff2" crossorigin/);
  assert.match(layout, /currentPath === '\/' && <link rel="preload" href="\/cf-fonts\/v\/dancing-script\/5\.2\.8\/latin\/wght\/normal\.woff2"/);
});

test('Google Fonts retain the approved font families and swap behavior', async () => {
  const layout = await readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');
  const fontStylesheet = layout.match(/href="(https:\/\/fonts\.googleapis\.com\/css2\?[^"]+)"/)?.[1];

  assert.ok(fontStylesheet, 'Expected the shared Google Fonts stylesheet');
  assert.match(fontStylesheet, /family=Dancing\+Script/);
  assert.match(fontStylesheet, /family=Lora/);
  assert.match(fontStylesheet, /family=Playfair\+Display/);
  assert.match(fontStylesheet, /[&]display=swap(?:&|$)/);
  assert.doesNotMatch(fontStylesheet, /[&]display=optional(?:&|$)/);
  assert.match(layout, /rel="preconnect" href="https:\/\/fonts\.googleapis\.com"/);
  assert.match(layout, /rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin/);
});
