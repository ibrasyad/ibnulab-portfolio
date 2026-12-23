# Metric-adjusted editorial font fallbacks

## Why this change exists

The production Lighthouse baseline showed recurring font-related layout shifts on the homepage and About page. The largest repeatable issue was the Lora body copy changing line wraps after Google Fonts loaded. The existing design intentionally uses Lora for body text and Playfair Display for display headings; neither family nor its weights are changed here.

The page previously fell directly from Lora to Georgia and then the generic serif. A fallback that is visually close is not necessarily metrically close: different average glyph widths can change paragraph wrapping and move all content below it.

## Implementation

The stylesheet now defines separate local fallback faces for Georgia, Times New Roman-compatible fonts, and Noto Serif for both Lora and Playfair Display. Each face has its own `size-adjust`, `ascent-override`, `descent-override`, and `line-gap-override` values. They are separate faces because the metrics for one local font must not be applied to a different local font.

The font stacks try the adjusted local faces before the existing Georgia and generic serif fallbacks. If a named local font is not installed, the browser skips that local source and proceeds to the next candidate. The primary Google Fonts stylesheet, families, weights, preconnects, and `display=swap` behavior are unchanged.

The Georgia and Noto Serif values are measured fallback pairings from the references linked below. The CI runner resolves the Times New Roman local alias to its installed Times-compatible face; its Lora metrics were calibrated against the rendered About-page paragraphs in Chromium. That calibration changed the Times fallback to 113.14% size-adjust, with ascent/descent overrides recomputed from the Lora font metrics. The earlier 110.59% candidate over-corrected and was rejected by the line-geometry regression test. These values remain platform- and content-sensitive candidates, not a guarantee of zero shift everywhere. The delayed-font browser acceptance test and commit-matched Lighthouse workflow are the release evidence.

## Measurement and acceptance

The browser acceptance test delays the Google Fonts stylesheet and font binaries, confirms that the local fallback phase is actually used, then observes layout shifts when the web fonts replace it. It runs the About page at mobile and desktop widths, where the existing production traces identified the strongest Lora/Playfair movement.

The Lighthouse workflow independently measures five representative routes, mobile and desktop, three samples each. The decision must use medians and raw reports, not a single score. The change should materially reduce mobile CLS on About and the homepage without materially worsening LCP. If it does not, do not merge the fallback values as-is.

These are Lighthouse lab measurements, not CrUX field data. TBT is not INP.

## Final preview evidence

The final commit-matched preview run [51289994619](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/51289994619) completed all 30 Lighthouse audits (five routes, mobile and desktop, three samples each). Its median CLS results were:

| Route | Desktop CLS | Mobile CLS |
|---|---:|---:|
| Homepage | 0.000 | 0.010 |
| About | 0.011 | 0.001 |
| Writing | 0.000 | 0.000 |
| Passenger analysis | 0.000 | 0.000 |
| Gold Tracker | 0.011 | 0.001 |

Compared with the no-fallback preview baseline [51276621925](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/51276621925), mobile homepage CLS moved from 0.218 to 0.010 and About from 0.254 to 0.001. The smaller shifts on the writing and article routes also fell to zero or 0.001 at the report's three-decimal precision.

The same preview batch recorded mobile LCP medians of 3,253 ms on the homepage and 2,650 ms on About, compared with 3,069 ms and 2,583 ms in the prior preview batch. The other three mobile routes were effectively unchanged or faster. Desktop LCP improved on all five routes. The prior mobile sample ranges were broad (1,752–3,194 ms on home and 1,660–2,730 ms on About), so the 67–184 ms median differences are not treated as conclusive regressions. The homepage LCP candidate remained the hero image; the About candidate remained body text.

The separate delayed-font acceptance run [51289994738](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/51289994738) passed at 390px (CLS 0.0015) and 1440px (CLS 0.0159). Chromium, Firefox, WebKit, and the actual Cloudflare preview HTTP/security smoke checks passed in that workflow.

These are lab measurements from Cloudflare preview deployments, not CrUX field data. The raw Lighthouse JSON and summary are retained in the [30-day workflow artifact](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/51289994619).

## References

- [Chrome for Developers: Improved font fallbacks](https://developer.chrome.com/blog/font-fallbacks) explains `size-adjust` and the font metric override descriptors.
- [Google Fonts fallback metric dataset](https://github.com/khempenius/font-fallbacks-dataset) provides the source font vertical metrics for Lora and Playfair Display.
- [Lora fallback pair measurements](https://typetested.com/fonts/lora/) documents Georgia and Times New Roman metric-adjusted fallback candidates.
- [Playfair Display fallback pair measurements](https://typetested.com/fonts/playfair-display/) documents Georgia and Times New Roman metric-adjusted fallback candidates.
- [Lora and Playfair Display Noto Serif fallback measurements](https://nmfs.agencewebperformance.fr/font/49) and [Playfair Display Noto Serif fallback measurements](https://nmfs.agencewebperformance.fr/font/61) document Noto Serif candidates.

Do not copy these values to a different font release or fallback family without measuring and rerunning the delayed-font acceptance test.
