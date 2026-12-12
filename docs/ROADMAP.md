# Roadmap

This is the active delivery roadmap for the Ibnulab Website Portfolio. It supersedes the original M0–M6 implementation sequence documented in `IMPLEMENTATION-PLAN.md`. M9/M10 verification remains open. M11 may proceed in parallel after explicit owner approval; do not mark earlier milestones complete or discard their outstanding checks.

| Milestone | Focus | Status |
|---|---|---|
| M8 | Content migration — Shirone → Portfolio | Complete |
| M9 | Content verification — posts, assets, URLs, Studio compatibility | In progress |
| M10 | Post-launch review and improvement discovery | In progress |
| M11 | High-impact UX and design improvements | In progress |
| M12 | Content, case studies, and portfolio refinement | Planned |
| M13 | Performance, SEO, and discoverability | Planned |

## M8 — Content migration

**Outcome:** Published Shirone content is migrated into the Portfolio.

- Migrate the selected published articles and their media.
- Preserve meaningful publication dates, titles, descriptions, categories, and tags.
- Add legacy URL redirects.
- Verify the migrated content can be consumed by the Portfolio.

**Status:** Complete. PR #10 delivered the migration. PR #11 was a small follow-up to the lightbox caption/thumbnail layout; it is merged and does not change the M9 scope.

## M9 — Content verification

