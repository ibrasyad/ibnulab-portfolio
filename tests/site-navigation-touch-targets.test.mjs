import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const styles = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');

test('desktop navigation links have 44px minimum touch targets', () => {
  assert.match(styles, /\.desktop-nav a\{[^}]*display:inline-flex[^}]*align-items:center[^}]*min-height:44px/);
});

test('header icon controls have 44px square touch targets', () => {
  assert.match(styles, /\.icon-button\{[^}]*width:48px;height:48px/);
});

test('mobile menu trigger has an expanded 52px hit area', () => {
  assert.match(styles, /\.menu-trigger\{width:52px;height:52px/);
});

test('mobile navigation links have 44px minimum touch targets', () => {
  assert.match(styles, /\.mobile-nav a\{[^}]*display:inline-flex[^}]*align-items:center[^}]*min-height:44px/);
});

test('footer links and RSS control have 44px minimum touch targets', () => {
  assert.match(styles, /\.site-footer__meta a\{[^}]*min-height:44px/);
  assert.match(styles, /\.site-footer__rss\{[^}]*width:44px;height:44px/);
});
