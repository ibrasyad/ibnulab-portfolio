import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const componentPath = new URL('../src/components/PostCard.astro', import.meta.url);

test('post cards keep a consistent editorial media frame when covers are optional', async () => {
  const source = await readFile(componentPath, 'utf8');

  assert.match(source, /cover\s*\?/);
  assert.match(source, /post-card__placeholder/);
  assert.match(source, /aria-hidden="true"/);
  assert.match(source, /aspect-ratio:16\/10/);
  assert.match(source, /post-card__placeholder::before/);
  assert.match(source, /-webkit-line-clamp:2/);
  assert.match(source, /-webkit-line-clamp:3/);
});
