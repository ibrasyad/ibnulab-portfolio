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
