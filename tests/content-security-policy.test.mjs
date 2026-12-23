import test from 'node:test';
import assert from 'node:assert/strict';
import { CONTENT_SECURITY_POLICY, parseCloudflareHeaders } from '../scripts/security-headers.mjs';
import { readFile } from 'node:fs/promises';

const source = await readFile(new URL('../public/_headers', import.meta.url), 'utf8');
const policy = parseCloudflareHeaders(source).headers.get('content-security-policy');

function parseDirectives(value) {
  return new Map(value.split(';').map((entry) => {
    const [name, ...sources] = entry.trim().split(/\s+/);
    return [name, sources];
  }));
}

test('enforced CSP is identical in the Cloudflare header file and release contract', () => {
  assert.equal(policy, CONTENT_SECURITY_POLICY);
});

test('scripts, objects, framing, forms, and base URLs use restrictive directives', () => {
  const rules = parseDirectives(policy);
  assert.deepEqual(rules.get('default-src'), ["'self'"]);
  assert.deepEqual(rules.get('script-src'), ["'self'"]);
  assert.deepEqual(rules.get('script-src-attr'), ["'none'"]);
  assert.deepEqual(rules.get('object-src'), ["'none'"]);
  assert.deepEqual(rules.get('frame-ancestors'), ["'none'"]);
  assert.deepEqual(rules.get('base-uri'), ["'self'"]);
  assert.deepEqual(rules.get('form-action'), ["'self'"]);
  assert.ok(!policy.includes("'unsafe-eval'"));
  assert.ok(!rules.get('script-src').includes("'unsafe-inline'"));
});

test('only inventoried third-party font and dashboard origins are allowed', () => {
  const rules = parseDirectives(policy);
  assert.ok(rules.get('style-src').includes('https://fonts.googleapis.com'));
  assert.ok(rules.get('font-src').includes('https://fonts.gstatic.com'));
  assert.deepEqual(rules.get('frame-src'), [
    'https://datastudio.google.com',
    'https://lookerstudio.google.com',
  ]);
  assert.deepEqual(rules.get('connect-src'), ["'self'"]);
});

test('inline styles remain allowed for Astro component output, without allowing inline scripts', () => {
  const rules = parseDirectives(policy);
  assert.ok(rules.get('style-src').includes("'unsafe-inline'"));
  assert.ok(!rules.get('script-src').includes("'unsafe-inline'"));
});
