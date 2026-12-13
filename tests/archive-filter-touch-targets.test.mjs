import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const component = await readFile(new URL('../src/components/ArchiveFilters.astro', import.meta.url), 'utf8');
const archive = await readFile(new URL('../src/pages/writing/index.astro', import.meta.url), 'utf8');
const filterScript = await readFile(new URL('../src/scripts/archive-filters.js', import.meta.url), 'utf8');

test('archive category links and tag disclosure expose touch-friendly targets', () => {
  assert.match(component, /\.archive-filters>a,\.tag-filter summary\{[^}]*min-height:44px/);
  assert.match(component, /\.archive-filters>a,\.tag-filter summary\{[^}]*display:inline-flex/);
});

test('individual tag links expose touch-friendly targets', () => {
  assert.match(component, /\.tag-filter__menu a\{[^}]*min-height:44px/);
  assert.match(component, /\.tag-filter__menu a\{[^}]*display:flex/);
});

test('writing archive provides compact multi-select tags and practical date range filters', () => {
  assert.match(archive, /<details class=\"filter-field tag-filter-field\"/);
  assert.match(archive, /data-filter-tags/);
  assert.match(archive, /type=\"date\" data-filter-from/);
  assert.match(archive, /type=\"date\" data-filter-to/);
  assert.match(filterScript, /published >= state\.dateFrom/);
  assert.match(filterScript, /published <= state\.dateTo/);
});
