/**
 * Small adapter for the legacy container directives used in migrated content.
 *
 * remark-directive owns the Markdown syntax parsing; this plugin only maps the
 * resulting directive nodes to semantic HTML and applies the supported options.
 */
const CALLOUT_TYPES = new Set(['tip', 'note', 'warning', 'danger']);
const GRID_FITS = new Set(['contain', 'cover', 'fill', 'none', 'scale-down']);

function gridProperties(attributes = {}) {
  const parsedColumns = Number(attributes.columns ?? '2');
  const columns = Number.isInteger(parsedColumns)
    ? Math.max(1, Math.min(4, parsedColumns))
    : 2;
  const aspectValue = attributes.aspect ?? '';
  const aspectMatch = aspectValue.match(/^\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*$/);
  const aspect = aspectMatch && Number(aspectMatch[1]) > 0 && Number(aspectMatch[2]) > 0
    ? aspectMatch[1] + '/' + aspectMatch[2]
    : '16/9';
  const fit = GRID_FITS.has(attributes.fit) ? attributes.fit : 'contain';

  return {
    className: [
      'markdown-grid',
      'markdown-grid--columns-' + columns,
      'markdown-grid--fit-' + fit,
    ],
    dataAspect: aspect,
    dataColumns: String(columns),
    style: '--grid-aspect: ' + aspect,
  };
}

function transformNode(node) {
  if (!node || typeof node !== 'object') return node;
  if (Array.isArray(node.children)) node.children = node.children.map(transformNode);

  if (node.type !== 'containerDirective') return node;

  const { name, attributes = {} } = node;
  let properties;

  if (name === 'grid') {
    properties = gridProperties(attributes);
  } else if (CALLOUT_TYPES.has(name)) {
    properties = {
      className: ['markdown-callout', 'markdown-callout--' + name],
      role: 'note',
    };
  } else {
    return node;
  }

  node.data = {
    ...node.data,
    hName: 'div',
    hProperties: {
      ...node.data?.hProperties,
      ...properties,
    },
  };

  return node;
}

export default function remarkLegacyDirectives() {
  return (tree) => {
    transformNode(tree);
  };
}