**Current checkpoint (2026-12-12):** Production CI covers the migrated content/discovery contract, exact URL-set equality across Writing archive/search index/RSS/sitemap, independent draft and future-scheduled post exclusion, publication-date and strict Pages/Post schema edge cases, editable About/Contact Pages content rendering (PR #55 merged), page-bundle URL edge cases (PR #57 merged), encoded media-path traversal hardening (PR #59 merged; Studio metadata precedence PR #89 merged; Studio publishing-boundary hardening PR #90 merged; BOM-prefixed frontmatter compatibility PR #91 merged), local image and same-site references, plus a live smoke check that compares discovery URL sets exactly (sitemap post-route extraction excludes the site's static pages; PR #62 merged; sitemap regression tests included in standard CI by follow-up) and verifies all eight migrated legacy 301 redirects (PR #51 and #53 merged; production execution pending), Studio metadata/image-grid compatibility, and archive membership for every published post. A read-only production HTTP smoke workflow is available for live route/discovery verification. The user has confirmed that the live sitemap is valid XML and contains all 12 published article URLs, including the MDX note. Earlier live archive observations still reported 11 entries, so archive/search/RSS parity and the MDX detail route remain to be checked. The production smoke workflow was rerun after PR #65 merged but was challenged by Cloudflare on the homepage (`cf-mitigated=challenge`, Ray ID `a68388f37c93a390-SEA`). The user confirmed Security Events identifies `Service: Bot fight mode` and `Action taken: Managed Challenge`. This is original Bot Fight Mode, which custom WAF Skip rules cannot bypass; do not add a secret-header exception or weaken site-wide protection. The request is blocked before application checks, so this is an edge limitation rather than evidence of an origin failure. The manually dispatched `workers.dev` preview smoke workflow remains available for application-level checks against an explicitly supplied current deployment URL (PR #69 removes its stale default); it does not verify the production custom domain or resolve the Bot Fight Mode block. Production-domain verification still requires a separately approved approach or security trade-off. Preview smoke requests now assert that the final response remains on the explicitly selected preview origin (PR #71), and production smoke requests assert that the final response remains on `https://ibnulab.com` (PR #72); both guards reject successful cross-host redirects that could otherwise produce false-positive checks. These are verification-integrity safeguards and do not bypass Cloudflare Bot Fight Mode. Hands-on Studio browser verification remains open. The owner confirmed that `testing-new-post` is an intentional public testbench and that `Project` is the canonical category label; the legacy `Projects` entry is consolidated into it. Do not mark M9 complete yet.

**Outcome:** Establish that migrated content and existing publishing workflows work correctly on the Portfolio.

1. **Posts and metadata:** Verify all migrated articles, titles, descriptions, publication/update dates, slugs, categories, tags, and rendering.
2. **Assets:** Verify cover images, inline image references, file paths, alt text, and lightbox behavior.
3. **URLs and discovery:** Verify legacy redirects, canonical URLs, internal links, sitemap, RSS, and search index.
4. **Studio compatibility:** Verify the actual Studio publishing workflow produces content the Portfolio can consume, including metadata, dates, media, and supported Markdown.
5. **Regression checks:** Verify migration and lightbox changes have not broken existing pages or public routes.

Identify actual defects first, then fix them within M9. This milestone is verification and compatibility work, not a redesign.

**Exit criteria:** Migrated posts render correctly; all referenced assets resolve; legacy URLs and discovery surfaces behave correctly; representative Studio publishing succeeds; automated and browser regression checks pass.

## M10 — Post-launch review and improvement discovery

**Current checkpoint (2026-12-11):** The source-level comparison against the accepted specifications and a prioritized draft backlog are recorded in `M10-POST-LAUNCH-AUDIT.md`. The accepted screenshot comparison and hands-on responsive/accessibility review remain open; M10 is still in progress.

See [M10 post-launch audit](M10-POST-LAUNCH-AUDIT.md) for the reconciled findings, accepted design reference, open checklist, and milestone dispositions.

**Outcome:** Gather evidence from the live site and identify the most valuable next improvements.

- Review real usage and feedback.
- Inspect friction points and content gaps.
- Separate confirmed problems from speculative enhancements.
- Maintain a prioritized backlog; M11 implementation is separately approved while M12/M13 remain deferred.

**Exit criteria:** A reviewed, prioritized improvement backlog with clear rationale.

## M11 — High-impact UX and design improvements

**Current checkpoint (2026-12-12):** M11 has corrected homepage Featured/Recent ordering, wired header settings and the documented mobile-menu modes, refined search states and homepage composition, and added responsive/accessibility fixes across archive filters, article lightbox, image grids, and writing cards (PRs #79–#95 merged). PR #96 moves the accepted homepage hero copy and layout options into typed site configuration, fixes the no-cover text-led layout, and ensures the new homepage/lightbox regression tests run in standard CI. PR #97 adds shared, crawlable pagination to category and tag archives. The current M11 follow-through adds combined category/multi-tag filters to the main Writing archive with shareable query state, history restoration, and client-side pagination over the complete statically rendered published collection. M9/M10 production and hands-on browser verification remains open; see the M10 audit's M11 implementation log.

**Outcome:** Address the highest-value experience improvements identified in M10.

- Align homepage and archive content ordering with their distinct editorial roles.
- Preserve the accepted text-only lowercase wordmark. Do not invent symbol artwork; create browser icon assets only after their artwork is separately approved.
- Close verified navigation, responsive, and accessibility gaps without adding unnecessary configuration.
- Refine important page layouts and interaction patterns while preserving the warm editorial design.
- Keep changes focused on measurable user experience gains.

**Exit criteria:** Approved high-impact improvements are implemented and verified.

## M12 — Content, case studies, and portfolio refinement

**Outcome:** Strengthen the quality and usefulness of the portfolio itself.

- Refine existing writing and project presentations.
- Improve case-study structure and supporting media.
- Identify missing context, outcomes, and links.
- Improve content organization without changing the site's core direction unnecessarily.

**Exit criteria:** Priority content and case studies are complete, accurate, and coherent.

## M13 — Performance, SEO, and discoverability

**Outcome:** Improve technical quality and the site's ability to be found.

- Measure performance before optimizing.
- Review metadata, canonical URLs, structured data, sitemap, and RSS.
- Improve image delivery and loading behavior where measurements justify it.
- Review indexing and search discoverability.
- Re-run production and browser checks.

**Exit criteria:** Measured improvements are documented and no regressions are introduced.

## Working rules

- Do not treat a merged follow-up fix as completion of a later milestone's main deliverable.
- Do not begin later milestone work early unless an actual blocker requires it.
- Prefer evidence from the repository, CI, deployed preview, and real publishing workflows over assumptions.
- Keep the active milestone's scope explicit in PRs and reviews.
