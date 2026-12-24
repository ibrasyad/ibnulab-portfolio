# Browser acceptance automation

The `Browser acceptance` GitHub Actions workflow builds the generated site and runs Chromium against Astro's production preview server. It is separate from source-level CI so browser coverage remains visible as its own quality gate.

## Coverage

- Primary routes: Home, Writing, About, and Contact.
- Viewports: 320, 375, 390, 768, 1024, and 1440 CSS pixels.
- Runtime assertions: HTTP success, one main landmark, at least one H1, and no horizontal document overflow.
- Mobile journeys: verify the skip link target and main landmark; open/dismiss the labelled mobile navigation with Escape and verify focus restoration; open the named search dialog, verify its polite live region announces an empty state and a known matching result, close the dialog, and verify focus restoration.
- Automated accessibility: axe-core WCAG 2.1 A/AA checks on the four primary routes. Critical and serious violations fail the workflow; moderate/minor findings remain visible for triage rather than creating noisy release blockers.

## Reproduction

Use the repository's pinned Node/npm versions:

```sh
npm ci
npm run build
npm install --prefix .browser-test --no-save --package-lock=false playwright@1.56.1 @axe-core/playwright@4.10.2
.browser-test/node_modules/.bin/playwright install chromium
node scripts/browser-acceptance.mjs
```

The browser dependencies are pinned and installed in an isolated `.browser-test` prefix, leaving the site's dependency tree, package manifest, and lockfile untouched. This avoids introducing a runtime dependency into the static website.

## Limits

This is automated Chromium coverage, not a substitute for manual Safari/Firefox checks, assistive-technology testing, reduced-motion review, 200% zoom, or owner visual acceptance. A passing axe scan does not prove full WCAG conformance. The workflow tests the built site locally; it does not deploy or contact the production domain.
