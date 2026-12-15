import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const componentPath = new URL('../src/components/PostCard.astro', import.meta.url);

test('post cards constrain titles and descriptions for balanced editorial rows', async () => {
  const source = await readFile(componentPath, 'utf8');

  assert.match(source, /getCoverMedia\(post\)/);
  assert.match(source, /aspect-ratio:16\/10/);
  assert.match(source, /srcset=\{cover\.srcSet \|\| undefined\}/);
  assert.match(source, /sizes="\(max-width: 1023px\) calc\(100vw - 48px\), 30vw"/);
  assert.match(source, /-webkit-line-clamp:2/);
  assert.match(source, /-webkit-line-clamp:3/);
  assert.doesNotMatch(source, /post-card__placeholder/);
});
