import test from 'node:test';
import assert from 'node:assert/strict';
import { extractPostSitemapPaths } from '../scripts/production-smoke-utils.mjs';

test('extracts only published post routes from a sitemap with static pages', () => {
  const xml = `<?xml version="1.0"?><urlset>
    <url><loc>https://ibnulab.com/</loc></url>
    <url><loc>https://ibnulab.com/writing/</loc></url>
    <url><loc>https://ibnulab.com/about/</loc></url>
    <url><loc>https://ibnulab.com/contact/</loc></url>
    <url><loc>https://ibnulab.com/writing/a-small-note/</loc></url>
    <url><loc>https://ibnulab.com/writing/welcome-to-my-world/</loc></url>
  </urlset>`;
  assert.deepEqual(extractPostSitemapPaths(xml, 'https://ibnulab.com'), [
    '/writing/a-small-note/',
    '/writing/welcome-to-my-world/',
  ]);
});

test('rejects sitemap URLs outside the expected production origin', () => {
  const xml = '<urlset><url><loc>https://attacker.example/writing/post/</loc></url></urlset>';
  assert.throws(() => extractPostSitemapPaths(xml, 'https://ibnulab.com'), /expected production origin/);
});
