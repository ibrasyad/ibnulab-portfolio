import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const component = await readFile(new URL('../src/components/ArticleTOC.astro', import.meta.url), 'utf8');

test('article table-of-contents disclosure has a 44px minimum touch target', () => {
  assert.match(component, /\.article-toc summary\{[^}]*min-height:44px/);
  assert.match(component, /\.article-toc summary\{[^}]*padding:10px 8px/);
});

test('article table-of-contents links have 44px minimum touch targets', () => {
  assert.match(component, /\.article-toc a\{[^}]*display:inline-flex/);
  assert.match(component, /\.article-toc a\{[^}]*align-items:center/);
  assert.match(component, /\.article-toc a\{[^}]*min-height:44px/);
  assert.match(component, /\.article-toc a\{[^}]*padding:0 8px/);
});
