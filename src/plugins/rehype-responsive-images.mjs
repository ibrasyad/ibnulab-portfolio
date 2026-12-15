import { getPublicImageDimensions, getResponsiveImageSources, resolvePublicMediaPath } from '../lib/media.mjs';

/**
 * Add intrinsic dimensions and responsive WebP candidates to local Markdown
 * images. This runs during the static build, so no client-side image swap is
 * needed and the browser can choose the right candidate before downloading.
 */
export default function rehypeResponsiveImages() {
  return async (tree) => {
    const images = [];
    const visit = (node, parent = null) => {
      if (!node || typeof node !== 'object') return;
      if (node.type === 'element' && node.tagName === 'img') images.push({ node, parent });
      for (const child of node.children ?? []) visit(child, node);
    };
    visit(tree);

    await Promise.all(images.map(async ({ node, parent }) => {
      const properties = node.properties ?? (node.properties = {});
      const source = typeof properties.src === 'string' ? properties.src : '';
      const localSource = resolvePublicMediaPath(source);
      if (!localSource?.startsWith('/images/')) return;

      const [dimensions, responsive] = await Promise.all([
        getPublicImageDimensions(localSource),
        Promise.resolve(getResponsiveImageSources(localSource)),
      ]);
      if (dimensions) {
        properties.width ??= dimensions.width;
        properties.height ??= dimensions.height;
      }
      if (responsive) {
        properties.srcSet = responsive.srcSet;
        const parentClasses = parent?.properties?.className ?? [];
        const isGridImage = Array.isArray(parentClasses) && parentClasses.includes('markdown-grid');
        properties.sizes = isGridImage
          ? '(max-width: 700px) calc((100vw - 52px) / 2), 232px'
          : '(max-width: 760px) calc(100vw - 40px), 720px';
      }
      properties.loading ??= 'lazy';
      properties.decoding ??= 'async';
    }));
  };
}
