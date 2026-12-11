import { defineConfig } from 'astro/config';
import remarkDirective from 'remark-directive';
import remarkLegacyDirectives from './src/plugins/remark-legacy-directives.mjs';

export default defineConfig({
  output: 'static',
  markdown: {
    remarkPlugins: [remarkDirective, remarkLegacyDirectives],
  },
});
