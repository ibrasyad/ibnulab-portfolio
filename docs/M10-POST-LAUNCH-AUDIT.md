# M10 — Post-launch review and improvement audit

**Review date:** 2026-12-11  
**Status:** Complete — owner confirmed consolidated acceptance on 2026-12-15  
**Scope:** Evidence gathering, specification reconciliation, backlog preparation, and a record of approved follow-through. The owner approved M11 and subsequent focused implementation milestones while M9/M10 verification remains open; this does not close or waive any M9/M10 checklist item.

## Purpose

Record the post-launch findings and preserve the accepted product/design baseline so future work does not depend on conversation history. The accepted specifications, decision log, and this audit are the working source of truth.

## Accepted visual reference

The user confirmed that the following image is the visual design direction previously presented and accepted:

- [Accepted Ibnulab visual design reference](https://cdn.discordapp.com/attachments/464981985341997090/1580795346752118934/fac15f35-d680-4291-99bd-c3f40904752f.png?ex=6b1cc5e4&is=6b1b7464&hm=ab0f571da8f6431b933e1e0311d31c079713d611f19da681965b9d90345d0873e)

Treat this as an approved reference, not as a prompt to invent a new visual direction. The live site has been reported to look substantially different from the accepted preview. A precise side-by-side comparison remains open until the image can be retrieved reliably.

The written design baseline remains:
- Warm, personal, journal-like editorial identity.
- Paper Beige background, Warm Cream surfaces, Ink Dark text, Sage Green interactive accents, and Earth Brown details.
- Playfair Display headings, Lora body text, and selective Dancing Script accents.
- Centered content container around 1160px, responsive gutters, restrained borders/shadows, and comfortable reading measure.
- Avoid generic card-heavy layouts and preserve distinct presentation roles for homepage, archive, and article pages.
- Light theme only for v1.

## Initial implementation inspection

A source-level check of the current production implementation confirms that the homepage has the agreed section order (compact hero, featured writing, recent writing, short About introduction) and the written hero headline/supporting line. This does not establish visual fidelity to the accepted screenshot; that comparison remains open.

The current header uses the accepted lowercase text-only `ibnulab.` wordmark in Playfair Display. The owner reconfirmed this presentation against the accepted reference; no separate symbol or finalized logo artwork has been approved. A favicon/touch-icon asset remains deferred until an approved mark exists.

The current About page content is a short generic introduction and does not yet contain the adapted legacy About biography/experience. This remains a content refinement task for M12.

## Findings and disposition

| Area | Finding | Classification / next step |
|---|---|---|
| Branding | The header uses the accepted lowercase text-only `ibnulab.` wordmark in Playfair Display. No separate symbol or finalized logo artwork has been approved; the favicon/touch-icon asset therefore remains deferred. | M11: text-only wordmark aligned to the accepted reference. Defer symbol artwork and favicon/touch icons until the owner approves a concrete mark; do not invent branding assets. |
| Contact page | The route renders its editable Markdown content from the Pages collection and keeps email/profile actions in site configuration (Portfolio PR #55). The current copy still says public contact details have not been added. | M12: refine the page copy and add only explicitly approved public contact/profile links; do not introduce a backend form or expose private details. |
| About page | The migrated site is missing the previous About content. The source biography exists in the legacy Shirone repository, but its old formatting should not be copied wholesale. | M12: rewrite/adapt into the accepted first-person, conversational About structure in `STATIC-PAGES-SPEC.md`; preserve factual experience and measurable outcomes. |
| Gold Price Tracker dashboard | The legacy `/dashboard/` route used this Looker Studio report: `https://datastudio.google.com/embed/reporting/a92f4650-168c-431c-ac80-37e4836eb526/page/p_ncx16zw10d`, associated with [Gold Price Tracker](https://ibnulab.com/writing/2025-11-20-gold-price-tracker/). | M12: place the responsive embed in the article rather than recreate a standalone dashboard route. Include an accessible title, direct-open link, and graceful fallback. |
| Studio frontmatter | Studio now exposes `featured` and `pinned` as separate editable Boolean fields. The Studio editor and Portfolio's standalone Studio adapter both normalize `Project`, `Projects`, and case variants to the canonical `Project` category (Studio PR #92 plus adapter regression coverage). PR #80 is merged; unit/API coverage verifies independent values and defaults. Browser save/reload verification remains outstanding. | M9: complete the browser round-trip check for both fields, including preservation of unrelated legacy frontmatter. |
| Studio scope drift | Studio's current product instructions and project plan target Portfolio only. Retired Series/Moments API cleanup (Studio PRs #82 and #83), preview/dependency cleanup (#86), product-scope reconciliation (#87), page-bundle-first post creation (#88), and adapter/content-contract alignment (Portfolio PR #20) are merged, with CI passing. | M9: browser-check Posts, Media, Publishing, and the Portfolio metadata workflow. Preserve only authoring features Portfolio actually supports. |
| Social preview | The Discord share test for [Welcome to My World](https://ibnulab.com/writing/2025-10-06-welcome-to-my-world/) displayed the correct preview. | Verified by user report. Retain representative social-preview checks in regression QA. |
| Archive/content consistency | The live archive previously showed 11 published pieces across two pages. At that time, the owner identified `testing-new-post` as an intentional public testbench. The owner later cleaned up published-post statuses; that later state supersedes the earlier testbench instruction. Treat current publication status as owner-controlled and do not republish or otherwise alter it without approval. The owner also selected `Project` as the canonical category label; the sole legacy `Projects` entry is normalized to `Project`, consolidating both into one category archive without changing post slugs or URLs. The former `/writing/category/projects/` URL is retained as a permanent 301 redirect to `/writing/category/project/`. | M9: category decision is implemented with production-output regression coverage. Live archive/search/RSS/MDX parity and Studio browser verification remain open. |
| MDX publishing | The repository contains a non-draft `a-small-note.mdx`. Portfolio PR #21 registered the official MDX integration; production-output tests verify its generated route and discovery entries. The user has now confirmed that the live `/sitemap.xml` is valid XML and lists 12 published article URLs, including `/writing/a-small-note/`. Earlier live archive observations reported 11 entries, so archive/search/RSS parity and the MDX detail route still need direct confirmation. The production smoke workflow was rerun after PR #65 merged, but GitHub Actions received HTTP 403 on `/` with `server=cloudflare`, `cf-mitigated=challenge`, and a Cloudflare `Just a moment...` challenge page (Ray ID `a68388f37c93a390-SEA`). The user inspected the matching Security Events entry: `Service` is **Bot fight mode**, with **Managed Challenge** as the action. This identifies original Bot Fight Mode—not Super Bot Fight Mode—as the blocker. Original Bot Fight Mode cannot be bypassed by custom WAF Skip rules, so do not add a secret-header exception or weaken site-wide protection. The smoke request is stopped at Cloudflare before application/discovery checks run; this is not evidence of an origin application failure. A viable production-smoke strategy needs a separately approved approach that preserves the site's bot protection (or an owner-approved security trade-off); until then, treat this automated production check as edge-blocked rather than changing application routes. Archive/search/RSS parity and MDX detail-route verification remain open. | M9: verify the live archive, search index, RSS, MDX detail route, and legacy redirects; rerun the read-only production smoke workflow and inspect any remaining edge response diagnostics. Do not deploy or change content to mask the discrepancy. |
| Live visual fidelity | The live website has been reported to differ significantly from the accepted preview. | M10 audit / M11 implementation: compare header, hero, typography, colors, spacing, content widths, archive, article, and responsive behavior against the accepted reference and written specs. Do not guess at the screenshot details while the image is inaccessible. |
| Shirone dependency | Shirone is no longer an active implementation target; Portfolio replaces the old site. | Do not preserve Shirone-only behavior or maintain a dual-site compatibility requirement. Use Shirone only as a historical source for migration/content verification when needed. |

## Reconciled product baseline

The following are existing accepted requirements, not new feature proposals:

### Homepage
- Compact personal hero, not a full-screen splash.
- Default split composition: text left, image right; text left-aligned.
- Headline: “Exploring ideas, making things, and figuring it out along the way.”
- Playfair Display headline with “along the way” selectively accented in Dancing Script.
- Supporting line: “Learning as I go.”
- One subtle “Explore my writing” action.
- Hero image links to the featured post when both featured post and image exist; image remains visible on mobile by default with a site-owner setting.
- Featured post, three recent posts, short About introduction, and shared footer.

### Writing and post experience
- Unified post-first model for articles, notes, projects, and case studies.
- Archive is an editorial vertical list, not a dense multi-column card grid.
- Archive includes pagination, category/tag filters and archives, search, pinned ordering, and clear result context.
- `featured` controls homepage prominence; `pinned` controls priority in relevant listings. They are independent optional Booleans.
- Article detail prioritizes reading: centered editorial header by default, comfortable narrow reading column, optional wider cover, restrained in-flow TOC, semantic content components, related writing, and chronological previous/next navigation.
- Reading time is enabled by default and configurable. TOC and related posts retain their accepted hybrid behavior.
- Markdown is the default authoring format; MDX is opt-in.

### Static pages and site-wide behavior
- About is editable, first-person, conversational, and not a formal résumé.
- Contact uses a configured direct email link and optional public profile links; no backend form is required.
- One quiet, shared responsive footer.
- Global static-index search over published posts only.
- Canonical metadata, social previews, conservative structured data, RSS, sitemap, robots.txt, and a designed 404.
- Semantic/keyboard accessibility, visible focus, reduced-motion support, and responsive media.
- Static-first delivery; no analytics, tracking, remote search, comments, reactions, or third-party scripts by default.

## Milestone boundaries

- **M9 — Content verification:** finish migrated content/assets/URL checks, Studio adapter compatibility (including `featured` and `pinned` round-trip), and regression tests. Do not redesign here.
- **M10 — Post-launch review:** complete evidence-based live-site/spec comparison and maintain a prioritized backlog. M11 implementation is separately approved; M12 and M13 have since received implementation work; see the current roadmap for their reconciled status and remaining deliverables.
- **M11 — High-impact UX/design:** implement source-confirmed alignment and responsive/accessibility refinements against the accepted reference. The text-only wordmark is the approved current header; separate logo artwork and favicon/touch icons are deferred pending owner approval.
- **M12 — Content refinement:** adapt and publish the About content, integrate the Looker Studio dashboard into the Gold Price Tracker article, and refine priority case studies/content.
- **M13 — Performance/SEO/discoverability:** measure first, then improve image delivery, metadata, structured data, indexing, feeds, sitemap, and production performance where evidence supports it.

## Open audit checklist

- [ ] Retrieve/inspect the accepted design image and complete a side-by-side comparison with the live site.
- [x] Complete a source-level comparison of the homepage, writing archive, post detail, About, Contact, navigation, footer, and 404 against their accepted specs; findings are recorded below.
- [ ] Complete hands-on visual, responsive, keyboard, and screen-reader QA for those surfaces; source inspection does not establish browser behavior or visual fidelity.
- [x] Record the source-level requirements as implemented, outstanding, or deliberately deferred in the comparison below.
- [ ] Browser-verify Featured/Pinned independent load, edit, save, and reload in Studio; confirm unrelated legacy frontmatter is preserved.
- [x] Merge Studio PRs #82 and #83 to remove retired Series/Moments UI and API workflows.
- [ ] Browser-verify Studio Posts, Media, and Publishing still work against Portfolio, including Featured/Pinned save-and-reload.
- [x] Add CI coverage for Featured/Pinned mapping and independent defaults; verify migrated-post routes, canonical post URLs, legacy redirects, rendered local images, and production discovery consistency.
- [x] Add a site-wide production-output check for same-site HTML links and local asset references (Portfolio PR #33).
- [ ] Perform live/browser verification of migrated posts, media loads, redirects, canonical behavior, sitemap, RSS, search index, and the MDX detail route.
- [x] Verify the published MDX note is represented in the production build's archive, route, search index, RSS, and sitemap (automated coverage; live browser verification remains open).
- [x] Consolidate `Project` and `Projects` under the canonical `Project` category in content, Studio, and the Portfolio adapter; retain a 301 redirect from the former category URL (Portfolio PRs #74–#76; Studio PR #92).
- [x] Preserve the owner's then-current `testing-new-post` testbench decision during the earlier verification phase. **Superseded:** the owner later cleaned up published-post statuses; this historical checklist item does not mean the testbench must remain public now. Current Studio publication state is authoritative.
- [x] Produce a prioritized M11–M13 backlog with evidence, impact, and milestone assignment. The owner has now approved M11; M12 and M13 remain deferred.

## Verification evidence added 2026-12-11

- Studio PR #80 (Featured/Pinned metadata) is merged; Worker API and frontmatter tests cover independent values.
- Studio PR #82 (retired Series/Moments API) and PR #83 (retired UI/modules) are merged; their CI checks passed.
- Portfolio PR #20 is merged; it aligns adapter metadata warnings and the integration guide with the actual schema. Content/schema tests and the production build passed.
- Portfolio PR #21 is merged; it enables the official Astro MDX integration and adds production assertions for the published MDX post. CI passed, including the MDX route/discovery checks.
- Portfolio PR #24 is merged; production output now explicitly verifies that the published MDX post appears in the Writing archive as well as its route, search index, RSS, and sitemap. CI passed.
- Portfolio PR #25 is merged; production output verifies that the first Writing archive page links to page 2 and that page 2 renders its page indicator and previous-page navigation. CI passed.
- Portfolio PR #27 is merged; production output iterates every published search-index entry and verifies its generated route is present in the build, with matching entries in RSS and the sitemap. CI passed.
- Portfolio PR #29 is merged; the migrated MelonEats inline image now uses the existing descriptive `coverAlt` text, and a production-output assertion protects the rendered alternative text. CI passed.
- Portfolio PR #30 is merged; production output now verifies that every rendered image includes an `alt` attribute, allowing empty values for intentionally decorative images. CI passed.
- Portfolio PR #31 is merged; article category/tag links now use the same taxonomy normalizer as archive routes, with production coverage that checks every rendered taxonomy link resolves.
- Portfolio PR #32 is merged; image-grid directive parsing now validates integer columns and positive aspect ratios, and Studio preview defaults/column bounds match Portfolio. Both repositories' unit tests and builds passed.
- Studio PR #84 is merged; the editor preview now mirrors all five Portfolio image-grid fit modes (`contain`, `cover`, `fill`, `none`, `scale-down`) and defaults invalid values to `contain`. Unit tests and the Studio build passed.
- Studio PR #85 is merged; the Studio image-grid preview now matches Portfolio's two-column default and integer column validation/clamping. Unit tests and the Studio build passed.
- Studio PR #86 is merged; retired Shirone preview CSS and the unused KaTeX dependency were removed, the preview contract documentation now describes only Portfolio-supported Markdown/callouts/image grids, and the Studio image-grid aspect fallback matches Portfolio's `16/9` default.
- Studio PR #87 is merged; the living Studio plan and original v1.0.0 release notes now distinguish the active Portfolio-only product scope from historical Shirone-backed features.
- Studio PR #88 is merged; new posts now default to page bundles (`<slug>/index.md`) so post-local media is available, while standalone Markdown/MDX remains an explicit option. Path-generation and API tests cover both structures.
- Portfolio PR #33 is merged; production output scans generated HTML for same-site links and local asset references and confirms each resolves to a generated file. The production build and output suite passed.
- Portfolio PR #34 is merged; the source-level comparison against the accepted page/site specifications is recorded below, with M11–M13 findings kept out of implementation scope.
- A second source audit covered all 14 post files: no unsupported MDX imports/declarations or unsupported legacy directives were found in the content body. The only local Markdown links found were image references, which are covered by the production asset-resolution check.
- The current repository tree contains 14 files under `public/images/`. A source audit of all 14 post files mapped every asset to a cover image, Markdown/HTML body image, or the shared fallback illustration; no missing or orphaned image assets were found after decoding URL-escaped filenames.
- Portfolio PR #22 is merged; a new production-output regression test scans generated HTML for local `/images/` and `/uploads/` image references and confirms each referenced file exists in `dist/`. The test also handles URL-encoded filenames. CI passed.
- A source-level audit of all 14 post files found eight local Markdown image references; all eight map to existing files in `public/images/`. This includes the MDX-enabled content and the currently published Studio verification post. This is repository evidence, not a live CDN/browser load check.
- Portfolio production-output tests enumerate the eight migrated post routes, their canonical URLs, twelve migrated media files, and eight legacy 301 redirects.
- Live spot checks: the homepage exposes the approved headline/supporting line and expected Featured / Recent / About section order; the Writing archive renders 11 published entries across two pages. `Welcome to my world!`, `MelonEats - Recipe Finder`, `Gold Price Tracker`, `Comment System`, `Guest Speaker`, `Customer Growth`, and `Passenger Satisfaction Analysis` load with their expected article structure and navigation. The Passenger Satisfaction article exposes all three analysis images in its grid. The legacy `/posts/2025-10-06-welcome-to-my-world/` URL redirects to the canonical `/writing/` route. These crawler checks do not replace hands-on browser checks for image loading, lightbox interaction, or responsive layout.
- About content and the Gold Price Tracker Looker Studio embed remain M12 work, not M9/M10 implementation scope.

## Source-level specification comparison (2026-12-11)

This review compares the current source implementation with the accepted page and site-wide specifications. It is not a visual acceptance pass: the approved reference image is still unavailable for reliable side-by-side inspection, and browser/assistive-technology checks remain open.

### Implemented or substantially aligned

| Surface | Source evidence | Assessment |
|---|---|---|
| Homepage composition | `src/pages/index.astro` renders the compact hero, featured post, three recent posts, and short About introduction in the accepted order. The headline, supporting line, writing action, featured-post image link, and mobile image visibility match the accepted default behavior. | Section order and default copy align. The homepage reuses the archive's pinned-first sorter for its featured fallback and recent-writing list, although the homepage spec calls for the three newest eligible posts by publication date. Hero copy/presentation are also hard-coded rather than editable/configurable. Record both under M11 rather than changing homepage behavior during the audit. |
| Writing archive | `src/pages/writing/index.astro` and the taxonomy routes use the editorial vertical list, shared pinned-first sorting, and ten-item crawlable pagination. | Taxonomy pagination is implemented in PR #97. Combined category/tag filters and URL-persisted filter state remain open M11 requirements; see the implementation log. |
| Post detail | `src/pages/writing/[...slug].astro` includes the editorial header, category, date, reading-time estimate, optional cover, generated TOC, body, tags, image lightbox, previous/next links, and related writing. | The principal reading experience is present. Browser checks for TOC anchors, keyboard lightbox use, image loading, and responsive behavior remain outstanding. |
| About and Contact | Both routes render their Markdown content from the Pages collection. Contact additionally reads configured email/profile actions from site configuration (Portfolio PR #55). | About is editable but still generic. Contact is editable and its contact actions are privacy-safe; remaining work is content refinement and adding only owner-approved public details. Keep both within M12 and do not invent or expose personal details. |
| Shared shell | `BaseLayout` provides semantic header/main/footer landmarks, skip link, page language, canonical/social metadata, RSS autodiscovery, and structured data. The shared footer uses configured links and a generated copyright year. | Core shell is present. The header configuration exposes options that the component does not currently consume; see M11. |
| Accessibility foundations | Source includes labeled navigation/search controls, native dialog elements, keyboard handling, focus restoration for the image viewer, skip navigation, visible focus styles, image alt attributes, and reduced-motion CSS. PR #30 and PR #33 add production-output checks for image alternatives and local references. | Good source foundations; this is not a substitute for keyboard-only or screen-reader testing in a real browser. |
| Discovery surfaces | Static search index, RSS, sitemap, and robots.txt are generated. Production tests verify every published post is represented in its route, search index, RSS, and sitemap, and that local rendered references resolve. | Post-level discovery and generated file existence are covered by CI. Some route coverage and ordering details still need M13 review. |

### Confirmed gaps and milestone disposition

| Priority | Finding | Evidence | Milestone |
|---|---|---|---|
| High | Category, tag, and paginated archive pages pass `currentPath="/writing/"` to `BaseLayout`, so their canonical metadata points to the main Writing archive rather than each page's own URL. | `src/pages/writing/category/[slug].astro`, `src/pages/writing/tag/[slug].astro`, and `src/pages/writing/page/[page].astro`. | M13 — correct canonical handling and add production assertions. |
| High | The sitemap includes the homepage, Writing root, About, Contact, and published post routes, but omits generated category/tag archives and paginated Writing pages. | `src/pages/sitemap.xml.ts` builds its path list from only those four static routes plus posts. | M13 — include all intended canonical archive routes and test exclusions. |
| High | RSS reuses `sortPosts()`, which prioritizes pinned posts before publication date. The accepted RSS spec requires newest-first publication chronology; a pinned older post can therefore appear ahead of a newer post. | `src/pages/rss.xml.ts` calls `sortPosts`; `src/lib/content.mjs` explicitly sorts pinned posts first. | M13 — give feeds their own chronological ordering and add a pinned-old-post regression fixture. |
| Medium | The generated `404.html` contains a canonical reference to `/404/`, which is not a generated route, and does not emit a noindex directive. | Production link-audit CI initially exposed the canonical reference in `dist/404.html`; `BaseLayout` currently emits canonical metadata for every page by default. | M13 — treat 404 as non-indexable and omit its canonical URL. |
| Medium | Social metadata has no configured default/fallback image. Pages without a cover emit no Open Graph or Twitter image, despite the accepted site-wide spec calling for a configured fallback. | `src/layouts/BaseLayout.astro` only emits social image tags when the optional `image` prop is supplied; `siteConfig` has no default social image. | M13 — configure and validate a real approved fallback asset; do not invent artwork during this audit. |
| Medium | The archive currently offers direct category links and a tag dropdown, but not combined category-plus-multiple-tag filtering or filter state in shareable URLs. Category/tag archive pages also have no pagination. | `src/components/ArchiveFilters.astro` links directly to single taxonomy routes; category/tag pages render every matching post without `Pagination`. | M11 — assess the intended discovery interaction and implement only the accepted, useful scope. |
| Medium | The search overlay is blank before a query and has no explicit clear-query control or URL-persisted query state. | Search UI and rendering logic in `src/components/SiteHeader.astro`. | M11 — refine empty/clear states and decide whether shareable query state materially improves use. |
| Medium | Several header settings are declared but not wired into the component, including mobile menu presentation, wordmark symbol asset/alignment/color, navigation typography, and search icon size. The mobile menu currently has one implementation rather than honoring the configured `fullscreen`/`drawer`/`dropdown` mode. | `src/config/site.ts` declares these values; `src/components/SiteHeader.astro` only applies a subset of them. | M11 — either wire the accepted settings or remove unsupported dead configuration after confirming the desired scope. |
| Resolved in PR #96 | Homepage hero copy and presentation were embedded directly in `src/pages/index.astro`. | The accepted copy, CTA, composition, text alignment, and mobile image visibility now come from typed `siteConfig.homepage.hero` settings. Default output remains aligned with the accepted reference. | Implemented with regression coverage; no logo artwork or new imagery introduced. |
| Medium | The homepage uses the archive's pinned-first `sortPosts()` result for its recent-writing cards and for the fallback featured item when no explicit `featured` post exists. This can surface an older pinned post ahead of newer writing, contrary to the homepage spec's newest-first recent list. | `src/pages/index.astro` derives `featured` and `recent` from `sortPosts()`; `src/lib/content.mjs` prioritizes `pinned` before publication date. | M11 — separate homepage recency selection from archive pinned ordering and add a pinned-old-post regression case. |
| Deferred | The About page is not yet the adapted legacy first-person biography, and the Gold Price Tracker article does not yet contain the legacy Looker Studio embed. | Current About page and the audit's recorded legacy source details. | M12 — content and case-study refinement. |
| Deferred | The live appearance has not been compared side by side with the accepted design image, and no full browser responsive/accessibility pass is recorded. | The reference image remains inaccessible to the audit tooling; crawler output cannot verify visual layout or interaction quality. | M10 exit dependency, then M11 implementation/QA. |

### M10/M9 verification boundaries

- Automated source/build checks are now broad: published routes, canonical post URLs, legacy redirects, exact URL-set equality (including duplicate rejection) across Writing archive/search index/RSS/sitemap, draft and scheduled-post exclusion from production output, publication-date and page/post schema edge cases, archive pagination, taxonomy links, image alternatives, local image assets, and all same-site HTML link/resource references. Portfolio PR #38 added archive membership coverage; PR #39 tightened it to inspect only the Writing archive pages, avoiding false positives from article pages.
- Portfolio PR #33 adds the site-wide internal-reference check. PR #38/#39 verify published-post membership in archive pages. These checks validate generated local files; they do not make external URLs, redirects at the edge, or browser network behavior testable.
- The source-level audit found no unsupported MDX declarations or unsupported legacy directives in the 14 post files inspected.
- The homepage and Writing archive are currently crawlable. The live Writing archive reports **11 pieces** across two pages, but the current Portfolio source contains **12 published posts**. The published `src/content/posts/a-small-note.mdx` entry (`draft: false`, `publishedAt: 2026-12-06`) is absent from both archive pages, and the direct `/writing/a-small-note/` route is not accessible to the crawler. CI's production build does generate and verify this MDX route and its discovery entries, so this is now a live deployment discrepancy to investigate; do not mark MDX live verification complete.
- Portfolio PR #46 is merged; production output now requires the search index, RSS, and sitemap to expose exactly the same published-post URL set, and rejects duplicates in each surface. CI passed.
- Portfolio PR #50 is merged; direct schema tests cover the published-post publication-date requirement, drafts without dates, same-day update dates, and strict Pages metadata. CI passed.
- Portfolio PR #49 is merged; production output now compares the unique post rows across every Writing archive page against the exact published search-index URL set. This rejects both missing/extra archive entries and duplicate post rows; the row-level matcher accounts for separate image/title links within a single row. CI passed.
- Portfolio PR #50 is merged; content/schema tests now explicitly cover public-post publication dates, drafts without dates, same-day update dates, and strict Pages metadata. CI passed.
- Portfolio PR #51 is merged; the read-only live production smoke check now compares the exact post URL sets across archive rows, search index, RSS, and sitemap, including duplicate rejection. CI passed; executing the workflow against production remains pending.
- Portfolio PR #53 is merged; the read-only live smoke test now checks all eight migrated legacy `/posts/.../` URLs, requiring a 301 response, same-origin Location, and exact canonical `/writing/.../` destination. CI passed; production execution remains a separate manual step.
- Portfolio PR #47 is merged; a non-draft post with a future publication date is now a separate production fixture. CI verifies it has no generated route and appears in neither the archive, search index, RSS, sitemap, nor any generated public text. This complements the existing draft-only fixture. CI passed.
- Portfolio PR #42 adds a manually triggered, read-only production HTTP smoke workflow. It checks the live archive against the search index, every indexed post route, RSS, sitemap, the published MDX note, canonical origin, robots, and 404 behavior. It does not deploy or change Cloudflare settings; use it after an approved production deployment or during live discrepancy investigation. The workflow has not yet been run against production.
- The public homepage includes the Studio verification entry, which the owner has confirmed should remain published as a testbench. The owner selected `Project` as the canonical category; the legacy `Projects` entry is normalized to that label without changing the post's route.
- The accepted screenshot comparison, Studio browser round-trip, and full mobile/keyboard/screen-reader QA remain open. These cannot be honestly closed by source inspection or CI.

## Proposed prioritized improvement backlog

This is the evidence-based M10 proposal. Priorities are relative, not a promise to begin later-milestone work early. M9 browser/content verification and the M10 accepted-reference comparison remain dependencies.

| Priority | Milestone | Work item | Impact | Effort | Dependency / acceptance evidence |
|---|---|---|---|---|---|
| P0 — resolve live discrepancy | M9 | Reconcile the reported live Writing archive count (11) with the 12 published source posts, including the MDX note. | High — a published article may be absent from the live discovery surface. | Medium | Source/build tests now compare archive, search index, RSS, sitemap, and every post route. Live confirmation remains blocked because original Cloudflare Bot Fight Mode challenges the production smoke client's first request; do not change protection or deploy without owner approval. |
| P0 — close verification | M9 | Complete Studio browser round-trip for Posts, Media, Publishing, Featured/Pinned, and both supported bundle modes. | High — validates the actual authoring-to-publishing workflow. | Medium | Requires an authenticated browser session; confirm save/reload and that unrelated frontmatter survives. |

| P0 — close audit | M10 | Compare the live homepage, archive, article, static pages, header, footer, and mobile layouts against the accepted design image and written specifications. | High — resolves the known visual-fidelity uncertainty. | Medium | Requires the accepted reference image and browser review; record differences before changing styles. |
| P1 | M11 | Correct homepage selection semantics: explicit Featured first, otherwise newest published post; recent writing should be the three newest posts independent of archive pin priority. | High — makes homepage content chronology predictable. | Low | Add regression coverage with an older pinned post and a newer unpinned post. |
| P1 | M11 | Reconcile header configuration with implementation: wire the accepted mobile-menu and wordmark/navigation settings, or remove unsupported settings after scope confirmation. | High — prevents misleading configuration and enables the agreed responsive behavior. | Medium | Use the accepted reference and browser QA to validate desktop/mobile behavior and focus management. |
| P1 | M11 | Bring archive discovery closer to the accepted interaction model: combined category/tag filtering, stable shareable filter state, and pagination for taxonomy archives where useful. | High — improves browsing as the writing collection grows. | Medium–High | Confirm the intended URL shape and preserve crawlable static routes. |
| P2 | M11 | Refine search's initial empty state, clear-query affordance, and optional URL persistence. | Medium — improves discoverability and interaction clarity. | Low–Medium | Validate with keyboard-only interaction and mobile viewport. |
| P1 | M12 | Adapt the About page into the accepted first-person narrative using the verified legacy biography and measurable outcomes. | High — restores important personal context. | Medium | Content review; avoid résumé-style chronology and do not invent claims. |
| P1 | M12 | Embed the existing Gold Price Tracker Looker Studio report in its article with responsive sizing, title, direct-open link, and fallback. | Medium–High — restores the old dashboard's useful context in the correct content location. | Low–Medium | Use the exact legacy report URL already recorded in this audit. |
| P2 | M12 | Refine the Contact page copy and add any explicitly approved public contact/profile details while keeping email/profile actions in site configuration. | Medium — makes the contact destination useful while keeping private details out of the repository. | Low–Medium | Owner-approved copy and public links only; retain the editable Pages-collection content and current privacy-safe fallback. |
| P2 | M12 | Review priority project/case-study posts for context, outcomes, supporting media, and accurate taxonomy. | Medium — strengthens portfolio usefulness. | Medium | Content decisions and owner review; keep Posts/Pages as the only content types. |
| P1 | M13 | Correct canonical URLs for taxonomy/paginated archive routes; include valid category/tag and paginated archive pages in the sitemap. | High — fixes indexing signals and discovery coverage. | Medium | Production assertions for self-canonical routes, sitemap inclusion, and draft/invalid route exclusion. |
| P1 | M13 | Make RSS strictly newest-first by publication date rather than reusing pinned-first archive sorting. | Medium–High — aligns feed chronology with subscriber expectations. | Low | Add a pinned older post fixture and assert feed ordering. |
| P1 | M13 | Make the 404 response non-indexable and remove its nonexistent canonical target. | Medium — avoids publishing a misleading canonical for an error page. | Low | Verify deployed hosting returns HTTP 404 and emits noindex without a canonical URL. |
| P2 | M13 | Add a configured default social-preview image and validate generated OG/Twitter metadata for posts and static pages. | Medium — improves sharing consistency. | Low–Medium | Requires approved artwork; never substitute an invented brand mark. |
| P2 | M13 | Establish Lighthouse/Core Web Vitals and image/font delivery baselines before optimization. | Medium — directs performance work by evidence. | Medium | Capture representative mobile/desktop measurements before changing delivery strategy. |

### Milestone exit snapshot

- **M9:** Automated source/build verification covers exact discovery-set consistency across archive, search index, RSS, sitemap, and individual post routes, plus independent draft/scheduled-content exclusion. A reported live discrepancy (11 archive entries versus 12 published source posts) remains unresolved because original Cloudflare Bot Fight Mode challenges the production smoke client's first request. Studio browser round-trip verification remains open. The earlier `testing-new-post` testbench state and `Project` category consolidation were implemented and covered by tests; the owner later cleaned up published-post statuses, so no current publication state is implied. Studio now normalizes Project/Projects variants in both metadata editing and the actual Portfolio save boundary. M9 is not closed.
- **M10:** Source-level specification comparison and a prioritized draft backlog are recorded. The accepted-reference visual comparison and hands-on review remain open, so M10 is not closed.
- **M11–M13:** Findings are assigned and prioritized only. No implementation from these milestones is authorized by this audit update.

## Sources of truth

- `PROJECT-PLAN.md`
- `DESIGN-PRINCIPLES.md`
- `DECISIONS.md`
- `ROADMAP.md`
- `IMPLEMENTATION-PLAN.md`
- `specs/HOMEPAGE-COMPONENT-SPEC.md`
- `specs/WRITING-ARCHIVE-SPEC.md`
- `specs/POST-DETAIL-SPEC.md`
- `specs/STATIC-PAGES-SPEC.md`
- `specs/SITE-WIDE-ESSENTIALS-SPEC.md`


### Static Pages content contract

- Portfolio PR #55 is merged; the Contact route now renders its Markdown source from the Pages collection, matching the existing About route and the accepted static-page specification. The route description also comes from page metadata; configured email/profile links remain in site configuration. CI passed.
- A production-output regression test verifies that both About and Contact render their editable Pages content.


### Page-bundle URL edge cases

- Portfolio PR #57 is merged; filename-derived slug handling now treats only a nested `index.md`/`index.mdx` as a page-bundle entry point. A root-level `index.md` maps to `/writing/index/` instead of colliding with the Writing archive root.
- Regression tests cover nested bundles, MDX bundles, Windows-style separators, and the root-level `index.md` edge case. CI passed.


### Encoded media-path traversal hardening

- Portfolio PR #59 rejects encoded and repeatedly encoded dot-segment traversal, encoded path separators, and malformed percent-encoding in media paths. Ordinary `../` validation alone was insufficient because URL parsing normalizes `%2e%2e` segments.
- Regression coverage includes mixed-case and partially encoded dot segments, double encoding, encoded slash/backslash, and malformed escapes. CI passed.


### Cross-project media-path security checks

- Portfolio PR #59 is merged with CI passed. The public media resolver rejects percent-encoded and multiply encoded dot traversal, encoded slash/backslash separators, and malformed escapes before emitting local asset paths.
- Studio PR #89 is merged with CI passed. The metadata editor consistently reads and writes canonical Portfolio `coverImage` / `coverAlt` fields when legacy aliases coexist.
- Studio PR #90 is merged with CI passed; its publishing adapter now rejects the same encoded traversal and separator cases before writing cover metadata.


### Studio frontmatter compatibility

- Studio PR #91 is merged with CI passed. The API post-list parser now recognizes UTF-8 BOM-prefixed YAML frontmatter, and the Portfolio adapter preserves the BOM when saving. Regression tests cover both list metadata extraction and save normalization.


### Production smoke sitemap scope

- Portfolio PR #62 corrects the read-only production smoke checker to compare only `/writing/<post>/` sitemap entries with the published search index. The sitemap also intentionally contains the homepage, About, Contact, and Writing archive; these static routes must not be treated as post entries.
- Extractor regression tests cover a realistic mixed sitemap and reject URLs outside the production origin. PR #62 is merged with CI green; this follow-up adds the test file to the standard `npm test` command so it is actually executed on every CI run.


### Production smoke — Cloudflare challenge diagnosis

- PR #65 is merged and its sequential request/diagnostic changes are active in the workflow.
- The subsequent run failed on the homepage (`/`), before reaching sitemap or the discovery-surface comparisons. Response evidence: HTTP 403; `server=cloudflare`; `cf-mitigated=challenge`; HTML title/body begins `Just a moment...`; Ray ID `a68388f37c93a390-SEA` (SEA colo).
- The browser-accessible sitemap remains user-confirmed; this Actions response does not invalidate that observation. The latest run does **not** test archive/search/RSS/MDX parity because the first request is challenged.
- Next diagnostic: in Cloudflare **Security → Analytics → Events** (or Security Events, depending on dashboard layout), find the Ray ID and inspect the **Service** field. Record the product/rule responsible before changing configuration.
- Cloudflare's current WAF documentation states that custom-rule Skip can bypass Super Bot Fight Mode, Managed Rules, and rate-limiting phases, but cannot bypass original Bot Fight Mode. Original Bot Fight Mode is outside the Ruleset Engine and has no per-request custom-rule exception. Therefore, a secret-header-based custom Skip exception is only viable if the event identifies a skippable product such as Super Bot Fight Mode; it must not be implemented as a presumed universal fix.
- No Cloudflare settings, application code, production content, or deployment were changed as part of this diagnosis. Keep the smoke workflow read-only and preserve the existing protection until the exact source is known.


## Verification evidence added 2026-12-12

- Portfolio PR #74 normalizes the migrated `Projects` category to `Project`, preserves the intentional public `testing-new-post` testbench, and adds regression coverage.
- Portfolio PR #75 adds a permanent 301 redirect from `/writing/category/projects/` to `/writing/category/project/` and verifies the redirect in production output and the read-only smoke checker.
- Studio PR #92 normalizes singular/plural and case variants of the Project category in Studio's taxonomy picker and frontmatter workflow.
- Portfolio PR #76 applies the same category normalization at the standalone Studio adapter boundary, preserves unrelated categories, and verifies that source frontmatter is not mutated.
- Portfolio PR #76's merge commit is `121fb9b2c68700908323fa62bb3ca11cdac79b05`; its main-branch CI run #48867365561 completed successfully.
- The owner inspected Cloudflare Security Events for the production smoke challenge and confirmed `Service: Bot fight mode` with `Action taken: Managed Challenge`. This confirms original Bot Fight Mode as the blocker. Do not propose a custom WAF Skip rule or secret-header bypass for this event; keep production protection unchanged unless the owner explicitly approves a different security approach.
- No production deployment or Cloudflare configuration change was made.


### Studio integration follow-through — 2026-12-12

- Studio PR #97 is merged. The metadata editor reads legacy `pubDate` values and updates the existing alias in place, while retaining canonical `publishedAt` / `published` precedence. Regression coverage passed.
- Studio PR #98 is merged. The Portfolio-target save adapter now normalizes case- and whitespace-variant `Project` / `Projects` category values to canonical `Project`, while preserving unrelated categories. Regression coverage passed.
- Studio PR #99 is merged. The Media Library guide now documents the implemented Portfolio-only, post-scoped media workflow for both page-bundle and standalone Markdown/MDX posts, including slug-scoped image storage, upload constraints, and publishing-branch behavior.
- Studio main-branch verification run #854 passed for merge commit `3173e4148cc0b7d86a4d26e887e56885a8f7eb14`. Portfolio main-branch CI remains green at run #365.
- A source-level recheck of the Portfolio discovery surfaces confirmed that archive pages, search index, RSS, sitemap, and post detail routes all use the shared published-post filter. Existing production-output and smoke tests compare their post URL sets and verify the published MDX note. This is source/build evidence, not a substitute for the blocked live production smoke run.
- The RSS generator currently reuses archive sorting, which places pinned posts before newer unpinned posts. This is a known M13 backlog item and was deliberately left unchanged during the M9/M10 work.
- No production deployment, public content edit, or Cloudflare configuration change was made.


### M11 implementation authorization and first finding — 2026-12-12

- The owner explicitly approved opening M11 while the outstanding M9/M10 live-production, Studio browser, visual, responsive, and accessibility verification items remain open. Keep M9 and M10 marked in progress until their own exit criteria are met.
- The first source-confirmed M11 issue is a mismatch between the homepage's editorial roles and its ordering implementation. The homepage previously consumed the archive's pinned-first ordering for both its Featured fallback and Recent writing list. The homepage specification instead calls for a separately selected Featured post and the three newest eligible published posts in Recent writing.
- The implementation now sorts homepage candidates by publication date, selects an explicitly `featured` post when present (otherwise the newest post), and fills Recent writing with the newest remaining posts. Archive pinned-first ordering remains unchanged.
- Added a regression test proving date ordering ignores pinned priority while the existing archive test continues to prove that pinned posts lead the archive.
- The same M11 pass wires already-documented header settings into the shared header: wordmark color, desktop navigation font family/size/weight, and search icon size now follow `siteConfig` instead of being partially hard-coded in the component styles.
- A follow-up inspection of the three documented mobile-menu modes found two dismissal gaps: dropdown mode had no outside-interaction dismissal, and an open mobile menu could retain the document scroll lock when resizing into the desktop breakpoint. The shared header now dismisses dropdown mode on outside pointer interaction and closes an open mobile menu on the 760px breakpoint transition, releasing the scroll lock and returning focus to the current desktop navigation item when appropriate. Regression tests cover both behaviors; drawer mode retains its existing backdrop dismissal and all modes retain Escape handling.
- This is an M11 presentation correction only. It does not change frontmatter, post URLs, archive ordering, RSS ordering, public content, production configuration, or deployment state.
- The existing M13 RSS pinned-first ordering note remains a separate backlog item; this change deliberately does not alter the feed.


### M11 navigation follow-through — 2026-12-12

- The homepage ordering and shared-header configuration work was merged in Portfolio PR #79. Main CI #372 passed, including the production-output suite; the Cloudflare PR preview for that change also completed successfully.
- A second confirmed M11 gap is that `siteConfig.header.mobileMenuMode` already declared `fullscreen`, `drawer`, and `dropdown`, but the header always rendered the fullscreen treatment. The implementation now applies the configured mode, adds a dismissible backdrop for the drawer, and preserves focus-on-open, focus trapping, Escape-to-close, and expanded-state announcements.
- Added standard-CI regression checks for the documented mode options, their styling hooks, and keyboard/backdrop dismissal behavior. This remains a source-level check; hands-on mobile and assistive-technology verification is still required under M9/M10.

### M11 search usability follow-through — 2026-12-12

- The accepted Site-wide Essentials specification calls for a helpful initial state in the global search dialog. Source inspection found that opening search with an empty query left the results region blank.
- The dialog now displays concise guidance to search published writing by title, topic, or keyword. The existing no-results message remains distinct and unchanged.
- Added a regression assertion to the shared header test suite. This is a small progressive-enhancement improvement; it does not change search indexing, matching, URLs, content, or network behavior.


### M11 global search empty and clear states — 2026-12-12

- Portfolio PR #83 adds a helpful initial prompt when the global search dialog opens before a query is entered; the no-results state remains distinct.
- The same search follow-through adds an explicit, keyboard-operable **Clear search** control while a query is present. Activating it empties the query, restores the initial prompt, and returns focus to the search input. This supplements the browser-native search-input clear affordance and makes the accepted requirement explicit across browsers.
- Regression coverage protects the initial empty prompt, separate no-results message, and clear-query behavior. Search indexing, matching, URLs, and published content are unchanged.


### M11 accepted-reference wordmark alignment — 2026-12-12

- The owner re-uploaded and reconfirmed the original visual reference. Its header uses the simple lowercase **“ibnulab.”** wordmark in Playfair Display, without a separate symbol or placeholder glyph.
- The shared header now defaults to the reference's text-only presentation and lowercase wordmark. The existing configurable symbol-and-text option remains available for a future approved mark, but the Unicode star is no longer shown by default.
- This follows the uploaded accepted reference rather than inventing final logo artwork. It does not alter navigation destinations, search, or site identity metadata.
- Added regression coverage for the default presentation and rendered wordmark text. Visual browser comparison remains part of the open M10 review.


### M11 homepage About and footer refinement — 2026-12-12

- Reworked the homepage About preview into a compact Warm Cream editorial band, using the reference handwritten-style heading and a concise link to the full About page. The existing introduction copy is retained; no portrait or personal imagery was fabricated.
- Added a small accessible RSS feed link to the footer, using the existing `/rss.xml` endpoint. No social/contact destinations were invented; configured footer links continue to render as before.
- Added production-output regression coverage for the About preview and RSS link. This is a presentation/discoverability change only; published content, routes, and feed contents are unchanged.


### M11 mobile navigation focus containment — 2026-12-12

- Fixed the mobile menu's keyboard loop so focus cycles between the menu trigger and visible navigation links, rather than only wrapping between the first and last links.
- This prevents Tab/Shift+Tab from escaping through the trigger while the menu is open and preserves the existing Escape, outside-dismissal, and responsive-close behavior.
- Added source-level regression coverage. Real-device keyboard and screen-reader verification remains part of the open M10/M9 browser QA.


### M11 featured-writing composition — 2026-12-12

- Reconciled the homepage Featured writing component with the accepted specification: landscape cover image on the left, editorial metadata/title/excerpt on the right, with the image occupying roughly 50% of the horizontal feature.
- On narrow screens, the existing single-column layout now naturally places the cover above the editorial text.
- When a featured post has no cover, the text spans the available feature width rather than leaving an empty media column.
- Added production-output regression coverage for image-before-text order and the desktop column proportions.
- The hero continues to reuse the featured post's original cover as specified; no duplicate asset or new content was introduced.


### M11 homepage hero configuration — 2026-12-12

- Portfolio PR #96 moves the accepted homepage hero eyebrow, headline segments, supporting line, and writing action into typed `siteConfig.homepage.hero` settings. The default copy and split/left-aligned composition remain unchanged.
- Adds site-owner options for the documented `split`, `centered`, `full-visual`, and `asymmetric` compositions, left/center text alignment, and mobile image visibility. The default keeps the existing featured-post cover visible on mobile.
- Fixes the no-cover edge case: when the featured post has no cover, the hero becomes a balanced text-led single-column layout rather than retaining an empty second grid column.
- Adds regression coverage and includes the lightbox and homepage-hero tests in the standard `npm test` command so those checks run in CI.
- This does not create or alter logo artwork, add imagery, or change public post content.


### M11 taxonomy archive pagination — 2026-12-12

- Category and tag archive routes previously rendered every matching published post on one page, unlike the main Writing archive and the accepted archive specification.
- Added a shared pagination helper and static page-two-and-beyond routes for both category and tag archives. Page one and later pages use the same published-post filter, pinned-first/date-descending ordering, ten-item page size, editorial row component, and ordinary crawlable Previous/Next links.
- Pagination URLs retain the active taxonomy path, so category and tag context is not lost when moving between pages. No client-side filtering or JavaScript is required.
- Added unit coverage for empty collections, invalid page inputs, pinned ordering across page boundaries, and route/component wiring. Current content does not yet have a taxonomy with more than ten entries, so production build coverage validates the existing first-page routes while the helper tests exercise the second-page boundary with representative data.
- Combined category/tag filtering is implemented on the main Writing archive: one category and multiple tags can be selected together (all selected tags must match), state is shareable through query parameters, browser back/forward restores it, and results paginate ten at a time. The static HTML contains the complete published archive; filtering is progressively enhanced, so without JavaScript the full archive remains readable. Category/tag taxonomy pages retain their crawlable path-based navigation.


### M11 combined archive filter empty state — 2026-12-12

- Added a clear no-results message when a category/tag combination matches no published writing. It appears only for an empty filtered result set and is hidden again when results return.
- The live result count continues to announce the number of matches.
- Added standard-CI regression coverage. No content, URLs, or discovery output changed.


### M11 archive pagination URL consistency — 2026-12-12

- The combined Writing archive already clamped an invalid or out-of-range `page` query value to the available result pages, but left the original value in the address bar. This could make the visible page disagree with the shareable URL after opening a stale link or navigating browser history.
- The filter now replaces the current history entry when the requested page is invalid or exceeds the filtered result count. Normal user-driven filter and pagination changes continue to create history entries with `pushState`.
- Added standard-CI source regression coverage. No post content, route structure, or discovery output changed.


### M11 archive tag filter accessibility and touch usability — 2026-12-12

- Replaced the main Writing archive's native multi-select tag control with a labelled checkbox group inside a semantic fieldset. Each tag is independently labelled and operable with keyboard, touch, and pointer input; checked states remain visible without relying on color alone.
- The control continues to support multiple simultaneous tags with the existing AND matching semantics, URL query serialization, browser-history restoration, and clear action.
- Added standard-CI source regression coverage. The full archive remains available without JavaScript; the interactive filters are still progressively revealed only when the enhancement initializes.


### M11 archive filter touch target refinement — 2026-12-12

- The taxonomy filter pills and the Browse tags disclosure used compact text-sized hit areas, making them unnecessarily difficult to activate accurately on touch screens.
- Increased the category links, disclosure summary, and individual tag links to a minimum 44px height while retaining the existing restrained pill styling and layout.
- Added a regression test to the standard CI test command. Filtering destinations, active states, taxonomy behavior, and page content are unchanged.


### M11 pagination touch target refinement — 2026-12-12

- The archive pagination links were compact text-only targets. Increased the Previous/Next controls to a 44px minimum height with padded, pill-shaped hit areas that retain the quiet editorial treatment.
- Added regression coverage to the standard CI test command. Pagination destinations, labels, page ordering, and crawlable links are unchanged.


### M11 article table-of-contents touch target refinement — 2026-12-12

- The in-article table-of-contents disclosure and section links had compact text-sized hit areas, making them difficult to activate accurately on touch screens.
- Increased the disclosure summary and each section link to a 44px minimum target, with comfortable horizontal padding while retaining the existing restrained in-flow layout and nested-heading indentation.
- Added regression coverage to the standard CI test command. Heading destinations, disclosure behavior, and article content are unchanged.


### M11 site navigation and footer touch target refinement — 2026-12-12

- A source review found several remaining compact navigation controls: header icon buttons were 42px square, the RSS footer control was 28px square, and footer/mobile navigation links relied on text-sized hit areas.
- Standardized header icon buttons, desktop and mobile navigation links, footer links, and the RSS control to 44px minimum touch targets while preserving their existing typography, spacing, destinations, and quiet visual treatment.
- Added regression coverage to the standard CI test command. This does not change navigation behavior or destinations.


### M11 search clear touch target refinement — 2026-12-13

- Source review found the global search dialog's explicit Clear search control had a 38px minimum height, below the 44px touch-target baseline now applied to navigation, archive filters, pagination, and article contents.
- Increased the control to a 44px minimum height while preserving its inline editorial presentation, color, typography, and clear/focus behavior.
- Added regression coverage to the existing shared-header test suite. Search behavior, indexing, and content are unchanged.


### M11 mobile article lightbox touch target refinement — 2026-12-13

- A source review found the lightbox's previous/next controls were reduced to 36×42px on viewports up to 600px, below the 44px touch-target baseline.
- Increased both mobile arrow controls to 44×44px and reserved matching grid columns so their hit areas are not clipped by the image stage.
- Added regression coverage to the existing lightbox test suite. Image selection, keyboard navigation, captions, and desktop presentation are unchanged.


### M11 page call-to-action touch target refinement — 2026-12-13

- Extended the 44px touch-target baseline to the homepage hero and About actions, homepage section navigation links, Contact email/social actions, and 404 recovery links.
- Kept the existing text treatments, colors, borders, and editorial layouts; the larger hit areas are achieved through minimum heights and inline-flex alignment.
- Added source regression tests and wired previously added Article TOC, site navigation, and forced-colors focus tests into the standard `npm test` command. This closes a test-runner coverage gap so those existing accessibility regressions are exercised in CI.
- No destinations, page copy, content metadata, or public routes changed.


### M11 mobile navigation focus-order correction — 2026-12-13

- A deeper keyboard-order review found that the mobile menu's focus loop skipped the still-visible Search button. Because Search sits between the menu trigger and the mobile navigation in DOM order, pressing Tab from the menu trigger could move focus outside the intended loop.
- Added the Search trigger to the loop in its actual DOM order and filter out unavailable/hidden controls. Tab and Shift+Tab now wrap across the menu trigger, Search, and mobile navigation links without skipping an interactive control.
- Updated the shared-header regression test to assert the complete visible focus sequence. Automated source coverage does not replace hands-on keyboard and assistive-technology QA, which remains open.


### M11 responsive viewport and safe-area refinement — 2026-12-13

- Hardened the global search dialog against short mobile viewports: it now has a viewport-relative maximum height, internal vertical scrolling, and contained scroll chaining, with a dynamic-viewport enhancement where supported.
- Added a viewport-height fallback and bottom safe-area padding to mobile navigation, preventing long navigation lists from extending beneath device home indicators on compact screens. The mobile footer also accounts for the bottom safe area.
- Added focused regression tests and included them in the standard CI suite. This is source-level responsive coverage; device/browser testing remains outstanding.


### M11 final implementation consolidation — 2026-12-13

- The third planned M11 batch reconciles the audit's branding notes with the owner's confirmed text-only `ibnulab.` wordmark direction. No symbol, favicon, or touch-icon artwork is fabricated; those assets remain deferred until an approved mark is supplied.
- Added the responsive viewport/safe-area regression suite to the standard `npm test` command. This closes the final test-runner coverage gap identified during the M11 review.
- M11 source-level implementation batches are complete. The open checklist below remains authoritative for hands-on browser/device/assistive-technology QA and the accepted-reference visual comparison; these have not been represented as completed by automated tests.


## Milestone delivery reconciliation — 2026-12-13

The active roadmap now records the delivered implementation through M15 and separates implementation completion from hands-on acceptance:

- **M11:** Source-level implementation batches PRs #79–#97 are complete. Visual, responsive, keyboard, and screen-reader acceptance remains open.
- **M12:** Shared Media Library upload/reuse and safe deletion were delivered in PR #100, with subsequent Studio/Portfolio workflow and editorial refinements. Content work remains: adapted About biography, refined Contact copy and approved public links, Gold Price Tracker dashboard embed in its article, and priority case-study refinement.
- **M13:** SEO/discovery changes in PRs #121–#122 are implemented. Performance measurement and any evidence-justified optimization remain open. The site-wide social preview fallback remains unselected pending owner asset choice.
- **M14:** Responsive homepage and archive/reading-rhythm refinements in PRs #123–#124 are implemented; hands-on visual acceptance remains open.
- **M15:** Per-post TOC controls in PR #125 and accurate Schema.org modification dates in PR #126 are implemented. Browser acceptance of TOC states and structured metadata remains open.

These merged changes do not resolve the outstanding M9 live-production/Studio browser checks or M10 accepted-reference and hands-on QA. Do not mark those milestones complete based on CI alone.


## M16 visual identity and media — scope decision (2026-12-13)

The owner approved adding a dedicated Visual Identity & Media milestone after the essential M12 content work, with a preliminary asset inventory allowed in parallel. This does not authorize immediate asset generation or publication.

### Existing decisions to preserve
- The accepted header identity is the lowercase text-only `ibnulab.` wordmark in Playfair Display. Do not replace it with a generic symbol or invent finalized logo artwork. A favicon/touch icon can be proposed as a complementary derivative, subject to owner approval.
- The accepted warm editorial visual system remains authoritative: Paper Beige, Warm Cream, Ink Dark, Sage Green, Earth Brown; Playfair Display, Lora, and selective Dancing Script; restrained, non-card-heavy composition.
- The homepage remains a compact split hero using the featured post's cover image when available. A dedicated hero image is a candidate to evaluate, not an automatic replacement for that behavior.
- A site-wide social-preview fallback remains unselected pending owner approval. Per-article cover images and existing social metadata behavior remain in place.

### Initial repository media inventory
A preliminary tree inspection found existing post-specific covers and supporting project/article images under `public/images`, including images for customer growth, Masterclass, MelonEats, passenger satisfaction analysis, Welcome to My World, and the Gold Price Tracker. There is also an existing `learning/desk-notes.svg` illustration. The public root currently exposes `_redirects`; no obvious dedicated site-wide logo, favicon, touch-icon, or homepage social-fallback asset was identified in this inventory. This is a filename/tree-level inventory only, not a visual quality or usage audit. Studio Media Library may contain additional reusable assets and should be checked before creating replacements.



### Studio Media Library audit (2026-12-13)

A file-by-file source inventory with byte sizes, likely roles, reuse shortlist, and explicit inspection limitations is recorded in [`M16-ASSET-INVENTORY.md`](./M16-ASSET-INVENTORY.md). The current featured Passenger Satisfaction cover and the Welcome to My World cover are only candidates for visual review; neither has been selected as the homepage hero.

The Studio implementation was checked against Studio PR #100 (shared Media Library and safe content deletion). The picker supports browsing post-associated images across posts as well as images uploaded directly to the shared library; selected images are inserted using their actual stored paths. The shared library uses `public/images/library/`, and the Studio Media section can also set the homepage hero from an existing image. These capabilities mean suitable existing post media can be reused rather than copied.

A repository-tree inventory of the Portfolio `main` and `studio-pending` branches found existing post-associated assets under `public/images/<post-slug>/` (including covers and supporting analysis charts for Customer Growth, MelonEats, Passenger Satisfaction, Masterclass, Gold Price Tracker, and other posts), but no files currently under `public/images/library/` in either snapshot. This is a source-tree observation, not a live Studio UI inspection; Studio's authenticated Media API is behind Cloudflare Access.

The Studio repository's `docs/MEDIA-LIBRARY.md` still describes the older post-scoped-only workflow and does not yet document PR #100's shared-library and cross-post picker behavior. Treat the implementation and merged PR #100 as authoritative; reconcile that companion guide before using it as an operational reference. No image was uploaded, moved, deleted, or selected as the homepage hero during this audit.

### Planned deliverables
1. Inspect existing repository assets and Studio Media Library, identify reuse opportunities and gaps.
2. Evaluate a dedicated homepage hero image against the approved featured-cover composition and responsive behavior.
3. Retain the approved text-only wordmark; propose favicon/touch-icon treatment only for owner review.
4. Prepare a site-wide social-preview fallback concept for approval; do not publish an unapproved default.
5. Normalize article and case-study imagery where useful, prioritizing authentic project screenshots and explanatory visuals.
6. Consider About-page portrait/illustration only from owner-supplied or explicitly approved source material.
7. Verify crops, image optimization, alt text, contrast, and reusable Media Library organization.

No new imagery, logo, favicon, or social-preview asset is approved by this scope decision. Asset creation and publication remain subject to review and the existing content/production approval boundaries.


## M12 content delivery update (2026-12-13)

The first focused content deliveries are merged:

- **About:** PR #130 adapts the legacy biography into a first-person, conversational page, retaining documented roles, dates, workflows, and outcomes rather than inventing a new career narrative.
- **Contact:** PR #130 improves the invitation copy. No email address or profile link was added; the site configuration still has no public contact destination, and no new details were approved in this work.
- **Gold Price Tracker:** PR #130 corrects the article title/copy, adds the existing Looker Studio dashboard inside the article, and provides an accessible iframe title, responsive presentation, and direct-open fallback. No separate dashboard route was created.
- **Case studies:** PR #132 clarifies that Customer Growth through Profiling analyzes the public TheLook Ecommerce BigQuery dataset and explicitly distinguishes modeled GMV projections from measured campaign outcomes. It also improves the Passenger Satisfaction case-study description and cover alternative text without changing its findings.
- **Metadata:** Edited posts carry genuine `updatedAt` values so article modification metadata reflects the content changes.

Both content PRs passed GitHub Actions and had Cloudflare previews confirmed deployed. Post-merge main-branch CI passed after each merge. This confirms implementation/build output, not visual acceptance on the live site.

**M12 remains in progress** pending any owner-approved public contact/profile destinations and hands-on published-site review of the updated pages and dashboard embed.


## Consolidated owner acceptance record (2026-12-15)

The owner confirmed that every item in the consolidated acceptance checklist supplied during the project conversation passed. This records hands-on owner verification for:

- **M9:** published content/discovery, legacy route behavior, MDX article, and Studio Featured/Pinned, Media Library, reuse, deletion, and publishing workflows.
- **M10/M11:** accepted visual direction, homepage composition, archive/article presentation, navigation, search, and interaction review.
- **M12:** delivered About, Contact, Gold Price Tracker dashboard, and case-study content review. Public email/profile links remain unapproved and optional.
- **M14:** responsive presentation across mobile, tablet, and desktop.
- **M15:** table-of-contents behavior and article date presentation, alongside production-output regression coverage.
- **M16:** approved hero artwork, seamless background treatment, palette, responsive/media presentation, favicon, and representative sharing review. A site-wide social-preview fallback remains intentionally unselected pending an explicit asset decision.

This is an owner-reported acceptance record, not an independent third-party accessibility certification or a claim that Cloudflare production settings were changed. The production smoke runner's historical Cloudflare Bot Fight Mode challenge remains an automated-runner limitation; browser acceptance is recorded separately. No publishing state, production configuration, or deployment was changed as part of this record.
