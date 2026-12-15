import test from 'node:test';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import {
  getPostSlug,
  getPostUrl,
  getPublishedPosts,
  getPostsByTaxonomy,
  paginatePosts,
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
    src: '/images/cover.jpg',
    srcSet: '/media/optimized/cover.jpg.480.webp 480w, /media/optimized/cover.jpg.960.webp 960w',
    alt: 'A cover',
  });
});

test('posts without a cover use the shared designed fallback', () => {
  assert.deepEqual(getCoverMedia(post('no-cover.md', {})), {
    src: '/images/learning/desk-notes.svg',
    srcSet: null,
    alt: 'Illustration of a notebook and desk',
  });
  assert.deepEqual(getCoverMedia(post('invalid-cover.md', { coverImage: '../outside.jpg' })), {
    src: '/images/learning/desk-notes.svg',
    srcSet: null,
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
  assert.ok(spec.includes('a single-column list at medium and narrow widths'));
  assert.ok(homepage.includes('.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}@media(max-width:1023px){.grid{grid-template-columns:1fr}}'));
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


test('taxonomy pagination preserves incoming pinned-first chronological order across pages', () => {
  const posts = Array.from({ length: 12 }, (_, index) => post(`post-${index}.md`, {
    category: 'Learning',
    tags: ['Notes'],
    pinned: index === 10,
    publishedAt: new Date(Date.UTC(2026, 11, 12 - index)),
  }));
  const ordered = sortPosts(posts);
  const first = paginatePosts(ordered, 1, 10);
  const second = paginatePosts(ordered, 2, 10);

  assert.equal(first.totalPages, 2);
  assert.equal(first.currentPage, 1);
  assert.equal(first.items.length, 10);
  assert.equal(second.items.length, 2);
  assert.deepEqual([...first.items, ...second.items].map(({ id }) => id), ordered.map(({ id }) => id));
  assert.equal(first.items[0].id, 'post-10.md', 'Pinned items retain their priority before pagination');
});

test('pagination handles empty collections and rejects invalid page inputs', () => {
  assert.deepEqual(paginatePosts([], 1, 10), { items: [], currentPage: 1, totalPages: 1 });
  assert.throws(() => paginatePosts([], 0, 10), /currentPage/);
  assert.throws(() => paginatePosts([], 2, 10), /currentPage/);
  assert.throws(() => paginatePosts([], 1, 0), /pageSize/);
});

test('category and tag archives share the crawlable pagination component and route shape', async () => {
  const paths = [
    '../src/pages/writing/category/[slug].astro',
    '../src/pages/writing/category/[slug]/page/[page].astro',
    '../src/pages/writing/tag/[slug].astro',
    '../src/pages/writing/tag/[slug]/page/[page].astro',
  ];
  const sources = await Promise.all(paths.map(path => readFile(new URL(path, import.meta.url), 'utf8')));

  for (const source of sources) {
    assert.ok(source.includes('paginatePosts('), 'Every taxonomy page must use the shared pagination helper');
    assert.ok(source.includes('Pagination'), 'Every taxonomy page must render ordinary pagination links');
    assert.ok(source.includes('getPostsByTaxonomy('), 'Every taxonomy page must filter the shared published collection');
    assert.ok(source.includes('sortPosts('), 'Every taxonomy page must preserve archive sorting');
  }
  assert.ok(sources[0].includes('basePath={`/writing/category/${slug}/`}'));
  assert.ok(sources[1].includes('params:{slug,page:String(index+2)}'));
  assert.ok(sources[2].includes('basePath={`/writing/tag/${slug}/`}'));
  assert.ok(sources[3].includes('params:{slug,page:String(index+2)}'));
});

test('combined archive filter state normalizes URL values, deduplicates tags, and defaults invalid pages', async () => {
  const { parseArchiveFilterState, buildArchiveSearch, filterArchivePosts } = await import('../src/lib/archive-filter-state.mjs');
  const params = new URLSearchParams('category=learning&tag=notes&tag=NOTES&tag=figuring-it-out&page=-2');
  const state = parseArchiveFilterState(params, ['Learning', 'Project'], ['Notes', 'Figuring It Out']);
  assert.deepEqual(state, { category: 'learning', tags: ['notes', 'figuring-it-out'], dateFrom: '', dateTo: '', page: 1 });
  const posts = [
    { id: 'a', category: 'learning', tags: ['notes', 'figuring-it-out'] },
    { id: 'b', category: 'learning', tags: ['notes'] },
    { id: 'c', category: 'project', tags: ['notes', 'figuring-it-out'] },
  ];
  assert.deepEqual(filterArchivePosts(posts, state).map(({ id }) => id), ['a']);
  assert.equal(buildArchiveSearch(state), 'category=learning&tag=notes&tag=figuring-it-out');
});

test('combined archive filters render every published post progressively and support browser history', async () => {
  const [page, script] = await Promise.all([
    readFile(new URL('../src/pages/writing/index.astro', import.meta.url), 'utf8'),
    readFile(new URL('../src/scripts/archive-filters.js', import.meta.url), 'utf8'),
  ]);
  assert.ok(page.includes('posts.map(post=>'));
  assert.ok(page.includes('data-archive-row'));
  assert.ok(page.includes('data-filter-tags'));
  assert.ok(script.includes('history.pushState'));
  assert.ok(script.includes('history.replaceState'));
  assert.ok(script.includes("const rawPage = new URLSearchParams(location.search).get('page')"));
  assert.ok(script.includes("window.addEventListener('popstate'"));
  assert.ok(script.includes('state.tags.every'));
  assert.ok(page.includes('<details class="filter-field tag-filter-field">'));
  assert.ok(page.includes('<fieldset data-filter-tags>'));
  assert.ok(page.includes('type="checkbox"'));
  assert.ok(page.includes('<legend class="visually-hidden">Choose tags</legend>'));
  assert.ok(page.includes('type="date" data-filter-from'));
  assert.ok(page.includes('type="date" data-filter-to'));
  assert.ok(script.includes('published >= state.dateFrom'));
  assert.ok(script.includes('published <= state.dateTo'));
  assert.ok(script.includes("tags.querySelectorAll('input[type=\"checkbox\"]')"));
  assert.ok(script.includes('tagInputs.filter((input) => input.checked)'));
  assert.ok(script.includes('pageSize = 10'));
});

test('combined archive filters provide an explicit no-results state', async () => {
  const [page, script] = await Promise.all([
    readFile(new URL('../src/pages/writing/index.astro', import.meta.url), 'utf8'),
    readFile(new URL('../src/scripts/archive-filters.js', import.meta.url), 'utf8'),
  ]);
  assert.ok(page.includes('data-filter-empty'));
  assert.ok(page.includes('No writing matches these filters'));
  assert.ok(script.includes("root.querySelector('[data-filter-empty]')"));
  assert.ok(script.includes('empty.hidden = matches.length !== 0'));
});


test('post schema accepts an optional boolean TOC override', () => {
  const base = {
    title: 'TOC behavior',
    description: 'A post used to verify table-of-contents configuration.',
    publishedAt: new Date('2026-12-10'),
    category: 'Learning',
  };
  assert.equal(postSchema.safeParse(base).success, true);
  assert.equal(postSchema.safeParse({ ...base, toc: true }).success, true);
  assert.equal(postSchema.safeParse({ ...base, toc: false }).success, true);
  assert.equal(postSchema.safeParse({ ...base, toc: 'yes' }).success, false);
});

test('article TOC honors explicit per-post overrides and keeps automatic threshold', async () => {
  const [component, page, spec] = await Promise.all([
    readFile(new URL('../src/components/ArticleTOC.astro', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/writing/[...slug].astro', import.meta.url), 'utf8'),
    readFile(new URL('../docs/specs/POST-DETAIL-SPEC.md', import.meta.url), 'utf8'),
  ]);
  assert.ok(component.includes('toc === true'));
  assert.ok(component.includes('toc !== false && count >= 3'));
  assert.ok(component.includes('count > 0'), 'Explicit enablement must not render an empty TOC');
  assert.ok(page.includes('toc={post.data.toc}'));
  assert.ok(spec.includes('`toc`:'));
});


test('article structured data omits dateModified when a post has never been updated', async () => {
  const [page, layout] = await Promise.all([
    readFile(new URL('../src/pages/writing/[...slug].astro', import.meta.url), 'utf8'),
    readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8'),
  ]);
  assert.ok(page.includes('updatedAt={updated ?? undefined}'));
  assert.ok(!page.includes('updatedAt={updated ?? published}'));
  assert.ok(layout.includes("...(updatedAt ? { dateModified: updatedAt.toISOString() } : {})"));
  assert.ok(page.includes('updated&&updated>published'), 'Visible updated-date label remains limited to genuinely later updates');
});
