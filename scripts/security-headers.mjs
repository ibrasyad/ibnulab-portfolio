export const REQUIRED_SECURITY_HEADERS = Object.freeze({
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-frame-options': 'DENY',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'strict-transport-security': 'max-age=31536000',
  'cross-origin-opener-policy': 'same-origin',
  'x-permitted-cross-domain-policies': 'none',
});

/** Parse the simple route/header subset used by Cloudflare Workers _headers. */
export function parseCloudflareHeaders(source) {
  let route = null;
  const headers = new Map();

  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    if (line.startsWith('/')) {
      if (route !== null) throw new Error('Only one route block is expected in the security header policy');
      route = line;
      continue;
    }

    const separator = line.indexOf(':');
    if (separator < 1 || route === null) {
      throw new Error('Invalid Cloudflare _headers entry: ' + line);
    }

    const name = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();
    if (!name || !value) throw new Error('Security header names and values must not be empty');
    if (headers.has(name)) throw new Error('Duplicate security header: ' + name);
    headers.set(name, value);
  }

  return { route, headers };
}
