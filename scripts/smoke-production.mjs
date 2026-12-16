import assert from 'node:assert/strict';
import { extractPostSitemapPaths } from './production-smoke-utils.mjs';
import { assertResponseOrigin } from './production-smoke-origin-utils.mjs';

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
  assertResponseOrigin(response.url, base.origin);
  const body = await response.text();
  return { response, body, url: response.url };
}

async function expectStatus(path, expectedStatus = 200) {
  const result = await request(path);
  const diagnosticHeaders = ['server', 'cf-ray', 'cf-mitigated', 'content-type']
    .map((name) => {
      const value = result.response.headers.get(name);
      return value ? name + '=' + value : null;
    })
    .filter(Boolean)
    .join(', ');
  const diagnosticBody = result.body.replace(/\s+/g, ' ').slice(0, 240);
  assert.equal(
    result.response.status,
    expectedStatus,
    path + ': expected HTTP ' + expectedStatus + ', received ' + result.response.status + ' (' + result.url + '). '
      + 'Response headers: ' + (diagnosticHeaders || 'none') + '. Body excerpt: ' + (diagnosticBody || '[empty]'),
  );
  console.log(`PASS ${expectedStatus} ${path}`);
  return result;
}

async function expectRedirect(path, destination) {
  const sourceUrl = new URL(path, base.origin);
  const response = await fetch(sourceUrl, {
    redirect: 'manual',
    signal: AbortSignal.timeout(timeoutMs),
    headers: {
      'user-agent': userAgent,
      accept: 'text/html,application/json,application/xml,text/plain,*/*',
    },
  });
  assert.equal(response.status, 301, path + ' should return a permanent 301 redirect.');
  const location = response.headers.get('location');
  assert.ok(location, path + ' should include a Location header.');
  const target = new URL(location, sourceUrl);
  assert.equal(target.origin, base.origin, path + ' should redirect within the production origin.');
  assert.equal(target.pathname, destination, path + ' should redirect to its canonical Portfolio route.');
  console.log('PASS 301 ' + path + ' -> ' + destination);
}

const migratedLegacySlugs = [
  '2025-10-06-comment-system-in-static-website-like-hugo',
  '2025-10-06-customer-growth-through-profiling',
  '2025-10-06-guest-speaker-revou-masterclass-data-analytics',
  '2025-10-06-meloneats-recipe-finder',
  '2025-10-06-passenger-satisfaction-analysis',
  '2025-10-06-welcome-to-my-world',
  '2025-11-20-gold-price-tracker',
  '2026-07-09-building-more-realistic-synthetic-datasets-for-data-analytics-practice',
];

function getNextPagePath(html) {
  for (const match of html.matchAll(/<a\b([^>]*)>/gi)) {
    const attributes = match[1];
    const rel = attributes.match(/\brel=["']([^"']+)["']/i)?.[1]?.split(/\s+/) ?? [];
    if (!rel.includes('next')) continue;

    const href = attributes.match(/\bhref=["']([^"']+)["']/i)?.[1];
    assert.ok(href, 'Writing archive next-page link must include an href.');
    const url = new URL(href, base.origin);
    assert.equal(url.origin, base.origin, 'Writing archive pagination must stay on the production origin.');
    assert.match(url.pathname, /^\/writing\/page\/\d+\/$/, 'Writing archive next-page link must use the canonical page route.');
    return url.pathname;
  }
  return null;
}

function getProductionPathname(value, label) {
  const url = new URL(value, base.origin);
  assert.equal(url.origin, base.origin, label + ' must use the production origin.');
  return url.pathname;
}

function assertExactUrlSet(name, actualUrls, expectedUrls) {
  assert.equal(new Set(actualUrls).size, actualUrls.length, name + ' must not contain duplicate post URLs.');
  assert.deepEqual(
    [...actualUrls].sort(),
    [...expectedUrls].sort(),
    name + ' must contain exactly the published search-index posts.',
  );
}

