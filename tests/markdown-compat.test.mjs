import test from 'node:test';
import assert from 'node:assert/strict';
import remarkLegacyDirectives from '../src/plugins/remark-legacy-directives.mjs';

function transform(children) {
  const tree = { type: 'root', children };
  remarkLegacyDirectives()(tree);
  return tree.children;
}

const paragraph = (value) => ({
  type: 'paragraph',
  children: [{ type: 'text', value }],
});

test('converts a legacy image-grid directive into a responsive HTML container', () => {
  const image = { type: 'paragraph', children: [{ type: 'image', url: '/one.webp', alt: 'One' }] };
  const result = transform([
    paragraph(':::grid{columns="3" aspect="16/9" fit="cover"}'),
    image,
    paragraph(':::'),
  ]);

  assert.equal(result.length, 1);
  assert.equal(result[0].data.hName, 'div');
  assert.deepEqual(result[0].data.hProperties.className, [
    'markdown-grid',
    'markdown-grid--columns-3',
    'markdown-grid--fit-cover',
  ]);
  assert.equal(result[0].data.hProperties.dataAspect, '16/9');
  assert.equal(result[0].children.length, 1);
});

test('converts tip and danger callouts and preserves their Markdown children', () => {
  const content = paragraph('A useful note.');
  const result = transform([
    paragraph(':::tip'), content, paragraph(':::'),
    paragraph(':::danger'), content, paragraph(':::'),
  ]);

  assert.equal(result.length, 2);
  assert.deepEqual(result[0].data.hProperties.className, ['markdown-callout', 'markdown-callout--tip']);
  assert.deepEqual(result[1].data.hProperties.className, ['markdown-callout', 'markdown-callout--danger']);
  assert.equal(result[0].data.hProperties.role, 'note');
  assert.equal(result[0].children[0], content);
  assert.equal(result[1].children[0], content);
});

test('leaves an unclosed directive untouched instead of dropping content', () => {
  const start = paragraph(':::grid{columns="3"}');
  const content = paragraph('Keep this content.');
  const result = transform([start, content]);

  assert.equal(result[0], start);
  assert.equal(result[1], content);
});

test('clamps grid columns and rejects unsafe aspect and fit values', () => {
  const result = transform([
    paragraph(':::grid{columns="99" aspect="url(javascript:alert(1))" fit="anything"}'),
    paragraph('Item'),
    paragraph(':::'),
  ])[0];

  assert.ok(result.data.hProperties.className.includes('markdown-grid--columns-4'));
  assert.ok(result.data.hProperties.className.includes('markdown-grid--fit-contain'));
  assert.equal(result.data.hProperties.dataAspect, '16/9');
});


test('supports every documented image fit mode and defaults to contain', () => {
  for (const fit of ['contain', 'cover', 'fill', 'none', 'scale-down']) {
    const result = transform([
      paragraph(`:::grid{columns="2" fit="${fit}"}`),
      paragraph('Image'),
      paragraph(':::'),
    ])[0];
    assert.ok(result.data.hProperties.className.includes(`markdown-grid--fit-${fit}`));
  }

  const defaultResult = transform([
    paragraph(':::grid{columns="2"}'),
    paragraph('Image'),
    paragraph(':::'),
  ])[0];
  assert.ok(defaultResult.data.hProperties.className.includes('markdown-grid--fit-contain'));
});
