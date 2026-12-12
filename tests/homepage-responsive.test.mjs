import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const homepagePath = new URL('../src/pages/index.astro', import.meta.url);
const specPath = new URL('../docs/specs/HOMEPAGE-COMPONENT-SPEC.md', import.meta.url);

test('recent-writing grid follows the documented desktop, tablet, and mobile breakpoints', async () => {
  const [source, spec] = await Promise.all([
    readFile(homepagePath, 'utf8'),
    readFile(specPath, 'utf8'),
  ]);

  assert.match(spec, /three-column grid on wide desktop layouts \(starting around 1,024px and above\), two columns at medium widths \(around 640–1,023px\), and one column on narrow mobile layouts/);
  assert.match(source, /\.grid\{display:grid;grid-template-columns:repeat\(3,minmax\(0,1fr\)\);gap:28px\}@media\(max-width:1023px\)\{\.grid\{grid-template-columns:repeat\(2,minmax\(0,1fr\)\)\}\}/);
  assert.match(source, /@media\(max-width:560px\)[\s\S]*?\.grid\{grid-template-columns:1fr/);
});
