import test from 'node:test';
import assert from 'node:assert/strict';
import { assertSecurityHeaders, inspectSecurityHeaders } from '../scripts/response-security-headers.mjs';
import { REQUIRED_SECURITY_HEADERS } from '../scripts/security-headers.mjs';

test('accepts the complete deployed security-header policy independent of header casing', () => {
  const headers = Object.fromEntries(
    Object.entries(REQUIRED_SECURITY_HEADERS).map(([name, value]) => [name.toUpperCase(), value]),
  );
  assert.deepEqual(inspectSecurityHeaders(headers), []);
  assert.equal(assertSecurityHeaders(headers), true);
});

test('reports missing and mismatched response headers with expected and actual values', () => {
  const headers = { 'x-frame-options': 'SAMEORIGIN', 'x-content-type-options': 'nosniff' };
  const issues = inspectSecurityHeaders(headers);
  assert.ok(issues.some(({ name, reason }) => name === 'x-frame-options' && reason === 'mismatch'));
  assert.ok(issues.some(({ name, reason }) => name === 'referrer-policy' && reason === 'missing'));
  assert.throws(() => assertSecurityHeaders(headers), /HTTP security-header verification failed/);
});

test('can omit HSTS only when a caller explicitly identifies a non-HTTPS response', () => {
  const headers = Object.fromEntries(Object.entries(REQUIRED_SECURITY_HEADERS).filter(([name]) => name !== 'strict-transport-security'));
  assert.deepEqual(inspectSecurityHeaders(headers, { requireHsts: false }), []);
  assert.ok(inspectSecurityHeaders(headers, { requireHsts: true }).some(({ name }) => name === 'strict-transport-security'));
});
