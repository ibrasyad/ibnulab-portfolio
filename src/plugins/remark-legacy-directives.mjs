/**
 * Small, dependency-free compatibility layer for Shirone-style container directives.
 *
 * Supported containers:
 *   :::grid{columns="3" aspect="16/9" fit="contain"}
 *   :::tip | :::note | :::warning | :::danger
 *
 * Directives become semantic HTML containers while their Markdown children continue
 * through Astro's normal Markdown renderer.
 */
const DIRECTIVE_START = /^:::(grid|tip|note|warning|danger)(?:\\{([^}]*)\\})?\\s*$/;
const DIRECTIVE_END = /^:::\\s*$/;
const GRID_FITS = new Set(['contain', 'cover', 'fill', 'none', 'scale-down']);

function paragraphText(node) {
  if (node?.type !== 'paragraph') return '';
  return (node.children ?? []).map((child) => child.type === 'text' ? child.value : '').join('').trim();
}

function parseAttributes(source = '') {
  const attributes = {};
  const pattern = /([\\w-]+)\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s]+))/g;
  for (const match of source.matchAll(pattern)) {
    attributes[match[1]] = match[2] ?? match[3] ?? match[4] ?? '';
  }
  return attributes;
}

function transformChildren(nodes = []) {
  const output = [];
  for (let index = 0; index < nodes.length; index += 1) {
    const node = nodes[index];
    const start = DIRECTIVE_START.exec(paragraphText(node));
    if (!start) {
      if (Array.isArray(node.children)) node.children = transformChildren(node.children);
      output.push(node);
      continue;
    }

    const children = [];
    let end = index + 1;
    while (end < nodes.length && !DIRECTIVE_END.test(paragraphText(nodes[end]))) {
      children.push(nodes[end]);
      end += 1;
    }
    if (end >= nodes.length) {
      output.push(node);
      continue;
    }

    const kind = start[1];
    const attributes = parseAttributes(start[2]);
    const properties = { className: [] };

    if (kind === 'grid') {
      const columns = Math.max(1, Math.min(4, Number.parseInt(attributes.columns ?? '2', 10) || 2));
      const aspect = /^\\d+(?:\\.\\d+)?\\s*\\/\\s*\\d+(?:\\.\\d+)?$/.test(attributes.aspect ?? '')
        ? attributes.aspect.replace(/\\s+/g, '')
        : '16/9';
      const fit = GRID_FITS.has(attributes.fit) ? attributes.fit : 'contain';
      properties.className = ['markdown-grid', `markdown-grid--columns-${columns}`, `markdown-grid--fit-${fit}`];
      properties.dataAspect = aspect;
      properties.style = `--grid-aspect: ${aspect}`;
      properties.dataColumns = String(columns);
    } else {
      properties.className = ['markdown-callout', `markdown-callout--${kind}`];
      properties.role = 'note';
    }

    output.push({
      type: 'legacyDirective',
      data: { hName: 'div', hProperties: properties },
      children: transformChildren(children),
    });
    index = end;
  }
  return output;
}

export default function remarkLegacyDirectives() {
  return (tree) => {
    tree.children = transformChildren(tree.children ?? []);
  };
}
