import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { REQUIRED_SECURITY_HEADERS, parseCloudflareHeaders } from '../scripts/security-headers.mjs';

const policy = await readFile(new URL('../public/_headers', import.meta.url), 'utf8');
const parsed = parseCloudflareHeaders(policy);

test('Cloudflare static asset header policy applies to every route', () => {
  assert.equal(parsed.route, '/*');
});

test('baseline browser security headers are present with the intended values', () => {
  for (const [name, value] of Object.entries(REQUIRED_SECURITY_HEADERS)) {
    assert.equal(parsed.headers.get(name), value, 'Unexpected or missing ' + name);
  }
});

test('policy avoids enabling browser capabilities not used by the portfolio', () => {
  const permissions = parsed.headers.get('permissions-policy');
  for (const feature of ['camera', 'microphone', 'geolocation', 'payment', 'usb']) {
    assert.match(permissions, new RegExp('(?:^|,\\s*)' + feature + '=\\(\\)'));
  }
});

test('policy does not introduce an unvalidated Content Security Policy', () => {
  assert.equal(parsed.headers.has('content-security-policy'), false);
});
