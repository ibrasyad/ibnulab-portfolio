import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [home, contact, notFound] = await Promise.all([
  readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/pages/contact.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/pages/404.astro', import.meta.url), 'utf8'),
]);

test('homepage hero offers both writing and direct contact actions', () => {
  assert.match(home, /class="hero-actions"/);
  assert.match(home, /href="\\/contact\\/">Get in touch/);
  assert.match(home, /href=\\{hero\\.ctaHref\\}/);
});

test('homepage hero and About calls to action have 44px minimum touch targets', () => {
  assert.match(home, /\\.action\\{[^}]*display:inline-flex;align-items:center;min-height:44px/);
  assert.match(home, /\\.about__copy>a\\{[^}]*display:inline-flex;align-items:center;min-height:44px/);
  assert.match(home, /\\.hero-actions\\{[^}]*display:flex;flex-wrap:wrap/);
});

test('homepage section navigation links have 44px minimum touch targets', () => {
  assert.match(home, /\\.section-head>a\\{[^}]*display:inline-flex;align-items:center;min-height:44px/);
});

test('contact actions have 44px minimum touch targets', () => {
  assert.match(contact, /\\.email\\{[^}]*min-height:44px/);
  assert.match(contact, /\\.contact nav a\\{[^}]*min-height:44px/);
});

test('404 recovery links have 44px minimum touch targets', () => {
  assert.match(notFound, /\\.actions a\\{[^}]*min-height:44px/);
});
