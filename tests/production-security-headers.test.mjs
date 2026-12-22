import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { REQUIRED_SECURITY_HEADERS, parseCloudflareHeaders } from '../scripts/security-headers.mjs';

test('built Worker assets include the complete Cloudflare security header policy', async () => {
  const [source, built] = await Promise.all([
    readFile(new URL('../public/_headers', import.meta.url), 'utf8'),
    readFile(new URL('../dist/_headers', import.meta.url), 'utf8'),
  ]);

  assert.equal(built, source, 'Cloudflare _headers must be copied unchanged into dist');
  const parsed = parseCloudflareHeaders(built);
  assert.equal(parsed.route, '/*');

  for (const [name, value] of Object.entries(REQUIRED_SECURITY_HEADERS)) {
    assert.equal(parsed.headers.get(name), value, 'Built policy is missing or changes ' + name);
  }
});
