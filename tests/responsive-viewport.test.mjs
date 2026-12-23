import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const styles = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');

test('search dialog stays within short viewport heights and scrolls internally', () => {
  assert.match(styles, /\.search-dialog\{[^}]*max-height:calc\(100vh - 24px\)[^}]*overflow-y:auto/);
  assert.match(styles, /@supports\(height:100dvh\)\{\.search-dialog\{max-height:calc\(100dvh - 24px\)\}/);
  assert.match(styles, /\.search-dialog\{[^}]*overscroll-behavior:contain/);
});

test('mobile navigation has a viewport-height fallback and safe-area bottom padding', () => {
  assert.match(styles, /\.mobile-nav\{[^}]*max-height:calc\(100vh - var\(--header-height-mobile,60px\)\)/);
  assert.match(styles, /padding:34px 28px calc\(48px \+ env\(safe-area-inset-bottom, 0px\)\)/);
  assert.match(styles, /@supports\(height:100dvh\)[\s\S]*\.mobile-nav\{max-height:calc\(100dvh - var\(--header-height-mobile,60px\)\)\}/);
});

test('mobile overlays contain scroll chaining', () => {
  assert.match(styles, /\.mobile-nav\{[^}]*overscroll-behavior:contain/);
  assert.match(styles, /\.search-dialog\{[^}]*overscroll-behavior:contain/);
});

test('main content cannot expand the page beyond its viewport as a flex child', () => {
  assert.match(styles, /main#main-content\\{[^}]*min-width:0[^}]*width:100%/);
});
