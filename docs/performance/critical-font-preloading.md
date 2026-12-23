# Critical editorial font preloading

## Why this change exists

The 2026-12-21 production Lighthouse baseline (workflow run [50726024670](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/50726024670)) attributes the largest mobile layout shifts to late font swaps:

- About page: the main body paragraph shifts by approximately 0.225–0.254 CLS when Lora loads. The heading's Playfair Display contribution is below 0.001 in the first and third samples.
- Homepage: the featured-writing section shifts by approximately 0.218–0.235 CLS. Lighthouse attributes the shift to Playfair Display, Lora, and, in one sample, Dancing Script.
- Passenger article: the cover shifts by approximately 0.021 CLS when Lora loads; the title contributes approximately 0.0028 CLS when Playfair Display loads.
- Gold Price Tracker: the cover shifts by approximately 0.0216 CLS with Lora and Playfair Display reported as causes.

The reports identify these exact production font resources:

- `/cf-fonts/v/lora/5.2.8/latin/wght/normal.woff2`
- `/cf-fonts/v/playfair-display/5.2.8/latin/wght/normal.woff2`
- `/cf-fonts/v/dancing-script/5.2.8/latin/wght/normal.woff2`

## Implementation

Preload Lora and Playfair Display from the document head because they are used throughout the editorial layout. Preload Dancing Script only on the homepage, where the script accent is used. The `crossorigin` attribute is intentional: font preloads use CORS mode and must match the eventual font request to be reused.

The existing Google Fonts stylesheet, approved font families, weights, and `display=swap` behavior remain unchanged. No fallback metrics or typography changes are introduced.

## Verification

Run the existing Performance baseline workflow against the exact Cloudflare preview URL after the pull request preview is ready. Compare three mobile and three desktop samples for the same five routes, using the same Lighthouse version and runner profile as the previous baseline.

Acceptance criteria:

- Mobile homepage and About median CLS materially decrease from 0.218 and 0.226 respectively.
- No representative page regresses materially in CLS or LCP.
- The browser's preload requests are reused rather than duplicated; no preload is reported as unused.
- Existing cross-browser, CSP, route, and accessibility checks remain green.

Lighthouse data is lab evidence, not field Core Web Vitals. Do not claim a production improvement until the preview comparison is complete and a separately approved production release has been measured.
