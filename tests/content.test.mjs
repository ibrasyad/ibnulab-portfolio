import test from 'node:test';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import {
  getPostSlug,
  getPostUrl,
  getPublishedPosts,
  getPostsByTaxonomy,
  getReadingTime,
  normalizeTaxonomy,
  normalizeTaxonomyList,
  sortPosts,
  sortPostsByDate,
  getRelatedPosts,
} from '../src/lib/content.mjs';
import { getCoverMedia, resolvePublicMediaPath } from '../src/lib/media.mjs';
import { pageSchema, postSchema } from '../src/content/schema.mjs';

const post = (id, data) => ({ id, data: { publishedAt: new Date('2026-12-01'), tags: [], category: 'Notes', ...data } });

test('post slugs and URLs come from filenames, not frontmatter', () => {
  assert.equal(getPostSlug('writing/hello-world.md'), 'writing/hello-world');
  assert.equal(getPostSlug('hello-world.mdx'), 'hello-world');
  assert.equal(getPostSlug('learning/index.md'), 'learning');
  assert.equal(getPostSlug('projects/quiet-project/index.mdx'), 'projects/quiet-project');
  assert.equal(getPostSlug(['projects', 'quiet-project', 'index.md'].join(String.fromCharCode(92))), 'projects/quiet-project');
  assert.equal(getPostSlug('index.md'), 'index');
  assert.equal(getPostUrl({ id: 'learning/index.md' }), '/writing/learning/');
  assert.equal(getPostUrl({ id: 'index.md' }), '/writing/index/');
  assert.equal(getPostUrl({ id: 'hello-world.md', slug: 'ignored' }), '/writing/hello-world/');
});

test('taxonomy normalization is stable and deduplicated', () => {
  assert.equal(normalizeTaxonomy('  Figuring It Out & Learning  '), 'figuring-it-out-and-learning');
  assert.deepEqual(normalizeTaxonomyList(['Notes', 'notes', 'Writing']), ['notes', 'writing']);
});

test('published filtering excludes drafts and future-dated posts', () => {
  const now = new Date('2026-12-10T00:00:00Z');
  const posts = [
    post('public.md', { draft: false, publishedAt: new Date('2026-12-01') }),
    post('draft.md', { draft: true, publishedAt: new Date('2026-12-01') }),
    post('scheduled.md', { draft: false, publishedAt: new Date('2027-01-01') }),
  ];
  assert.deepEqual(getPublishedPosts(posts, { now }).map(({ id }) => id), ['public.md']);
  assert.equal(getPublishedPosts(posts, { now, includeDrafts: true }).length, 3);
});

test('archive sorting places pinned posts first, then newest first', () => {
  const posts = [
    post('old.md', { publishedAt: new Date('2026-11-01') }),
    post('pinned.md', { pinned: true, publishedAt: new Date('2026-10-01') }),
    post('new.md', { publishedAt: new Date('2026-12-01') }),
  ];
  assert.deepEqual(sortPosts(posts).map(({ id }) => id), ['pinned.md', 'new.md', 'old.md']);
});

test('homepage date ordering ignores pinned priority so recent writing stays chronological', () => {
  const posts = [
    post('older-pinned.md', { pinned: true, publishedAt: new Date('2026-10-01') }),
    post('newest.md', { publishedAt: new Date('2026-12-10') }),
    post('middle.md', { publishedAt: new Date('2026-11-01') }),
  ];
  assert.deepEqual(sortPostsByDate(posts).map(({ id }) => id), [
    'newest.md',
    'middle.md',
    'older-pinned.md',
  ]);
});

test('category and tag filtering uses normalized taxonomy values', () => {
  const posts = [post('one.md', { category: 'Learning', tags: ['Figuring It Out'] })];
  assert.equal(getPostsByTaxonomy(posts, 'category', ' learning ').length, 1);
  assert.equal(getPostsByTaxonomy(posts, 'tags', 'FIGURING IT OUT').length, 1);
});

test('reading time has a one-minute minimum', () => {
  assert.equal(getReadingTime('A few words here.'), 1);
  assert.equal(getReadingTime(Array(440).fill('word').join(' ')), 2);
});

test('related posts rank shared tags and category matches', () => {
  const current = post('current.md', { category: 'Learning', tags: ['Making', 'Notes'] });
  const related = post('related.md', { category: 'Learning', tags: ['Making'] });
  const unrelated = post('unrelated.md', { category: 'Travel', tags: ['Elsewhere'] });
  assert.deepEqual(getRelatedPosts([current, related, unrelated], current).map(({ id }) => id), ['related.md']);
});

