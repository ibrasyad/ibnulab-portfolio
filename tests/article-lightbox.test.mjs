import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('lightbox keeps keyboard focus on the newly active thumbnail', async () => {
  const source = await readFile(new URL('../src/components/ArticleLightbox.astro', import.meta.url), 'utf8');

  assert.ok(source.includes('const restoreThumbnailFocus = thumbnails.contains(document.activeElement);'));
  assert.ok(source.includes('if (restoreThumbnailFocus) activeThumbnail?.focus();'));
});
