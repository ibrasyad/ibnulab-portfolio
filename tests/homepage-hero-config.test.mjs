import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const [config, homepage] = await Promise.all([
  readFile(new URL('../src/config/site.ts', import.meta.url), 'utf8'),
  readFile(new URL('../src/pages/index.astro', import.meta.url), 'utf8'),
]);

test('homepage hero copy and actions are controlled by typed site configuration', () => {
  assert.match(config, /export type HeroComposition = 'split' \| 'centered' \| 'full-visual' \| 'asymmetric'/);
  assert.match(config, /export type HeroTextAlignment = 'left' \| 'center'/);
  assert.match(config, /eyebrow: 'A personal corner of the internet'/);
  assert.match(config, /lead: 'Exploring ideas, making things, and '/);
  assert.match(config, /accent: 'figuring it out'/);
  assert.match(config, /script: 'along the way\.'/);
  assert.match(config, /supportingText: 'Learning as I go\.'/);
  assert.match(config, /ctaLabel: 'Explore my writing'/);
  assert.match(config, /composition: 'split' as HeroComposition/);
  assert.match(config, /textAlignment: 'left' as HeroTextAlignment/);
  assert.match(config, /showImageOnMobile: true/);
  assert.match(homepage, /const hero=siteConfig\.homepage\.hero/);
  assert.match(homepage, /\{hero\.headline\.lead\}<span>\{hero\.headline\.accent\}<\/span> <em>\{hero\.headline\.script\}<\/em>/);
  assert.match(homepage, /href=\{hero\.ctaHref\}>\{hero\.ctaLabel\}/);
});

test('homepage hero supports documented compositions and text alignment', () => {
  for (const mode of ['split', 'centered', 'full-visual', 'asymmetric']) {
    assert.ok(homepage.includes(`hero--${mode}`), `Expected ${mode} composition styling`);
  }
  assert.match(homepage, /hero--align-center/);
  assert.match(homepage, /hero--hide-image-mobile/);
});

test('homepage hero becomes text-led when no featured cover is available', () => {
  assert.match(homepage, /'hero--without-image': !cover/);
  assert.match(homepage, /\.hero--without-image\{grid-template-columns:minmax\(0,1fr\)\}/);
  assert.match(homepage, /\.hero--without-image \.hero__copy\{max-width:760px\}/);
  assert.match(homepage, /\.hero--full-visual\.hero--without-image \.hero__copy\{grid-row:auto\}/);
});
