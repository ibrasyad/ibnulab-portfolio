import assert from 'node:assert/strict';
import { assertPreviewResponseOrigin } from './preview-smoke-utils.mjs';
import { assertSecurityHeaders } from './response-security-headers.mjs';

const rawBaseUrl = process.env.PREVIEW_BASE_URL?.trim();
assert.ok(rawBaseUrl, 'Set PREVIEW_BASE_URL to the Cloudflare preview URL.');

const base = new URL(rawBaseUrl);
assert.equal(base.protocol, 'https:', 'Preview URL must use HTTPS.');
assert.ok(base.hostname.endsWith('.workers.dev'), 'This smoke test only accepts Cloudflare workers.dev preview hosts.');

const userAgent = 'IbnulabPortfolioPreviewSmoke/1.0';
const timeoutMs = 15_000;

async function request(path) {
  const url = new URL(path, base.origin);
  const response = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(timeoutMs),
    headers: { 'user-agent': userAgent, accept: 'text/html,application/json,application/xml,text/plain,*/*' },
  });
  assertPreviewResponseOrigin(response.url, base.origin);
  const body = await response.text();
  return { response, body, url: response.url };
}

async function expectStatus(path, expectedStatus = 200, verifyHeaders = false) {
  const result = await request(path);
  assert.equal(result.response.status, expectedStatus, `${path}: expected HTTP ${expectedStatus}, received ${result.response.status} (${result.url})`);
  if (verifyHeaders) {
    assertSecurityHeaders(result.response.headers, { requireHsts: new URL(result.url).protocol === 'https:' });
    console.log(`PASS security headers ${path}`);
  }
  console.log(`PASS ${expectedStatus} ${path}`);
  return result;
}

const pages = [
  '/',
  '/writing/',
  '/writing/2025-10-06-welcome-to-my-world/',
  '/writing/2025-11-20-gold-price-tracker/',
  '/writing/2025-10-06-comment-system-in-static-website-like-hugo/',
  '/about/',
  '/contact/',
];

const pageResults = [];
for (const path of pages) pageResults.push([path, await expectStatus(path, 200, true)]);

const favicon = await expectStatus('/favicon.svg', 200, true);
assert.match(favicon.response.headers.get('content-type') ?? '', /image\/svg\+xml/i, 'favicon should be served as SVG.');

const robots = await expectStatus('/robots.txt');
const sitemap = await expectStatus('/sitemap.xml');
const rss = await expectStatus('/rss.xml');
const searchIndex = await expectStatus('/search-index.json');

assert.match(robots.body, /User-agent:\s*\*/i, 'robots.txt should include a wildcard user-agent rule.');
assert.match(robots.body, /Sitemap:\s*https:\/\//i, 'robots.txt should advertise an HTTPS sitemap.');
assert.match(sitemap.body, /https:\/\/ibnulab\.com\//, 'sitemap.xml should use the production canonical origin.');
assert.match(rss.body, /<rss[\s>]/i, 'rss.xml should contain an RSS document.');
const indexedPosts = JSON.parse(searchIndex.body);
assert.ok(Array.isArray(indexedPosts), 'search-index.json should be an array.');
assert.ok(indexedPosts.length > 0, 'search-index.json should contain published content.');

for (const [path, result] of pageResults) {
  if (path === '/') {
    assert.match(result.body, /<link[^>]+rel=["']canonical["'][^>]+href=["']https:\/\/ibnulab\.com\//i, 'Homepage canonical URL should use the production origin.');
  }
}

for (const [name, body] of [
  ['search-index.json', searchIndex.body],
  ['rss.xml', rss.body],
  ['sitemap.xml', sitemap.body],
]) {
  assert.ok(!body.includes('A future draft'), `${name} must not expose future-dated draft content.`);
  assert.ok(!body.includes('/writing/future-draft/'), `${name} must not expose the future-draft route.`);
}

await expectStatus('/__ibnulab_preview_smoke_missing_route__', 404);

console.log('All preview HTTP smoke checks passed, including the enforced CSP and full security-header policy on HTML and a static asset.');
