import test from 'node:test';
import assert from 'node:assert/strict';
import { adaptStudioPost } from '../src/lib/studio-adapter.mjs';
import { postSchema } from '../src/content/schema.mjs';

test('maps legacy source aliases and Studio fields to the Portfolio post schema', () => {
  const result = adaptStudioPost({
    sourcePath: 'src/content/posts/learning/index.md',
    frontmatter: {
      title: 'Learning in public',
      published: '2026-12-01',
      updated: '2026-12-02',
      description: 'A short description.',
      image: '/images/learning/cover.jpg',
      imageAlt: 'A screenshot of the learning site',
      category: 'Learning',
      tags: ['Astro', 'Writing'],
      draft: false,
      pinned: true,
    },
    body: '# Hello',
  });
  assert.equal(result.success, true);
  assert.equal(result.slug, 'learning');
  assert.deepEqual(result.data, {
    title: 'Learning in public',
    description: 'A short description.',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-02',
    draft: false,
    featured: false,
    pinned: true,
    type: 'article',
    category: 'Learning',
    tags: ['Astro', 'Writing'],
    coverImage: '/images/learning/cover.jpg',
    coverAlt: 'A screenshot of the learning site',
  });
});

test('supports the portfolio-native cover object and date aliases', () => {
  const result = adaptStudioPost({
    sourcePath: 'src/content/posts/cover-story.mdx',
    frontmatter: {
      title: 'Cover story',
      pubDate: '2026-12-01',
      cover: { image: 'cover.jpg', alt: 'A paper cover' },
      featured: true,
    },
    body: 'Body',
  });
  assert.equal(result.success, true);
  assert.equal(result.data.coverAlt, 'A paper cover');
  assert.equal(result.data.publishedAt, '2026-12-01');
  assert.equal(result.data.featured, true);
});

test('generates a description when Studio metadata omits it', () => {
  const result = adaptStudioPost({
    frontmatter: { title: 'A draft', draft: true },
    body: 'A useful paragraph that can become a concise excerpt.',
  });
  assert.equal(result.success, true);
  assert.match(result.data.description, /useful paragraph/);
  assert.equal(result.data.publishedAt, undefined);
});

test('fails safely on invalid publication dates and missing cover alt', () => {
  const result = adaptStudioPost({
    frontmatter: {
      title: 'Broken post',
      published: '2026-02-30',
      image: 'cover.jpg',
    },
    body: 'Text',
  });
  assert.equal(result.success, false);
  assert.ok(result.errors.some((error) => error.includes('real calendar date')));
  assert.ok(result.errors.some((error) => error.includes('alternative text')));
});

test('reports but does not mutate or discard unknown frontmatter fields', () => {
  const frontmatter = {
    title: 'Legacy metadata',
    published: '2026-12-01',
    category: 'Notes',
    customStudioField: { keep: true },
    license: 'CC BY 4.0',
  };
  const result = adaptStudioPost({ frontmatter, body: 'Body' });
  assert.equal(result.success, true);
  assert.deepEqual(result.unknownFields, ['customStudioField', 'license']);
  assert.deepEqual(frontmatter.customStudioField, { keep: true });
  assert.match(result.warnings.join(' '), /preserved in source/);
});

test('reports unsupported metadata without mutating the source frontmatter', () => {
  const frontmatter = {
    title: 'Legacy metadata',
    published: '2026-12-01',
    category: 'Notes',
    lang: 'en',
    toc: true,
    relatedPosts: [],
    series: 'old-series',
    seriesOrder: 2,
  };
  const result = adaptStudioPost({ frontmatter, body: 'Body' });
  assert.equal(result.success, true);
  assert.deepEqual(result.unknownFields, ['lang', 'toc', 'relatedPosts', 'series', 'seriesOrder']);
  assert.match(result.warnings.join(' '), /preserved in source but not consumed/);
  assert.equal(frontmatter.series, 'old-series');
  assert.equal(frontmatter.toc, true);
});

test('rejects unsafe or unsupported source paths', () => {
  const result = adaptStudioPost({
    sourcePath: 'src/content/posts/../private.md',
    frontmatter: { title: 'Bad path', published: '2026-12-01' },
  });
  assert.equal(result.success, false);
  assert.ok(result.errors.some((error) => error.includes('safe filename-derived slug')));
});

test('mapped published and draft documents satisfy the Astro collection schema', () => {
  const published = adaptStudioPost({
    frontmatter: { title: 'Published', published: '2026-12-10', category: 'Learning' },
    body: 'A useful body.',
  });
  const draft = adaptStudioPost({
    frontmatter: { title: 'Unpublished draft', draft: true },
    body: 'Still in progress.',
  });
  assert.equal(published.success, true);
  assert.equal(postSchema.safeParse(published.data).success, true);
  assert.equal(draft.success, true);
  assert.equal(postSchema.safeParse(draft.data).success, true);
  assert.equal(postSchema.safeParse({ ...published.data, publishedAt: undefined }).success, false);
});


test('normalizes legacy Project category variants at the Portfolio adapter boundary', () => {
  for (const category of ['Project', 'Projects', ' project ', 'PROJECTS']) {
    const frontmatter = {
      title: 'Project post',
      publishedAt: '2026-12-10',
      category,
    };
    const result = adaptStudioPost({ frontmatter, body: 'Body' });

    assert.equal(result.success, true);
    assert.equal(result.data.category, 'Project');
    assert.equal(frontmatter.category, category, 'The adapter must not mutate source frontmatter');
  }

  const custom = adaptStudioPost({
    frontmatter: { title: 'Other post', publishedAt: '2026-12-10', category: 'Research' },
    body: 'Body',
  });
  assert.equal(custom.data.category, 'Research');
});
