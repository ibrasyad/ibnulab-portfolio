import assert from 'node:assert/strict';

const rawBaseUrl = process.env.PREVIEW_BASE_URL?.trim();
assert.ok(rawBaseUrl, 'Set PREVIEW_BASE_URL to the Cloudflare preview URL.');

const base = new URL(rawBaseUrl);
assert.equal(base.protocol, 'https:', 'Preview URL must use HTTPS.');
assert.ok(base.hostname.endsWith('.workers.dev'), 'Social crawler smoke only accepts Cloudflare workers.dev previews.');

const targets = [
  '/',
  '/about/',
  '/contact/',
  '/writing/2025-10-06-welcome-to-my-world/',
  '/writing/2025-11-20-gold-price-tracker/',
  '/writing/2025-10-06-comment-system-in-static-website-like-hugo/',
];
const crawlers = [
  ['Facebook', 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)'],
  ['X', 'Twitterbot/1.0'],
  ['LinkedIn', 'LinkedInBot/1.0'],
  ['Slack', 'Slackbot-LinkExpanding 1.0 (+https://api.slack.com/robots)'],
];

function readAttribute(tag, name) {
  const attributes = tag.matchAll(/([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g);
  for (const match of attributes) {
    if (match[1].toLowerCase() === name.toLowerCase()) return match[2] ?? match[3] ?? null;
  }
  return null;
}

function meta(html, key, attribute = 'property') {
  const tags = [...html.matchAll(/<meta\b[^>]*>/gi)].map(([tag]) => tag);
  const tag = tags.find((value) => readAttribute(value, attribute) === key);
  return tag ? readAttribute(tag, 'content') : null;
}

async function get(url, userAgent) {
  const response = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(15_000),
    headers: { 'user-agent': userAgent, accept: 'text/html,application/xhtml+xml,image/avif,image/webp,image/*,*/*;q=0.8' },
  });
  assert.equal(new URL(response.url).origin, base.origin, 'Crawler request must remain on the selected preview origin.');
  return response;
}

for (const [crawler, userAgent] of crawlers) {
  for (const path of targets) {
    const pageUrl = new URL(path, base.origin);
    const response = await get(pageUrl, userAgent);
    assert.equal(response.status, 200, crawler + ': ' + path + ' should return HTTP 200.');
    assert.match(response.headers.get('content-type') ?? '', /text\/html/i, crawler + ': ' + path + ' should return HTML.');
    const html = await response.text();

    for (const [key, attribute] of [
      ['og:title', 'property'],
      ['og:description', 'property'],
      ['og:url', 'property'],
      ['og:image', 'property'],
      ['og:image:alt', 'property'],
      ['twitter:card', 'name'],
      ['twitter:image', 'name'],
      ['twitter:image:alt', 'name'],
    ]) {
      assert.ok(meta(html, key, attribute), crawler + ': ' + path + ' is missing ' + key + '.');
    }

    assert.equal(meta(html, 'og:url'), 'https://ibnulab.com' + path, crawler + ': canonical Open Graph URL must use the production origin.');
    assert.equal(meta(html, 'twitter:card', 'name'), 'summary_large_image', crawler + ': expected a large image Twitter card.');

    const imageUrl = new URL(meta(html, 'og:image'), 'https://ibnulab.com');
    const twitterImageUrl = new URL(meta(html, 'twitter:image', 'name'), 'https://ibnulab.com');
    assert.equal(imageUrl.origin, 'https://ibnulab.com', crawler + ': Open Graph image must use the production canonical origin.');
    assert.equal(twitterImageUrl.href, imageUrl.href, crawler + ': Twitter and Open Graph images must match.');

    // Metadata intentionally publishes production URLs. Fetch the same asset path
    // through the commit-matched preview origin to validate preview delivery without
    // rewriting canonical metadata for social platforms.
    const previewImageUrl = new URL(imageUrl.pathname + imageUrl.search, base.origin);
    const imageResponse = await get(previewImageUrl, userAgent);
    assert.equal(imageResponse.status, 200, crawler + ': social image for ' + path + ' should return HTTP 200 from the preview.');
        assert.ok((imageResponse.headers.get('content-type') ?? '').toLowerCase().startsWith('image/'), crawler + ': social image must have an image content type.');
    await imageResponse.body?.cancel();

    console.log('PASS ' + crawler + ' ' + path + ' — metadata and image are crawler-accessible');
  }
}

console.log('All social crawler preview checks passed. This verifies HTTP delivery and metadata, not third-party debugger rendering.');
