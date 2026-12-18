import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('global design tokens preserve the editorial palette and accessible text contrast', async () => {
  const css = await readFile(new URL('../src/styles/global.css', import.meta.url), 'utf8');
  assert.match(css, /--color-paper:\s*#F8F5ED\b/);
  assert.match(css, /--color-surface:\s*#F5EFE6\b/);
  assert.match(css, /--color-ink:\s*#2F2F2F\b/);
  assert.match(css, /--color-sage:\s*#526F46\b/);
  assert.match(css, /--color-sage-original:\s*#6B8F5B\b/);
  assert.match(css, /--color-earth:\s*#8B6F4E\b/);

  const luminance = (hex) => {
    const channels = hex.match(/[0-9A-F]{2}/gi).map((value) => parseInt(value, 16) / 255);
    const linear = channels.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  };
  const contrast = (a, b) => {
    const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (values[0] + 0.05) / (values[1] + 0.05);
  };
  assert.ok(contrast('#526F46', '#F8F5ED') >= 4.5, 'Sage text must meet WCAG AA on paper');
  assert.ok(contrast('#526F46', '#F5EFE6') >= 4.5, 'Sage text must meet WCAG AA on surfaces');
});
