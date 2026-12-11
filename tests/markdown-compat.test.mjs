import test from 'node:test';
import assert from 'node:assert/strict';
import remarkLegacyDirectives from '../src/plugins/remark-legacy-directives.mjs';

function transform(children) {
  const tree = { type: 'root', children };
  remarkLegacyDirectives()(tree);
  return tree.children;
}

const directive = (name, children = [], attributes = {}) => ({
  type: 'containerDirective',
  name,
  attributes,
  children,
});

const paragraph = (value) => ({
  type: 'paragraph',
  children: [{ type: 'text', value }],
});

test('converts an image-grid directive and preserves grouped image paragraphs', () => {
  const images = {
    type: 'paragraph',
    children: [
      { type: 'image', url: '/one.webp', alt: 'One' },
      { type: 'image', url: '/two.webp', alt: 'Two' },
    ],
  };
  const result = transform([directive('grid', [images], {
    columns: '3',
    aspect: '16/9',
    fit: 'cover',
  })]);

  assert.equal(result.length, 1);
  assert.equal(result[0].data.hName, 'div');
  assert.deepEqual(result[0].data.hProperties.className, [
    'markdown-grid',
    'markdown-grid--columns-3',
    'markdown-grid--fit-cover',
  ]);
  assert.equal(result[0].data.hProperties.dataAspect, '16/9');
  assert.equal(result[0].children.length, 1);
  assert.equal(result[0].children[0].children.filter((node) => node.type === 'image').length, 2);
});

test('converts all supported callouts and preserves their Markdown children', () => {
  const content = paragraph('A useful note.');
  const result = transform([
    directive('tip', [content]),
    directive('note', [content]),
    directive('warning', [content]),
    directive('danger', [content]),
  ]);

  assert.equal(result.length, 4);
  for (const [index, name] of ['tip', 'note', 'warning', 'danger'].entries()) {
    assert.deepEqual(result[index].data.hProperties.className, [
      'markdown-callout',
      'markdown-callout--' + name,
    ]);
    assert.equal(result[index].data.hProperties.role, 'note');
    assert.equal(result[index].children[0], content);
  }
});

test('leaves unsupported directives untouched', () => {
  const unknown = directive('unsupported', [paragraph('Keep this content.')]);
  const result = transform([unknown]);
  assert.equal(result[0], unknown);
  assert.equal(result[0].data, undefined);
});

test('clamps grid columns and rejects unsafe aspect and fit values', () => {
  const result = transform([directive('grid', [paragraph('Item')], {
    columns: '99',
    aspect: 'url(javascript:alert(1))',
    fit: 'anything',
  })])[0];

  assert.ok(result.data.hProperties.className.includes('markdown-grid--columns-4'));
  assert.ok(result.data.hProperties.className.includes('markdown-grid--fit-contain'));
  assert.equal(result.data.hProperties.dataAspect, '16/9');
});

test('uses safe image-grid defaults for invalid columns and zero aspect ratios', () => {
  for (const columns of ['2.5', 'invalid']) {
    const result = transform([directive('grid', [paragraph('Image')], { columns })])[0];
    assert.ok(result.data.hProperties.className.includes('markdown-grid--columns-2'));
  }

  const clamped = transform([directive('grid', [paragraph('Image')], { columns: '99' })])[0];
  assert.ok(clamped.data.hProperties.className.includes('markdown-grid--columns-4'));

  for (const aspect of ['0/9', '16/0', '0/0']) {
    const result = transform([directive('grid', [paragraph('Image')], { aspect })])[0];
    assert.equal(result.data.hProperties.dataAspect, '16/9');
  }

  const decimalRatio = transform([directive('grid', [paragraph('Image')], { aspect: '4.5/3' })])[0];
  assert.equal(decimalRatio.data.hProperties.dataAspect, '4.5/3');
});

test('supports every documented image fit mode and defaults to contain', () => {
  for (const fit of ['contain', 'cover', 'fill', 'none', 'scale-down']) {
    const result = transform([directive('grid', [paragraph('Image')], { fit })])[0];
    assert.ok(result.data.hProperties.className.includes('markdown-grid--fit-' + fit));
  }

  const defaultResult = transform([directive('grid', [paragraph('Image')])])[0];
  assert.ok(defaultResult.data.hProperties.className.includes('markdown-grid--fit-contain'));
});
