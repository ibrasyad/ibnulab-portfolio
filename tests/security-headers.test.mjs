import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { CONTENT_SECURITY_POLICY, REQUIRED_SECURITY_HEADERS, parseCloudflareHeaders } from '../scripts/security-headers.mjs';

const policy = await readFile(new URL('../public/_headers', import.meta.url), 'utf8');
const parsed = parseCloudflareHeaders(policy);

function directives(value) {
  return new Map(value.split(';').map((entry) => {
    const [name, ...sources] = entry.trim().split(/\s+/);
    return [name, sources];
  }));
}

test('Cloudflare static asset header policy applies to every route', () => {
  assert.equal(parsed.route, '/*');
});

test('baseline browser security headers are present with the intended values', () => {
  for (const [name, value] of Object.entries(REQUIRED_SECURITY_HEADERS)) {
    assert.equal(parsed.headers.get(name), value, 'Unexpected or missing ' + name);
  }
});

test('CSP restricts executable content and embeds to inventoried origins', () => {
  const csp = parsed.headers.get('content-security-policy');
  assert.equal(csp, CONTENT_SECURITY_POLICY);
  const rules = directives(csp);
  assert.deepEqual(rules.get('default-src'), ["'self'"]);
  assert.deepEqual(rules.get('script-src'), ["'self'"]);
  assert.deepEqual(rules.get('script-src-attr'), ["'none'"]);
  assert.deepEqual(rules.get('object-src'), ["'none'"]);
  assert.deepEqual(rules.get('base-uri'), ["'self'"]);
  assert.deepEqual(rules.get('frame-ancestors'), ["'none'"]);
  assert.ok(rules.get('frame-src').includes('https://datastudio.google.com'));
  assert.ok(rules.get('style-src').includes('https://fonts.googleapis.com'));
  assert.ok(!csp.includes("'unsafe-eval'"));
});

test('policy documents the narrow inline-style compatibility exception', () => {
  const rules = directives(CONTENT_SECURITY_POLICY);
  assert.ok(rules.get('style-src').includes("'unsafe-inline'"));
  assert.ok(!rules.get('script-src').includes("'unsafe-inline'"));
});

test('policy avoids enabling browser capabilities not used by the portfolio', () => {
  const permissions = parsed.headers.get('permissions-policy');
  for (const feature of ['camera', 'microphone', 'geolocation', 'payment', 'usb']) {
    assert.match(permissions, new RegExp('(?:^|,\\s*)' + feature + '=\\(\\)'));
  }
});
