# Editorial font layout-shift investigation

## Production evidence

The 2026-12-21 production Lighthouse baseline (workflow run [50726024670](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/50726024670)) attributed substantial mobile layout shifts to late editorial font swaps:

- Homepage mobile CLS median: 0.218.
- About mobile CLS median: 0.226.
- Smaller shifts were also present on the Passenger and Gold Price Tracker articles.
- The reports identified Lora and Playfair Display as recurring font-related causes.

## Preview experiment and result

A first experiment preloaded the production Cloudflare Fonts paths:

- `/cf-fonts/v/lora/5.2.8/latin/wght/normal.woff2`
- `/cf-fonts/v/playfair-display/5.2.8/latin/wght/normal.woff2`
- `/cf-fonts/v/dancing-script/5.2.8/latin/wght/normal.woff2`

The commit-matched Cloudflare Workers preview did not expose those production edge paths. All attempted font preloads returned HTTP 404. The browser subsequently loaded the fonts from `fonts.gstatic.com`, so the preload requests were not reused.

The 30-run preview Lighthouse batch completed successfully (workflow run [51272729669](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/51272729669)). Its median mobile CLS was 0.217 on the homepage and 0.226 on About: effectively unchanged from the production baseline. The preview measurements therefore do not demonstrate a benefit from the preload experiment. Preview LCP was variable and is not treated as a comparable production regression.

**Decision:** remove the ineffective Cloudflare-path font preloads. Keep the existing approved typefaces, weights, Google Fonts stylesheet, `display=swap` behavior, and font preconnects unchanged. Do not merge a speculative preload or typography change without evidence that the browser reuses the exact resource and that CLS improves.

## Repeatable preview measurement

The Performance baseline workflow waits for the exact Cloudflare preview deployment associated with the PR head SHA, then runs Lighthouse v12.8.2 on five representative routes, mobile and desktop, with three samples per combination. It retains raw JSON and a median summary as a 30-day artifact.

The measurements are Lighthouse lab data, not real-user Core Web Vitals. Compare only like-for-like runner, device profile, Lighthouse version, and target environment. TBT is not INP.

## Follow-up investigation

The next useful experiment should target font fallback metric compatibility or the actual production font delivery path, rather than guessing at an edge URL from a production trace. Any future change must preserve the existing typefaces and visual design, avoid unused/404 preloads, and demonstrate a repeatable CLS reduction without materially worsening LCP.
