import test from 'node:test';
import assert from 'node:assert/strict';
import { getArchivePaths } from '../src/lib/discovery.mjs';

const post = (category, tags = []) => ({ data: { category, tags } });

test('archive path enumeration includes Writing, taxonomy, and paginated routes', () => {
  const posts = [
    ...Array.from({ length: 12 }, () => post('Learning', ['Notes', 'Field Notes'])),
    ...Array.from({ length: 11 }, () => post('Project', ['Notes'])),
    post('Notes', ['Ideas']),
  ];
  const paths = getArchivePaths(posts, 10);
  assert.deepEqual(paths, [
    '/writing/',
    '/writing/page/2/',
    '/writing/page/3/',
    '/writing/category/learning/',
    '/writing/category/learning/page/2/',
    '/writing/category/project/',
    '/writing/category/project/page/2/',
    '/writing/category/notes/',
    '/writing/tag/notes/',
    '/writing/tag/notes/page/2/',
    '/writing/tag/notes/page/3/',
    '/writing/tag/field-notes/',
    '/writing/tag/field-notes/page/2/',
    '/writing/tag/ideas/',
  ]);
});

test('archive path enumeration normalizes and deduplicates taxonomy values', () => {
  const paths = getArchivePaths([post(' Figuring It Out & Learning ', ['Notes', 'notes'])]);
  assert.deepEqual(paths, ['/writing/', '/writing/category/figuring-it-out-and-learning/', '/writing/tag/notes/']);
});

test('archive path enumeration rejects invalid page sizes', () => {
  assert.throws(() => getArchivePaths([], 0), /pageSize/);
  assert.throws(() => getArchivePaths([], 1.5), /pageSize/);
});
