import { defineConfig } from 'astro/config';
import remarkLegacyDirectives from './src/plugins/remark-legacy-directives.mjs';

export default defineConfig({
  output: 'static',
  markdown: {
    remarkPlugins: [remarkLegacyDirectives],
  },
});