test('media paths reject remote URLs and traversal', () => {
  assert.equal(resolvePublicMediaPath('covers/one.jpg'), '/images/covers/one.jpg');
  assert.equal(resolvePublicMediaPath('/uploads/one.jpg'), '/uploads/one.jpg');
  assert.equal(resolvePublicMediaPath('../secret.jpg'), null);
  assert.equal(resolvePublicMediaPath('%2e%2e/secret.jpg'), null);
  assert.equal(resolvePublicMediaPath('%2E%2E/secret.jpg'), null);
  assert.equal(resolvePublicMediaPath('.%2e/secret.jpg'), null);
  assert.equal(resolvePublicMediaPath('%252e%252e/secret.jpg'), null);
  assert.equal(resolvePublicMediaPath('%2f..%2fsecret.jpg'), null);
  assert.equal(resolvePublicMediaPath('%5c..%5csecret.jpg'), null);
  assert.equal(resolvePublicMediaPath('%ZZ/secret.jpg'), null);
  assert.equal(resolvePublicMediaPath('https://example.com/image.jpg'), null);
  assert.deepEqual(getCoverMedia(post('cover.md', { coverImage: 'cover.jpg', coverAlt: 'A cover' })), {
    src: '/images/cover.jpg', alt: 'A cover',
  });
});

test('posts without a cover use the shared designed fallback', () => {
  assert.deepEqual(getCoverMedia(post('no-cover.md', {})), {
    src: '/images/learning/desk-notes.svg',
    alt: 'Illustration of a notebook and desk',
  });
  assert.deepEqual(getCoverMedia(post('invalid-cover.md', { coverImage: '../outside.jpg' })), {
    src: '/images/learning/desk-notes.svg',
    alt: 'Illustration of a notebook and desk',
  });
});

test('schema rejects inconsistent dates and missing cover alt text', () => {
  const base = {
    title: 'Valid title',
    description: 'A valid description',
    publishedAt: '2026-12-10',
    category: 'Learning',
  };
  assert.equal(postSchema.safeParse(base).success, true);
  assert.equal(postSchema.safeParse({ ...base, publishedAt: undefined }).success, false);
  assert.equal(postSchema.safeParse({ ...base, draft: true, publishedAt: undefined }).success, true);
  assert.equal(postSchema.safeParse({ ...base, updatedAt: '2026-12-10' }).success, true);
  assert.equal(postSchema.safeParse({ ...base, updatedAt: '2026-12-09' }).success, false);
  assert.equal(postSchema.safeParse({ ...base, coverImage: 'cover.jpg' }).success, false);
  assert.equal(postSchema.safeParse({ ...base, title: '' }).success, false);
  assert.equal(postSchema.safeParse({ ...base, slug: 'manual-slug' }).success, false);
  assert.equal(postSchema.safeParse({ ...base, legacyStudioField: { retained: true } }).success, true);
  assert.equal(postSchema.safeParse({ ...base, publishedAt: 'not-a-date' }).success, false);
});


test('page schema defaults published pages and rejects unsupported metadata', () => {
  const base = { title: 'About', description: 'A little about the person behind the site.' };
  assert.deepEqual(pageSchema.parse(base), { ...base, draft: false });
  assert.equal(pageSchema.safeParse({ ...base, draft: true }).success, true);
  assert.equal(pageSchema.safeParse({ ...base, title: '' }).success, false);
  assert.equal(pageSchema.safeParse({ ...base, updatedAt: 'not-a-date' }).success, false);
  assert.equal(pageSchema.safeParse({ ...base, legacyField: true }).success, false);
});


test('recent-writing grid follows the documented desktop, tablet, and mobile breakpoints', async () => {
  const [homepage, spec] = await Promise.all([
    readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8'),
    readFile(new URL('../docs/specs/HOMEPAGE-COMPONENT-SPEC.md', import.meta.url), 'utf8'),
  ]);

  assert.ok(spec.includes('three-column grid on wide desktop layouts'));
  assert.ok(spec.includes('two columns at medium widths (around 640–1,023px)'));
  assert.ok(homepage.includes('.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}@media(max-width:1023px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}'));
  assert.ok(homepage.includes('@media(max-width:560px)'));
  assert.ok(homepage.includes('.grid{grid-template-columns:1fr'));
});

test('article image grids reduce dense three- and four-column layouts on narrow screens', async () => {
  const source = await readFile(new URL('../src/pages/writing/[...slug].astro', import.meta.url), 'utf8');

  assert.ok(source.includes('.markdown-grid--columns-3),.body :global(.markdown-grid--columns-4){grid-template-columns:repeat(2,minmax(0,1fr))'));
  assert.ok(source.includes('@media(max-width:700px)'));
});


test('archive filters expose the active destination as the current page', async () => {
  const source = await readFile(new URL('../src/components/ArchiveFilters.astro', import.meta.url), 'utf8');

  assert.ok(source.includes("aria-current={!activeCategory && !activeTag ? 'page' : undefined}"));
  assert.ok(source.includes("aria-current={activeCategory === slug ? 'page' : undefined}"));
  assert.ok(source.includes("aria-current={activeTag === normalizeTaxonomy(tag) ? 'page' : undefined}"));
});
