import { REQUIRED_SECURITY_HEADERS } from './security-headers.mjs';

/** Return exact-value policy violations from a Fetch API Headers object or plain header map. */
export function inspectSecurityHeaders(headers, { requireHsts = true } = {}) {
  const normalized = new Map();
  if (headers && typeof headers.forEach === 'function') {
    headers.forEach((value, name) => normalized.set(name.toLowerCase(), String(value).trim()));
  } else {
    for (const [name, value] of Object.entries(headers ?? {})) {
      normalized.set(name.toLowerCase(), String(value).trim());
    }
  }

  const issues = [];
  for (const [name, expected] of Object.entries(REQUIRED_SECURITY_HEADERS)) {
    if (!requireHsts && name === 'strict-transport-security') continue;
    const actual = normalized.get(name);
    if (actual === undefined) issues.push({ name, expected, actual: null, reason: 'missing' });
    else if (actual !== expected) issues.push({ name, expected, actual, reason: 'mismatch' });
  }
  return issues;
}

export function assertSecurityHeaders(headers, options) {
  const issues = inspectSecurityHeaders(headers, options);
  if (issues.length) {
    const details = issues.map(({ name, expected, actual, reason }) =>
      reason === 'missing'
        ? `${name}: missing (expected "${expected}")`
        : `${name}: expected "${expected}", received "${actual}"`,
    );
    throw new Error('HTTP security-header verification failed:\n- ' + details.join('\n- '));
  }
  return true;
}
