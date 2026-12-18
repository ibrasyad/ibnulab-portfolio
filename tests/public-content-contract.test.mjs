import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const dist = path.resolve('dist');
const read = (file) => readFile(path.join(dist, file), 'utf8');
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : [target];
  }));
  return nested.flat();
}
const meta = (html, key, attribute = 'name') => {
  const tag = [...html.matchAll(/<meta\b[^>]*>/gi)]
    .map((match) => match[0])
    .find((value) => value.includes(attribute + '="' + key + '"'));
  return tag?.match(/\bcontent="([^"]+)"/i)?.[1] ?? null;
};

test('every generated HTML document has coherent canonical and social identity metadata', async () => {
  const files = (await walk(dist)).filter((file) => file.endsWith('.html'));
  assert.ok(files.length > 0);
  for (const file of files) {
    const relative = path.relative(dist, file).split(path.sep).join('/');
    const html = await readFile(file, 'utf8');
    const canonical = html.match(/<link\b(?=[^>]*\brel="canonical")(?=[^>]*\bhref="([^"]+)")[^>]*>/i)?.[1];
    assert.ok(canonical, 'Missing canonical URL in ' + relative);
    assert.equal(new URL(canonical).origin, 'https://ibnulab.com', 'Unexpected canonical origin in ' + relative);
    assert.ok(meta(html, 'description'), 'Missing description in ' + relative);
    assert.ok(meta(html, 'og:title', 'property'), 'Missing Open Graph title in ' + relative);
    assert.ok(meta(html, 'og:url', 'property'), 'Missing Open Graph URL in ' + relative);
    assert.ok(meta(html, 'twitter:card'), 'Missing Twitter card type in ' + relative);
    assert.equal(meta(html, 'og:url', 'property'), canonical, 'Open Graph URL must match canonical in ' + relative);
  }
});

test('every published search-index entry has complete article metadata and matching structured data', async () => {
  const posts = JSON.parse(await read('search-index.json'));
  assert.ok(posts.length > 0);
  const urls = posts.map((post) => post.url);
  assert.equal(new Set(urls).size, urls.length, 'Published article URLs must be unique');

  for (const post of posts) {
    for (const field of ['title', 'description', 'category', 'url', 'publishedAt', 'content']) {
      assert.ok(typeof post[field] === 'string' && post[field].trim(), 'Missing ' + field + ' for ' + post.title);
    }
    const route = post.url.split('/').filter(Boolean).join('/');
    const html = await read(route + '/index.html');
    const canonical = 'https://ibnulab.com' + post.url;
    assert.ok(html.includes('<link rel="canonical" href="' + canonical + '"'), 'Canonical mismatch for ' + post.title);
    assert.equal(meta(html, 'og:url', 'property'), canonical, 'Open Graph URL mismatch for ' + post.title);
    assert.ok(meta(html, 'og:image', 'property'), 'Missing social image for ' + post.title);
    assert.ok(meta(html, 'og:image:alt', 'property'), 'Missing social image alt text for ' + post.title);
    assert.ok(meta(html, 'twitter:image:alt'), 'Missing Twitter image alt text for ' + post.title);

    const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    assert.ok(jsonLd, 'Missing JSON-LD for ' + post.title);
    const structured = JSON.parse(jsonLd);
    const graph = structured['@graph'] ?? [structured];
    assert.ok(graph.some((item) => item['@type'] === 'Article'), 'Missing Article entity for ' + post.title);
    assert.ok(graph.some((item) => item['@type'] === 'BreadcrumbList'), 'Missing BreadcrumbList for ' + post.title);
  }
});
