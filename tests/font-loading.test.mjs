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

test('critical font preloads reuse the exact Google Fonts resources and CORS mode', async () => {
  const layout = await readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8');

  assert.match(layout, /rel="preload" as="font" type="font\/woff2" href="https:\/\/fonts\.gstatic\.com\/s\/lora\/v37\/0QIvMX1D_JOuMwr7I_FMl_E\.woff2" crossorigin/);
  assert.match(layout, /rel="preload" as="font" type="font\/woff2" href="https:\/\/fonts\.gstatic\.com\/s\/playfairdisplay\/v40\/nuFiD-vYSZviVYUb_rj3ij__anPXDTzYgEM86xQ\.woff2" crossorigin/);
  assert.match(layout, /currentPath === '\/' && <link rel="preload" as="font"[^>]+dancingscript\/v29\/If2RXTr6YS-zF4S-kcSWSVi_szLgiuEHiC4W\.woff2" crossorigin/);
  assert.doesNotMatch(layout, /\/cf-fonts\//);
});
