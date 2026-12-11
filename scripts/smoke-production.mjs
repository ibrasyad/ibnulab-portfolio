import assert from 'node:assert/strict';

const base = new URL('https://ibnulab.com');
const userAgent = 'IbnulabPortfolioProductionSmoke/1.0';
const timeoutMs = 15_000;

async function request(path) {
  const url = new URL(path, base.origin);
  const response = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      'user-agent': userAgent,
      accept: 'text/html,application/json,application/xml,text/plain,*/*',
    },
  });
  const body = await response.text();
  return { response, body, url: response.url };
}

async function expectStatus(path, expectedStatus = 200) {
  const result = await request(path);
  assert.equal(
    result.response.status,
    expectedStatus,
    `${path}: expected HTTP ${expectedStatus}, received ${result.response.status} (${result.url})`,
  );
  console.log(`PASS ${expectedStatus} ${path}`);
  return result;
}

function getNextPagePath(html) {
  for (const match of html.matchAll(/<a\\b([^>]*)>/gi)) {
    const attributes = match[1];
    const rel = attributes.match(/\\brel=["']([^"']+)["']/i)?.[1]?.split(/\\s+/) ?? [];
    if (!rel.includes('next')) continue;

    const href = attributes.match(/\\bhref=["']([^"']+)["']/i)?.[1];
    assert.ok(href, 'Writing archive next-page link must include an href.');
    const url = new URL(href, base.origin);
    assert.equal(url.origin, base.origin, 'Writing archive pagination must stay on the production origin.');
    assert.match(url.pathname, /^\\/writing\\/page\\/\\d+\\/$/, 'Writing archive next-page link must use the canonical page route.');
    return url.pathname;
  }
  return null;
}

const [home, archive, robconst archivePages = [archive.body];
const visitedArchivePaths = new Set(['/writing/']);
let nextPagePath = getNextPagePath(archive.body);

while (nextPagePath) {
  assert.ok(!visitedArchivePaths.has(nextPagePath), `Writing archive pagination loop detected at ${nextPagePath}.`);
  assert.ok(visitedArchivePaths.size < 100, 'Writing archive pagination exceeded the 100-page safety limit.');
  visitedArchivePaths.add(nextPagePath);
  const result = await expectStatus(nextPagePath);
  archivePages.push(result.body);
  nextPagePath = getNextPagePath(result.body);
}

const archiveHtml = archivePages.join('\\n');
][^>]+href=["']https:\/\/ibnulab\.com\//i);
assert.match(robots.body, /User-agent:\s*\*/i);
assert.match(robots.body, /Sitemap:\s*https:\/\//i);
assert.match(sitemap.body, /https:\/\/ibnulab\.com\//);
assert.match(rss.body, /<rss[\s>]/i);

const posts = JSON.parse(searchIndex.body);
assert.ok(Array.isArray(posts), 'search-index.json should be an array.');
assert.ok(posts.length > 0, 'search-index.json should contain published posts.');

const pageCount = Math.max(1, Math.ceil(posts.length / 10));
const archivePages = [archive.body];
for (let page = 2; page <= pageCount; page += 1) {
  const result = await expectStatus(`/writing/page/${page}/`);
  archivePages.push(result.body);
}
const archiveHtml = archivePages.join('\n');

for (const post of posts) {
  assert.ok(post.url, `Search index entry "${post.title}" must include a URL.`);
  const canonicalUrl = new URL(post.url, base.origin).href;
  assert.ok(archiveHtml.includes(`href="${post.url}"`), `Writing archive must link to ${post.title} (${post.url}).`);
  assert.ok(rss.body.includes(canonicalUrl), `RSS must include ${post.title}.`);
  assert.ok(sitemap.body.includes(`<loc>${canonicalUrl}</loc>`), `Sitemap must include ${post.title}.`);
  await expectStatus(post.url);
}

assert.ok(
  posts.some((post) => post.url === '/writing/a-small-note/'),
  'The published MDX note must appear in the production search index.',
);
assert.ok(
  archiveHtml.includes('/writing/a-small-note/'),
  'The published MDX note must appear in the production Writing archive.',
);

await expectStatus('/__ibnulab_production_smoke_missing_route__', 404);

console.log(`All production smoke checks passed for ${posts.length} published posts across ${archivePages.length} archive page(s).`);
