import { defineConfig } from 'astro/config';
import remarkDirective from 'remark-directive';
import mdx from '@astrojs/mdx';
import remarkLegacyDirectives from './src/plugins/remark-legacy-directives.mjs';
import rehypeResponsiveImages from './src/plugins/rehype-responsive-images.mjs';

export default defineConfig({
  output: 'static',
  integrations: [mdx()],
  markdown: {
    remarkPlugins: [remarkDirective, remarkLegacyDirectives],
    rehypePlugins: [rehypeResponsiveImages],
  },
});
