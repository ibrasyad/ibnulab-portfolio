import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('lightbox keeps keyboard focus on the newly active thumbnail', async () => {
  const source = await readFile(new URL('../public/scripts/article-lightbox.js', import.meta.url), 'utf8');

  assert.ok(source.includes('const restoreThumbnailFocus = thumbnails.contains(document.activeElement);'));
  assert.ok(source.includes('if (restoreThumbnailFocus) activeThumbnail?.focus();'));
});


test('lightbox exposes image descriptions once through the visible caption', async () => {
  const source = await readFile(new URL('../public/scripts/article-lightbox.js', import.meta.url), 'utf8');
  const component = await readFile(new URL('../src/components/ArticleLightbox.astro', import.meta.url), 'utf8');

  assert.match(source, /viewerImage\.alt = '';[\s\S]*caption\.textContent = source\.alt \|\| ''/);
  assert.match(component, /<figcaption class="article-lightbox__caption"><\/figcaption>/);
});


test('mobile lightbox navigation controls retain 44px square touch targets', async () => {
  const source = await readFile(new URL('../src/components/ArticleLightbox.astro', import.meta.url), 'utf8');

  assert.match(source, /@media\(max-width:600px\)[\s\S]*\.article-lightbox__stage\{grid-template-columns:44px minmax\(0,1fr\) 44px;gap:6px\}[\s\S]*\.article-lightbox__nav\{width:44px;height:44px\}/);
});
