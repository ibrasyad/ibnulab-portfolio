import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [header, styles, config] = await Promise.all([
  readFile(new URL('../src/components/SiteHeader.astro', import.meta.url), 'utf8'),
  readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8'),
  readFile(new URL('../src/config/site.ts', import.meta.url), 'utf8'),
]);

test('mobile navigation exposes all documented site-owner presentation modes', () => {
  assert.match(config, /type MobileMenuMode = 'fullscreen' \| 'drawer' \| 'dropdown'/);
  assert.match(header, /data-mobile-menu-mode=\{header\.mobileMenuMode\}/);
  assert.match(styles, /data-mobile-menu-mode='drawer'/);
  assert.match(styles, /data-mobile-menu-mode='dropdown'/);
});

test('drawer navigation has a dismissible backdrop while all modes retain keyboard dismissal', () => {
  assert.match(header, /mobileNavBackdrop\.hidden = header\?\.dataset\.mobileMenuMode !== 'drawer'/);
  assert.match(header, /mobileNavBackdrop\?\.addEventListener\('click', \(\) => closeMenu\(\)\)/);
  assert.match(header, /event\.key === 'Escape'.*closeMenu\(\)/);
  assert.match(header, /mobileNav\.querySelector\('a'\)\?\.focus\(\)/);
});

test('dropdown navigation dismisses on outside interaction without stealing focus', () => {
  assert.match(header, /header\?\.dataset\.mobileMenuMode !== 'dropdown'/);
  assert.match(header, /document\.addEventListener\('pointerdown'/);
  assert.match(header, /mobileNav\?\.contains\(target\) \|\| menuButton\?\.contains\(target\)/);
  assert.match(header, /closeMenu\(false\)/);
});

test('mobile navigation closes when the viewport crosses into desktop layout', () => {
  assert.match(header, /matchMedia\('\(max-width: 760px\)'\)/);
  assert.match(header, /mobileBreakpoint\.addEventListener\('change'/);
  assert.match(header, /if \(event\.matches \|\| menuButton\?\.getAttribute\('aria-expanded'\) !== 'true'\) return/);
  assert.match(styles, /html\.mobile-menu-open/);
  assert.match(header, /desktop-nav a\[aria-current="page"\]/);
});

test('scroll-aware header initializes its background from a restored scroll position', () => {
  assert.match(header, /let lastY = window\.scrollY;[\s\S]*header\?\.classList\.toggle\('is-scrolled', lastY > 12\);/);
});

test('search dialog provides useful guidance before a query is entered', () => {
  assert.match(header, /if \(!terms\.length\) \{[\s\S]*prompt\.className = 'search-empty';[\s\S]*Search published writing by title, topic, or keyword\./);
  assert.match(header, /renderResults\(searchInput\?\.value \?\? ''\)/);
});


test('global search provides an explicit clear-query control', () => {
  assert.match(header, /id="search-clear"[^>]*hidden/);
  assert.match(header, /if \(searchClear\) searchClear\.hidden = !query\.trim\(\)/);
  assert.match(header, /searchClear\?\.addEventListener\('click'[\s\S]*searchInput\.value = ''[\s\S]*renderResults\(''\)[\s\S]*searchInput\.focus\(\)/);
});


test('header wordmark matches the accepted text-only lowercase reference', () => {
  assert.match(config, /presentation: 'text-only'/);
  assert.match(header, /<span class="wordmark__text">ibnulab\.<\/span>/);
  assert.match(header, /header\.wordmark\.presentation === 'symbol-and-text' && <span class="wordmark__symbol"/);
});


test('mobile menu keeps keyboard focus within every visible header and menu control', () => {
  assert.ok(header.includes('const focusable = [menuButton, searchButton, ...mobileNav.querySelectorAll'));
  assert.match(header, /\.filter\(\(element\) => element instanceof HTMLElement && !element\.hidden/);
  assert.match(header, /event\.shiftKey && document\.activeElement === first/);
  assert.match(header, /!event\.shiftKey && document\.activeElement === last/);
  assert.match(header, /last\?\.focus\(\)/);
  assert.match(header, /first\?\.focus\(\)/);
});


test('search dialog restores focus to the element that opened it', () => {
  assert.match(header, /let searchReturnFocus = null/);
  assert.match(header, /searchReturnFocus = activeElement instanceof HTMLElement[\s\S]*!mobileNav\?\.contains\(activeElement\)[\s\S]*\? activeElement[\s\S]*: searchButton/);
  assert.match(header, /const returnFocus = searchReturnFocus;[\s\S]*searchReturnFocus = null;[\s\S]*returnFocus\?\.isConnected[\s\S]*!returnFocus\.closest\('\[hidden\]'\)[\s\S]*returnFocus\.focus\(\)/);
  assert.match(header, /else searchButton\?\.focus\(\)/);
});


test('global search clear control has a 44px minimum touch target', () => {
  assert.match(styles, /\.search-clear\{[^}]*min-height:44px/);
});


test('Escape dismisses the mobile menu and restores focus to its trigger', () => {
  assert.match(header, /if \(event\.key === 'Escape' && menuButton\?\.getAttribute\('aria-expanded'\) === 'true'\) closeMenu\(\)/);
  assert.match(header, /const closeMenu = \(restore = true\) => \{[\s\S]*if \(restore\) menuButton\.focus\(\)/);
});

test('mobile menu keyboard loop includes the visible search control', () => {
  assert.match(header, /const focusable = \[menuButton, searchButton, \.\.\.mobileNav\.querySelectorAll/);
  assert.match(header, /event\.shiftKey && document\.activeElement === first/);
  assert.match(header, /!event\.shiftKey && document\.activeElement === last/);
});
