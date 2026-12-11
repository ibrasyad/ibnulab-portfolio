# M10 — Post-launch review and improvement audit

**Review date:** 2026-12-11  
**Status:** In progress  
**Scope:** Evidence gathering, specification reconciliation, and backlog preparation. This document does not authorize implementation of M11–M13 work.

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

The current header renders a Unicode `✳` character as the wordmark symbol. The shared base layout does not declare a favicon or touch icon. Treat the glyph as a temporary stand-in, not finalized logo artwork; complete the mark and browser icon set in M11.

The current About page content is a short generic introduction and does not yet contain the adapted legacy About biography/experience. This remains a content refinement task for M12.

## Findings and disposition

| Area | Finding | Classification / next step |
|---|---|---|
| Branding | The header currently uses a Unicode `✳` glyph as its symbol; the shared base layout does not declare a favicon/touch icon. No finalized logo artwork is present. The wordmark direction is recorded; the organic hand-drawn symbol is a preference, not finalized artwork. | M11: finalize symbol, horizontal wordmark, favicon, and required formats against the accepted visual reference. |
| Contact page | The live page currently says public contact details have not been added. The accepted static-page specification calls for a configured direct email action when a public address is provided, plus optional configured profile links. | M12: add only explicitly approved public contact/profile links; do not introduce a backend form or expose private details. |
| About page | The migrated site is missing the previous About content. The source biography exists in the legacy Shirone repository, but its old formatting should not be copied wholesale. | M12: rewrite/adapt into the accepted first-person, conversational About structure in `STATIC-PAGES-SPEC.md`; preserve factual experience and measurable outcomes. |
| Gold Price Tracker dashboard | The legacy `/dashboard/` route used this Looker Studio report: `https://datastudio.google.com/embed/reporting/a92f4650-168c-431c-ac80-37e4836eb526/page/p_ncx16zw10d`, associated with [Gold Price Tracker](https://ibnulab.com/writing/2025-11-20-gold-price-tracker/). | M12: place the responsive embed in the article rather than recreate a standalone dashboard route. Include an accessible title, direct-open link, and graceful fallback. |
| Studio frontmatter | Studio now exposes `featured` and `pinned` as separate editable Boolean fields. PR #80 is merged; unit/API coverage verifies independent values and defaults. Browser save/reload verification remains outstanding. | M9: complete the browser round-trip check for both fields, including preservation of unrelated legacy frontmatter. |
| Studio scope drift | Studio's current product instructions target Portfolio only. Retired Series/Moments API cleanup (Studio PRs #82 and #83) and adapter/content-contract alignment (Portfolio PR #20) are merged, with CI passing before merge. | M9: browser-check Posts, Media, Publishing, and the Portfolio metadata workflow. Preserve only authoring features Portfolio actually supports. |
| Social preview | The Discord share test for [Welcome to My World](https://ibnulab.com/writing/2025-10-06-welcome-to-my-world/) displayed the correct preview. | Verified by user report. Retain representative social-preview checks in regression QA. |
| Archive/content consistency | The live archive shows 11 published pieces across two pages. Both `Project` and `Projects` appear as separate category filters, and `testing-new-post` is currently published and visible. These may be intentional, but should be confirmed before the content audit is closed. | M9: confirm the intended category label and whether the Studio verification post should remain public; do not silently rewrite or remove content. |
| MDX publishing | The repository contains a non-draft `a-small-note.mdx`, but the live archive currently shows 11 entries while the source has 12 non-draft posts. `astro.config.mjs` did not register the official MDX integration, despite the collection glob including `.mdx`. | M9: the MDX integration and production-output assertions for its route, search index, RSS, and sitemap are merged in Portfolio PR #21. Verify the deployed site after the next production deployment. |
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
- **M10 — Post-launch review:** complete evidence-based live-site/spec comparison and produce a prioritized backlog. Do not implement M11–M13 improvements early.
- **M11 — High-impact UX/design:** bring the live site into alignment with the accepted visual reference and specifications; finalize logo/favicon and address verified responsive/accessibility issues.
- **M12 — Content refinement:** adapt and publish the About content, integrate the Looker Studio dashboard into the Gold Price Tracker article, and refine priority case studies/content.
- **M13 — Performance/SEO/discoverability:** measure first, then improve image delivery, metadata, structured data, indexing, feeds, sitemap, and production performance where evidence supports it.

## Open audit checklist

- [ ] Retrieve/inspect the accepted design image and complete a side-by-side comparison with the live site.
- [ ] Audit homepage, writing archive, post detail, About, Contact, navigation, footer, and 404 against their accepted specs.
- [ ] Record each requirement as implemented and verified, outstanding, or deliberately deferred.
- [ ] Browser-verify Featured/Pinned independent load, edit, save, and reload in Studio; confirm unrelated legacy frontmatter is preserved.
- [x] Merge Studio PRs #82 and #83; browser-verify Posts, Media, and Publishing still work against Portfolio.
- [x] Add CI coverage for Featured/Pinned mapping and independent defaults; verify migrated-post routes, assets, canonical URLs, legacy redirects, and all rendered local image references in production output.
- [ ] Verify migrated posts, assets, redirects, canonical URLs, sitemap, RSS, and search index.
- [ ] After PR #21 deploys, verify `A small note about curiosity` appears in the Writing archive, its own route, search index, RSS, and sitemap.
- [ ] Confirm whether `Project` and `Projects` should remain separate archive categories.
- [ ] Confirm whether the published `testing-new-post` verification entry should remain public or be removed.
- [ ] Produce a prioritized M11–M13 backlog with evidence, impact, and milestone assignment.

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
- A second source audit covered all 13 post files: no unsupported MDX imports/declarations or unsupported legacy directives were found in the content body. The only local Markdown links found were image references, which are covered by the production asset-resolution check.
- Portfolio PR #22 is merged; a new production-output regression test scans generated HTML for local `/images/` and `/uploads/` image references and confirms each referenced file exists in `dist/`. The test also handles URL-encoded filenames. CI passed.
- A source-level audit of all 13 post files found eight local Markdown image references; all eight map to existing files in `public/images/`. This includes the MDX-enabled content and the currently published Studio verification post. This is repository evidence, not a live CDN/browser load check.
- Portfolio production-output tests enumerate the eight migrated post routes, their canonical URLs, twelve migrated media files, and eight legacy 301 redirects.
- Live spot checks: the homepage exposes the approved headline/supporting line and expected Featured / Recent / About section order; the Writing archive renders 11 published entries across two pages. `Welcome to my world!`, `MelonEats - Recipe Finder`, `Gold Price Tracker`, `Comment System`, `Guest Speaker`, `Customer Growth`, and `Passenger Satisfaction Analysis` load with their expected article structure and navigation. The Passenger Satisfaction article exposes all three analysis images in its grid. The legacy `/posts/2025-10-06-welcome-to-my-world/` URL redirects to the canonical `/writing/` route. These crawler checks do not replace hands-on browser checks for image loading, lightbox interaction, or responsive layout.
- About content and the Gold Price Tracker Looker Studio embed remain M12 work, not M9/M10 implementation scope.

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
