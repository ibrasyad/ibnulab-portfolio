import test from 'node:test';
import assert from 'node:assert/strict';
import { getCoverMedia } from '../src/lib/media.mjs';

test('raster cover media exposes encoded responsive WebP candidates', () => {
  const cover = getCoverMedia({
    data: {
      coverImage: '/images/2025-10-06-guest-speaker-revou-masterclass-data-analytics/cover masterclass.png',
      coverAlt: 'Masterclass cover',
      title: 'Masterclass',
    },
  });

  assert.equal(cover.src, '/images/2025-10-06-guest-speaker-revou-masterclass-data-analytics/cover masterclass.png');
  assert.equal(
    cover.srcSet,
    '/media/optimized/2025-10-06-guest-speaker-revou-masterclass-data-analytics/cover%20masterclass.png.480.webp 480w, /media/optimized/2025-10-06-guest-speaker-revou-masterclass-data-analytics/cover%20masterclass.png.960.webp 960w',
  );
  assert.equal(cover.alt, 'Masterclass cover');
});

test('SVG fallback media does not advertise nonexistent WebP variants', () => {
  const cover = getCoverMedia({ data: { title: 'No cover' } });
  assert.equal(cover.src, '/images/learning/desk-notes.svg');
  assert.equal(cover.srcSet, null);
});


test('responsive source helper rejects remote and vector images', async () => {
  const { getResponsiveImageSources, getPublicImageDimensions } = await import('../src/lib/media.mjs');
  assert.equal(getResponsiveImageSources('https://example.com/photo.jpg'), null);
  assert.equal(getResponsiveImageSources('/images/learning/desk-notes.svg'), null);
  assert.equal(getResponsiveImageSources('/images/2025-10-06-passenger-satisfaction-analysis/cover passenger.jpg').srcSet.includes('480w'), true);
  const dimensions = await getPublicImageDimensions('/images/2025-10-06-passenger-satisfaction-analysis/cover passenger.jpg');
  assert.ok(dimensions.width > 0 && dimensions.height > 0);
});


test('responsive candidates normalize already-encoded source paths without double encoding', async () => {
  const { getResponsiveImageSources } = await import('../src/lib/media.mjs');
  const encoded = getResponsiveImageSources('/images/2025-10-06-meloneats-recipe-finder/cover%20meloneats.png');
  const plain = getResponsiveImageSources('/images/2025-10-06-meloneats-recipe-finder/cover meloneats.png');

  assert.equal(encoded.srcSet, plain.srcSet);
  assert.ok(!encoded.srcSet.includes('%2520'));
  assert.ok(encoded.srcSet.includes('cover%20meloneats.png.480.webp'));
});
