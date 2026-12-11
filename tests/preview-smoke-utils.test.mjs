import test from 'node:test';
import assert from 'node:assert/strict';
import { assertPreviewResponseOrigin } from '../scripts/preview-smoke-utils.mjs';

test('accepts a final response on the selected preview origin', () => {
  assert.doesNotThrow(() => assertPreviewResponseOrigin(
    'https://current-preview.ibnulab.workers.dev/writing/',
    'https://current-preview.ibnulab.workers.dev',
  ));
});

test('rejects a redirect from the preview to the production custom domain', () => {
  assert.throws(
    () => assertPreviewResponseOrigin('https://ibnulab.com/writing/', 'https://current-preview.ibnulab.workers.dev'),
    /left the selected preview origin/,
  );
});

test('rejects redirects to a different workers.dev deployment', () => {
  assert.throws(
    () => assertPreviewResponseOrigin('https://old-preview.ibnulab.workers.dev/', 'https://current-preview.ibnulab.workers.dev'),
    /left the selected preview origin/,
  );
});
