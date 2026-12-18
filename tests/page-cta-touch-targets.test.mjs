import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [home, contact, notFound] = await Promise.all([
  readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/pages/contact.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/pages/404.astro', import.meta.url), 'utf8'),
]);

test('homepage hero offers both writing and direct contact actions', () => {
  assert.ok(home.includes('class="hero-actions"'));
  assert.ok(home.includes('href="/contact/">Get in touch'));
  assert.ok(home.includes('href={hero.ctaHref}'));
});

test('homepage hero and About calls to action have 44px minimum touch targets', () => {
  assert.ok(home.includes('.action{display:inline-flex;align-items:center;min-height:44px'));
  assert.ok(home.includes('.about__copy>a{display:inline-flex;align-items:center;min-height:44px'));
  assert.ok(home.includes('.hero-actions{display:flex;flex-wrap:wrap'));
});

test('homepage section navigation links have 44px minimum touch targets', () => {
  assert.ok(home.includes('.section-head>a{display:inline-flex;align-items:center;min-height:44px'));
});

test('contact actions have 44px minimum touch targets', () => {
  assert.ok(contact.includes('.email{display:inline-flex;align-items:center;justify-content:center;min-height:44px'));
  assert.ok(contact.includes('.contact nav a{display:inline-flex;align-items:center;min-height:44px'));
});

test('404 recovery links have 44px minimum touch targets', () => {
  assert.ok(notFound.includes('.actions a{display:inline-flex;align-items:center;justify-content:center;min-height:44px'));
});
