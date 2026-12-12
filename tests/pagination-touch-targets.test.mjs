import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const component = await readFile(new URL('../src/components/Pagination.astro', import.meta.url), 'utf8');

test('pagination links provide touch-friendly hit areas', () => {
  assert.match(component, /\.pagination a\{[^}]*display:inline-flex/);
  assert.match(component, /\.pagination a\{[^}]*min-height:44px/);
  assert.match(component, /\.pagination a\{[^}]*padding:8px 12px/);
});

test('pagination retains semantic previous and next relations', () => {
  assert.match(component, /rel="prev"/);
  assert.match(component, /rel="next"/);
});
