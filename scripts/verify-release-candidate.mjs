import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { REQUIRED_SECURITY_HEADERS, parseCloudflareHeaders } from './security-headers.mjs';

const dist = path.resolve('dist');
const read = (file) => readFile(path.join(dist, file), 'utf8');
const required = [
  'index.html',
  'writing/index.html',
  'about/index.html',
  'contact/index.html',
  '404.html',
  'robots.txt',
  'rss.xml',
  'sitemap.xml',
  'search-index.json',
  '_headers',
];

for (const file of required) await access(path.join(dist, file));

const sourceHeaders = await readFile('public/_headers', 'utf8');
const builtHeaders = await read('_headers');
assert.equal(builtHeaders, sourceHeaders, 'Cloudflare security header policy must be copied unchanged into dist');
const parsedHeaders = parseCloudflareHeaders(builtHeaders);
assert.equal(parsedHeaders.route, '/*', 'Security headers must cover every static route');
for (const [name, value] of Object.entries(REQUIRED_SECURITY_HEADERS)) {
  assert.equal(parsedHeaders.headers.get(name), value, 'Missing or changed security header: ' + name);
}

const config = JSON.parse(await readFile('wrangler.jsonc', 'utf8'));
assert.equal(config.name, 'ibnulab-portfolio', 'Unexpected Cloudflare Worker name');
assert.equal(config.assets?.directory, './dist', 'Worker assets must point to the generated dist directory');
assert.equal(config.assets?.not_found_handling, '404-page', 'Worker must preserve the generated HTTP 404 page');

const [indexText, sitemap, rss, robots, notFound] = await Promise.all([
  read('search-index.json'),
  read('sitemap.xml'),
  read('rss.xml'),
  read('robots.txt'),
  read('404.html'),
]);
const posts = JSON.parse(indexText);
assert.ok(Array.isArray(posts) && posts.length > 0, 'Expected a non-empty published search index');
assert.ok(robots.includes('Sitemap: https://ibnulab.com/sitemap.xml'), 'robots.txt must identify the production sitemap');
assert.ok(sitemap.includes('<loc>https://ibnulab.com/</loc>'), 'Sitemap must contain the production homepage');
assert.ok(notFound.includes('name="robots" content="noindex,follow"'), '404 page must remain excluded from indexing');

const seen = new Set();
for (const post of posts) {
  assert.ok(typeof post.url === 'string' && post.url.startsWith('/writing/'), 'Unexpected indexed post URL');
  assert.ok(!seen.has(post.url), 'Duplicate indexed post URL: ' + post.url);
  seen.add(post.url);
  const route = post.url.split('/').filter(Boolean).join('/');
  await access(path.join(dist, route, 'index.html'));
  const absolute = 'https://ibnulab.com' + post.url;
  assert.ok(sitemap.includes('<loc>' + absolute + '</loc>'), 'Sitemap is missing ' + post.url);
  assert.ok(rss.includes(absolute), 'RSS is missing ' + post.url);
}

console.log('Release candidate preflight passed.');
console.log('- Cloudflare Worker target and static-assets configuration are consistent.');
console.log('- Required public routes and discovery files are present.');
console.log('- ' + posts.length + ' published article routes are present in the build, RSS, and sitemap.');
console.log('- The custom 404 page is marked noindex.');
console.log('- All required HTTP security headers are present in the built Cloudflare _headers policy.');
console.log('This validates build artifacts only; it does not deploy or verify the live Worker.');