// Keep the initial requests sequential to avoid burst-triggered edge controls.
const home = await expectStatus('/');
const archive = await expectStatus('/writing/');
const about = await expectStatus('/about/');
const contact = await expectStatus('/contact/');
const projectCategory = await expectStatus('/writing/category/project/');
const robots = await expectStatus('/robots.txt');
const sitemap = await expectStatus('/sitemap.xml');
const rss = await expectStatus('/rss.xml');
const searchIndex = await expectStatus('/search-index.json');

assert.match(home.body, /<link[^>]+rel=["']canonical["'][^>]+href=["']https:\/\/ibnulab\.com\//i);
assert.match(about.body, /<h1[^>]*>About<\/h1>/i, 'About page should render its page heading.');
assert.match(contact.body, /<h1[^>]*>Contact<\/h1>/i, 'Contact page should render its page heading.');
assert.match(contact.body, /href=["']mailto:/i, 'Contact page should expose the approved email link.');
assert.match(contact.body, /linkedin\.com\/in\/ibnu-rasyad/i, 'Contact page should expose the approved LinkedIn link.');
assert.match(contact.body, /github\.com\/ibrasyad/i, 'Contact page should expose the approved GitHub link.');
assert.match(projectCategory.body, /<h1[^>]*>Project<\/h1>/i, 'Project category archive should render its canonical heading.');
assert.match(robots.body, /User-agent:\s*\*/i);
assert.match(robots.body, /Sitemap:\s*https:\/\//i);
assert.match(sitemap.body, /https:\/\/ibnulab\.com\//);
assert.match(rss.body, /<rss[\s>]/i);

const posts = JSON.parse(searchIndex.body);
assert.ok(Array.isArray(posts), 'search-index.json should be an array.');
assert.ok(posts.length > 0, 'search-index.json should contain published posts.');

const archivePages = [archive.body];
const visitedArchivePaths = new Set(['/writing/']);
let nextPagePath = getNextPagePath(archive.body);

while (nextPagePath) {
  assert.ok(!visitedArchivePaths.has(nextPagePath), 'Writing archive pagination loop detected at ' + nextPagePath + '.');
  assert.ok(visitedArchivePaths.size < 100, 'Writing archive pagination exceeded the 100-page safety limit.');
  visitedArchivePaths.add(nextPagePath);
  const result = await expectStatus(nextPagePath);
  archivePages.push(result.body);
  nextPagePath = getNextPagePath(result.body);
}

const archiveHtml = archivePages.join('\n');

const searchUrls = posts.map((post) => getProductionPathname(post.url, 'Search index URL'));
const archiveRows = [...archiveHtml.matchAll(/<article\b[^>]*\bclass=["']([^"']*\bpost-row\b[^"']*)["'][^>]*>([\s\S]*?)<\/article>/gi)];
const archiveUrls = archiveRows.map((match) => {
  const href = match[2].match(/\bhref=["'](\/writing\/[^"']+\/)["']/i)?.[1];
  assert.ok(href, 'Every production Writing archive row must link to a post.');
  return getProductionPathname(href, 'Writing archive URL');
});
const rssUrls = [...rss.body.matchAll(/<guid\s+isPermaLink=["']true["']>([^<]+)<\/guid>/gi)]
  .map((match) => getProductionPathname(match[1], 'RSS URL'));
const sitemapUrls = extractPostSitemapPaths(sitemap.body, base.origin);

assertExactUrlSet('Writing archive', archiveUrls, searchUrls);
assertExactUrlSet('RSS', rssUrls, searchUrls);
assertExactUrlSet('Sitemap', sitemapUrls, searchUrls);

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

for (const slug of migratedLegacySlugs) {
  await expectRedirect(`/posts/${slug}/`, `/writing/${slug}/`);
}

await expectRedirect('/writing/category/projects/', '/writing/category/project/');

await expectStatus('/__ibnulab_production_smoke_missing_route__', 404);

console.log(`All production smoke checks passed for ${posts.length} published posts across ${archivePages.length} archive page(s).`);
