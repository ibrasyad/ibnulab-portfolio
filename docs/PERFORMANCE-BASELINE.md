# M13 — Performance baseline

The performance baseline is a measurement exercise, not an optimization pass. Capture repeatable measurements before changing assets, fonts, rendering, or caching.

## Run the workflow

1. Open **Actions → Performance baseline → Run workflow**.
2. Enter the origin to measure:
   - Production: `https://ibnulab.com`
   - Or a currently deployed Cloudflare `workers.dev` preview.
3. Download the `ibnulab-lighthouse-baseline` artifact after the run.
4. Review `SUMMARY.md` and the raw JSON reports.

The workflow measures five representative routes in mobile and desktop Lighthouse profiles, with three runs per route/profile:

- Homepage: `/`
- Writing archive: `/writing/`
- Long-form article: `/writing/2025-11-20-gold-price-tracker/`
- Project/case study: `/writing/2025-10-06-passenger-satisfaction-analysis/`
- About: `/about/`

It records Performance, LCP, CLS, TBT, FCP, Speed Index, and server response time. The summary uses the median of available runs. Raw reports are retained as a 30-day Actions artifact.

## Interpretation and constraints

- Lighthouse results are lab data, not field Core Web Vitals. TBT is not INP.
- Compare like-for-like runs using the same target, Lighthouse version, and runner/device profile.
- A Cloudflare challenge page is not a valid site measurement. The summarizer flags common challenge-page text; do not weaken Bot Fight Mode or add a bypass to obtain a score.
- Treat the first run as a baseline only after checking that all target routes returned the intended page and no challenge/interstitial.
- Record repeatable bottlenecks and supporting report evidence before proposing optimizations. Preserve the accepted editorial design and avoid performance changes without a measured reason.
