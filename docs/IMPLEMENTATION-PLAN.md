# Implementation Plan

**Status:** The original M0–M6 implementation plan is historical. Current delivery and acceptance evidence are tracked in the active roadmap (`docs/ROADMAP.md`), which now records the M20–M24 closeout sequence after M19. The final five milestones are tracked as five substantial PRs; implementation, automated validation, hands-on acceptance, and production deployment remain distinct. M9 and M10 owner acceptance was recorded on 2026-12-15; later implementation and remaining verification are tracked separately.
**Source of truth:** This repository (`ibrasyad/ibnulab-portfolio`), with project documentation in `docs/` and the Astro implementation at the repository root.

## 1. Objective

Translate the accepted product, content, and experience specifications into an independently owned Astro website. The implementation must remain usable without Ibnulab Studio and must not inherit Shirone's presentation system or internal architecture.

This plan is deliberately milestone-oriented. Routine technical details are resolved during implementation; review is reserved for meaningful changes to product scope, architecture, content contracts, accessibility, or major user experience.

## 2. Repository strategy

Use one repository for the website's planning documentation and implementation:

| Location / project | Responsibility |
|---|---|
| Repository root | Astro application, package/configuration files, public assets, and root README. |
| `docs/` | Product decisions, architecture, design principles, implementation plan, and roadmap. |
| `docs/specs/` | Accepted page and feature specifications. |
| `docs/guides/` | Setup, authoring, maintenance, and contributor guidance. |
| `ibnulab-shirone` | Existing live/template implementation during transition; reference for migration and compatibility only. |
| `ibnulab-studio` | Independent authoring/publishing application; optional integration target through an explicit adapter. |

Keep Shirone and Studio as separate projects with their existing boundaries. Do not replace, repurpose, or couple the new site to either project.

## 3. Repository audit findings

The initial repository inspection confirms:

- Shirone is a mature, highly customized Astro 7.3.8 project with Svelte 5, Tailwind 4, a large integration/configuration layer, content synchronization scripts, Pagefind, and extensive Markdown extensions.
- Shirone has both repository/theme and packaged integration concerns. Its own instructions require changes to preserve that dual-mode contract.
- Shirone's existing content schema contains useful portable metadata, but also many product-specific fields (for example encryption, custom permalinks, licensing, internal navigation overrides, and legacy display controls).
- Ibnulab Studio is a separate Svelte 5 + Vite application. Its current deployment and publishing workflow is connected to the Shirone repository.
- Studio's Markdown preview is intentionally an authoring approximation, not an exact execution of Shirone's full renderer. It safely renders a subset and represents unsupported custom syntax as non-executing placeholders.
- The planning repository is documentation-only and is suitable as the project decision/specification source of truth.

These findings support a clean implementation rather than forking Shirone or coupling the new site to Studio.

## 4. Recommended technical baseline

### Framework and rendering

- Astro with TypeScript.
- Static site generation by default.
- Astro content collections for local Markdown/MDX content and schema validation.
- Astro components and semantic HTML for page structure.
- Plain CSS with scoped Astro component styles and centralized semantic design tokens.
- No React, Svelte, Tailwind, database, or server runtime by default.
- Add client-side JavaScript only for interactions that need it (global search, mobile navigation, and any other accepted interactive behavior).

Use a currently supported stable Astro release and compatible Node/package-manager versions when the implementation repository is scaffolded. Pin the package manager and commit its lockfile.

### Content architecture

- One primary `posts` collection, with filename-derived route slugs.
- Separate static page content for About and Contact.
- Strict schema validation with defaults for optional fields and cross-field validation for dates/references.
- Preserve unknown frontmatter in source and adapter round trips where feasible; warn clearly when unknown fields are encountered.
- Published/draft filtering must be centralized and applied consistently to all production discovery surfaces.
- Public media uses stable paths and intentional fallbacks; avoid broken media or layout gaps.
- Markdown is the default authoring format; MDX remains an opt-in extension.

### Configuration and styling

- Keep site identity, canonical production URL, language, navigation, contact/social links, homepage content, layout modes, and meaningful presentation settings in a small typed configuration layer.
- Centralize palette, typography, spacing, radii, content widths, and motion as semantic CSS tokens.
- Ship the accepted warm light visual direction only. Do not add theme-switching UI in v1.
- Avoid building an unrestricted page builder or exposing routine layout controls to visitors.

### Feature implementation

Implement against the accepted specifications:
- Homepage: `HOMEPAGE-COMPONENT-SPEC.md`
- Writing archive: `WRITING-ARCHIVE-SPEC.md`
- Post detail: `POST-DETAIL-SPEC.md`
- About, Contact, and footer: `STATIC-PAGES-SPEC.md`
- Site-wide behavior: `SITE-WIDE-ESSENTIALS-SPEC.md`
- Portable content and Studio boundary: `CONTENT-MODEL-AND-STUDIO-INTEGRATION.md`

## 5. Studio compatibility strategy

Studio remains optional and must not be imported as a dependency by the website.

Build the website's local content workflow first. Then define a versioned adapter contract that maps Studio-managed content to the website's portable post contract. The adapter should own:
- Field mapping and defaults.
- Filename/slug and repository path conventions.
- Cover/media path handling.
- Draft and publication/update date semantics.
- Unknown metadata preservation.
- Supported Markdown/MDX feature declarations and preview limitations.
- Pull-request publishing behavior and validation feedback.

Do not promise pixel-identical preview for custom syntax the website does not support. Studio should identify unsupported constructs clearly, preserve their source, and avoid silently transforming or dropping them.

