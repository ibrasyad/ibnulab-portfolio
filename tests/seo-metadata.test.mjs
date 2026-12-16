import test from 'node:test';
import assert from 'node:assert/strict';
import { getSocialImage } from '../src/lib/social.mjs';

test('page-specific social images take precedence over site defaults', () => {
  assert.equal(getSocialImage({
    pageImage: '/images/article.jpg',
    defaultImage: '/images/default.jpg',
    homepageImage: '/images/hero.jpg',
  }), '/images/article.jpg');
});

test('explicit default social image takes precedence over the homepage hero', () => {
  assert.equal(getSocialImage({
    defaultImage: '/images/default.jpg',
    homepageImage: '/images/hero.jpg',
  }), '/images/default.jpg');
});

test('dedicated site-wide social artwork is used before the homepage hero when a page has no cover', () => {
  assert.equal(getSocialImage({ defaultImage: '/images/social/default.png', homepageImage: '/images/hero.jpg' }), '/images/social/default.png');
  assert.equal(getSocialImage({ homepageImage: '/images/hero.jpg' }), '/images/hero.jpg');
  assert.equal(getSocialImage({}), undefined);
});
