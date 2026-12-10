import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');

async function exists(file) {
  try {
    await readFile(path.join(dist, file));
    return true;
  } catch {
    return false;
  }
}

async function read(file) {
  return readFile(path.join(dist, file), 'utf8');
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : [target];
  }));
  return files.flat();
}

test('production output contains the required public routes and discovery files', async () => {
  for (const file of [
    'index.html',
    'writing/index.html',
    'about/index.html',
    'contact/index.html',
    '404.html',
    'robots.txt',
    'rss.xml',
    'sitemap.xml',
    'search-index.json',
  ]) {
    assert.equal(await exists(file), true, `Expected dist/${file} to exist`);
  }
});

test('production discovery surfaces exclude drafts and future-dated content', async () => {
  const [searchIndex, feed, sitemap, robots] = await Promise.all([
    read('search-index.json'),
    read('rss.xml'),
    read('sitemap.xml'),
    read('robots.txt'),
  ]);

  const indexedPosts = JSON.parse(searchIndex);
  assert.ok(Array.isArray(indexedPosts));
  assert.ok(indexedPosts.length > 0);
  assert.equal(indexedPosts.some((post) => post.title === 'A future draft'), false);
  assert.equal(feed.includes('A future draft'), false);
  assert.equal(sitemap.includes('/writing/future-draft/'), false);
  assert.ok(robots.includes('User-agent: *'));
  assert.ok(robots.includes('Sitemap: https://'));
});

test('representative post routes are generated', async () => {
  for (const slug of ['a-small-note', 'learning-in-public', 'quiet-project']) {
    assert.equal(await exists(`writing/${slug}/index.html`), true, `Expected route for ${slug}`);
  }
});

test('generated HTML includes canonical and social metadata', async () => {
  const html = await read('index.html');
  assert.ok(html.includes('<link rel="canonical" href="https://ibnulab.com/"'));
  assert.ok(html.includes('property="og:title"'));
  assert.ok(html.includes('name="twitter:card"'));
  assert.ok(html.includes('application/ld+json'));
});

test('draft-only source text does not leak into generated public files', async () => {
  const files = await walk(dist);
  const publicText = (await Promise.all(files.map(async (file) => {
    if (!['.html', '.json', '.xml', '.txt'].includes(path.extname(file))) return '';
    return readFile(file, 'utf8');
  }))).join('\n');

  assert.equal(publicText.includes('This content is intentionally not public.'), false);
});
