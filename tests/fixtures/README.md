# Content test fixtures

The valid examples used by Astro live in `src/content/posts/` and `src/content/pages/`.

The `invalid/` directory contains intentionally malformed Markdown examples. These files are kept outside the Astro collection loader paths so they can never enter a production build. The automated schema tests exercise the same failure cases directly.
