# Editorial font layout-shift investigation

## Production evidence

The 2026-12-21 production Lighthouse baseline (workflow run [50726024670](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/50726024670)) attributed substantial mobile layout shifts to late editorial font swaps:

- Homepage mobile CLS median: 0.218.
- About mobile CLS median: 0.226.
- Smaller shifts were also present on the Passenger and Gold Price Tracker articles.
- The reports identified Lora and Playfair Display as recurring font-related causes.

## Experiments

### Cloudflare edge-path preload — rejected

An initial experiment preloaded production Cloudflare Fonts paths under `/cf-fonts/`. Those paths returned HTTP 404 on the commit-matched Workers preview, so the browser did not reuse the preloads. The ineffective preload links were removed.

### Optional display without preloads — rejected

Changing the stylesheet from `display=swap` to `display=optional` reduced CLS to 0.000 across all ten page/device combinations in the 30-run preview Lighthouse batch ([run 51289362441](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/51289362441)). Mobile homepage LCP was 3,020 ms and About LCP was 1,643 ms.

However, a cold-navigation Chromium check using the DevTools Protocol showed that the About paragraph rendered with the system Liberation Serif fallback rather than the intended Lora web font. The browser had fetched the font resource but did not apply it under the optional display timing. This is an unacceptable visual regression, so the optional-only result is not a valid solution.

### Exact Google Fonts preloads plus optional display — current experiment

The next controlled experiment preloads the exact WOFF2 resources observed in successful Lighthouse network traces from `fonts.gstatic.com`:

- Lora: `/s/lora/v37/0QIvMX1D_JOuMwr7I_FMl_E.woff2`
- Playfair Display: `/s/playfairdisplay/v40/nuFiD-vYSZviVYUb_rj3ij__anPXDTzYgEM86xQ.woff2`
- Dancing Script: `/s/dancingscript/v29/If2RXTr6YS-zF4S-kcSWSVi_szLgiuEHiC4W.woff2` (homepage only)

Each preload uses `as="font"`, the WOFF2 MIME type, and `crossorigin` to match the CORS mode of the stylesheet's font requests. The font families, requested weights, and visual design remain unchanged.

## Acceptance criteria

Do not merge unless all of the following are true:

1. The cold-navigation Chromium check confirms that About body text actually renders with custom Lora and its heading with custom Playfair Display.
2. Lighthouse shows a repeatable, material CLS reduction on mobile homepage and About, without material LCP regression.
3. Preloads are reused by the stylesheet (no duplicate font downloads or unused-preload warnings).
4. Existing cross-browser, security-header, responsive, and accessibility acceptance checks pass.

A lower CLS score caused by silently remaining on fallback fonts is not an acceptable result.

## Repeatable preview measurement

The Performance baseline workflow waits for the exact Cloudflare preview deployment associated with the PR head SHA, then runs Lighthouse v12.8.2 on five representative routes, mobile and desktop, with three samples per combination. It retains raw JSON and a median summary as a 30-day artifact.

The measurements are Lighthouse lab data, not real-user Core Web Vitals. Compare only like-for-like runner, device profile, Lighthouse version, and target environment. TBT is not INP.
