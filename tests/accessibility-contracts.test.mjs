import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [layout, header, contact, styles] = await Promise.all([
  readFile(new URL('../src/layouts/BaseLayout.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/SiteHeader.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/pages/contact.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'),
]);

test('shared layout provides a skip link and a programmatically focusable main landmark', () => {
  assert.match(layout, /<a class="skip-link" href="#main-content">Skip to content<\/a>/);
  assert.match(layout, /<main id="main-content" tabindex="-1">/);
});

test('search dialog has a native modal role, accessible name, and labelled input', () => {
  assert.match(header, /<dialog id="site-search-dialog" class="search-dialog" aria-labelledby="search-dialog-title">/);
  assert.match(header, /<h2 id="search-dialog-title">Search Ibnulab<\/h2>/);
  assert.match(header, /<label class="visually-hidden" for="site-search-input">Search writing<\/label>/);
  assert.match(header, /<input id="site-search-input"[^>]*aria-controls="search-results"[^>]*aria-describedby="search-dialog-hint"/);
  assert.match(header, /<button class="icon-button search-close" type="button" aria-label="Close search">/);
});

test('search results announce updates through a named polite live region', () => {
  assert.match(header, /<div id="search-results" class="search-results" role="region" aria-label="Search results" aria-live="polite"><\/div>/);
  assert.match(header, /prompt\.textContent = 'Search published writing by title, topic, or keyword\.'/);
  assert.match(header, /empty\.textContent = 'No matches yet\. Try another word or phrase\.'/);
  assert.match(header, /searchResults\.textContent = 'Search is temporarily unavailable\./);
});

test('search dialog opens modally, moves focus inside, and restores the invoking control', () => {
  assert.match(header, /searchDialog\.showModal\(\)/);
  assert.match(header, /window\.requestAnimationFrame\(\(\) => searchInput\?\.focus\(\)\)/);
  assert.match(header, /searchDialog\?\.addEventListener\('close',[\s\S]*searchReturnFocus = null/);
  assert.match(header, /returnFocus\?\.isConnected && !returnFocus\.closest\('\[hidden\]'\)/);
  assert.match(header, /returnFocus\.focus\(\)/);
  assert.match(header, /document\.querySelector\('\.search-close'\)\?\.addEventListener\('click', \(\) => searchDialog\?\.close\(\)\)/);
});

test('mobile navigation exposes its controlled state and starts hidden', () => {
  assert.match(header, /<button class="icon-button menu-trigger" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-navigation">/);
  assert.match(header, /<nav id="mobile-navigation" class="mobile-nav" aria-label="Mobile navigation" hidden>/);
  assert.match(header, /menuButton\.setAttribute\('aria-expanded', 'true'\)/);
  assert.match(header, /menuButton\.setAttribute\('aria-expanded', 'false'\)/);
  assert.match(header, /mobileNav\.hidden = false/);
  assert.match(header, /mobileNav\.hidden = true/);
});

test('mobile navigation backdrop is decorative and hidden when inactive', () => {
  assert.match(header, /<div class="mobile-nav-backdrop" aria-hidden="true" hidden><\/div>/);
  assert.match(header, /mobileNavBackdrop\.hidden = header\?\.dataset\.mobileMenuMode !== 'drawer'/);
  assert.match(header, /mobileNavBackdrop\?\.addEventListener\('click', \(\) => closeMenu\(\)\)/);
});

test('contact links opening new tabs declare safe relationship attributes', () => {
  const externalLinks = [...contact.matchAll(/<a\\b[^>]*target="_blank"[^>]*>/g)].map(([tag]) => tag);
  assert.ok(externalLinks.length > 0, 'Expected at least one external contact link');
  for (const tag of externalLinks) {
    assert.match(tag, /rel="[^"]*noopener[^"]*"/, 'New-tab links must prevent opener access');
    assert.match(tag, /rel="[^"]*noreferrer[^"]*"/, 'New-tab links must suppress referrer leakage');
  }
});

test('interactive controls and links retain a visible keyboard focus indicator', () => {
  assert.match(styles, /:focus-visible\s*\{/);
  assert.match(styles, /:focus-visible\s*\{[^}]*outline:/);
  assert.match(styles, /@media\s*\(forced-colors:\s*active\)/);
});