Compatibility acceptance requires representative posts to survive edit, preview, publish, and website build; images resolve; supported syntax behaves consistently; drafts and dates map correctly; unknown fields survive round trips where feasible; and unsupported mappings fail visibly. The site must continue to build and publish when Studio is unavailable.

## 6. Original implementation milestones (historical)

The M0–M6 sequence below records the original build plan. It is retained for architectural context and is not the active delivery roadmap; use `docs/ROADMAP.md` for current milestones and status through M19.

### M0 — Repository and development foundation
- Restructure the existing documentation into `docs/`, `docs/specs/`, and `docs/guides/`; update internal links.
- Replace the stale root README and add a documentation index at `docs/README.md`.
- Scaffold the Astro + TypeScript application at this repository's root, with a pinned package manager and lockfile.
- Establish scripts for development, checks, tests, and production build.
- Add CI for clean install, type/content checks, tests, and build.
- Confirm clean local setup and the first production build.

**Exit criteria:** A clean checkout installs, runs locally, passes baseline checks, and builds a deployable static site.

### M1 — Design system and shared shell
- Implement semantic design tokens and global typography.
- Load and validate the selected editorial fonts.
- Build global layout/container primitives.
- Implement shared header, desktop navigation, mobile overlay, search entry point, and footer.
- Implement responsive behavior, focus states, and reduced-motion support.

**Exit criteria:** Shared shell works across desktop/mobile, keyboard navigation is usable, and visual tokens are consumed consistently.

### M2 — Content contract and publishing utilities
- Implement post and static-page collections.
- Add strict schema and cross-field validation.
- Implement filename-derived URLs, date sorting, draft filtering, category/tag normalization, and content/media helpers.
- Add representative fixture posts covering optional fields, Markdown, MDX, covers, drafts, tags, and malformed data.
- Add automated tests for content rules.

**Exit criteria:** Valid content builds; invalid content fails with actionable errors; production output excludes drafts.

### M3 — Core page experiences
- Build homepage and its configured sections.
- Build Writing archive, category/tag routes, filters, and pagination.
- Build post detail layout, TOC, reading time, related posts, and chronological previous/next.
- Build About, Contact, and shared footer content.
- Review the pages together as one coherent responsive experience.

**Exit criteria:** Every accepted primary route renders with representative content and consistent navigation/design.

### M4 — Site-wide essentials
- Implement global static-index search and accessible dialog behavior.
- Add page metadata, canonical URLs, social previews, and structured data.
- Generate RSS, sitemap, and robots.txt.
- Implement the custom 404 route/status and optional-content fallbacks.
- Run accessibility and performance checks.

**Exit criteria:** The acceptance checklist in `SITE-WIDE-ESSENTIALS-SPEC.md` passes against production output.

### M5 — Studio adapter and publishing workflow
- Finalize the adapter contract and compatibility test fixtures.
- Implement the narrowest reliable mapping for the portable content subset.
- Validate media, drafts, dates, unknown metadata, and Markdown feature support.
- Test the Studio edit-to-publish-to-build path.
- Keep the website's direct file workflow fully functional.

**Exit criteria:** Studio can optionally publish representative content without becoming a build/runtime dependency.

### M6 — Release readiness and migration
- Complete responsive, browser, keyboard, screen-reader, and production-build QA.
- Verify SEO output, feeds, sitemap, 404 status, and draft exclusion.
- Document installation, configuration, authoring, deployment, upgrades, and backup.
- Select and configure hosting/deployment after portability requirements are checked.
- Run the new site in parallel with Shirone before switching the publishing target.
- Switch Studio's publishing target only after explicit migration readiness review.
- Keep a rollback path to the existing site.

**Exit criteria:** The new site can be maintained and deployed independently, with a tested migration and rollback procedure.

## 7. Testing and quality gates

Every milestone should include the smallest relevant automated tests plus a production build. The overall release gate includes:
- Clean install and reproducible lockfile.
- Type and schema checks.
- Unit tests for content utilities and adapter mappings.
- Route smoke tests for all public pages and taxonomy/pagination variants.
- Keyboard and screen-reader review of navigation/search.
- Responsive review at mobile, tablet, and desktop widths.
- No production draft leakage in HTML, search index, feed, or sitemap.
- Valid canonical/social/structured metadata.
- Valid RSS and sitemap output.
- Correct production 404 status.
- No broken images or unexpected layout shifts.
- No unapproved analytics, trackers, or unnecessary third-party requests.

## 8. Scope boundaries for v1

Do not add these unless a later milestone explicitly approves them:
- Hosted CMS, database, user accounts, or visual page builder.
- Visitor-facing theme switcher or dark mode.
- Analytics, advertising, tracking, or remote search.
- Comments, reactions, newsletter infrastructure, or social publishing automation.
- Full compatibility with every Shirone-only Markdown extension.
- Series or Moments as required v1 features.
- Multi-language routing before a concrete publishing strategy exists.

## 9. Decisions still requiring milestone review

1. **Repository strategy — decided:** planning documentation and Astro implementation live in this same repository. Shirone and Studio remain separate.
2. **Hosting/deployment:** defer provider selection until the first production build and portability needs are verified. Recommend a static deployment path with preview builds and custom-domain support; no provider lock-in in application code.
3. **Studio cutover:** keep the current publishing target unchanged until the new site passes M5 and M6 acceptance.

All other routine choices should be made by the implementation owner within the accepted technical baseline.
