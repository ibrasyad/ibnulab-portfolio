# Proposed Architecture

**Status:** Initial proposal, not a locked implementation specification.

## 1. Architectural idea

Use a hybrid of an opinionated starter and modular building blocks.

The template should feel cohesive when first installed. Its internals should remain separable enough that the owner can replace a header, change a page layout, remove a feature, or introduce a new content type without rewriting the whole site.

The initial product is a content-focused personal website. Its content model is post-first: portfolio work and editorial writing share one primary post type, while pages can present posts in different ways.

## 2. High-level layers

### A. Site shell

Owns the global structure:
- document shell and metadata defaults
- global navigation and footer
- typography and design tokens
- responsive behavior
- the light theme in v1, with semantic design tokens structured to support a future dark theme

### B. Page compositions

Owns page-level arrangements:
- home page
- post listing/index pages
- post detail/article pages
- static informational pages
- optional landing-page compositions

Pages should compose sections and components rather than contain every implementation detail inline. A homepage may give selected posts a prominent presentation, while a writing/archive page can show posts chronologically.

The agreed homepage section order is:
1. compact introduction/hero;
2. featured post(s);
3. recent writing;
4. short About introduction linking to the dedicated About page;
5. footer.

The default featured presentation is one large editorial post feature. An alternate multi-card featured presentation should be selectable through central source configuration, not a visitor-facing control. Recent writing uses image-based cards with cover image, title, excerpt, and publication date. The homepage About introduction stays brief; the full personal story belongs on its own static page.

The hero should remain compact enough that the introduction and the beginning of recent writing are visible within a typical desktop viewport, subject to final responsive validation.

Post detail pages use a centered editorial header by default. Left-aligned editorial header treatment is also supported through a validated site-owner source configuration setting; it is not a visitor-facing toggle. Both modes share the same post data and detail-page component.

### C. Sections and components

- **Sections** are larger page-level blocks with a clear purpose (hero, featured posts, recent posts, call to action).
- **Components** are smaller reusable interface elements (buttons, post cards, tags, navigation items).
- Avoid making every fragment a configurable component. Extract when reuse, clarity, or independent behavior justifies it.

Do not assume portfolio work requires a separate project grid or project component. A distinct visual treatment can be applied to selected posts when the design calls for it.

### D. Content and data

Keep content separate from presentation where practical:
- one primary post collection for articles, notes, case studies, project write-ups, and other published content
- static pages for content such as About and Contact
- Markdown/MDX for long-form writing when appropriate
- schemas or validation for structured content
- predictable asset locations and naming conventions
- optional post metadata for featured or pinned presentation

The portable post contract should cover the practical common denominator:
- identity and routing: title, slug/path
- summary and body: excerpt/description, Markdown/MDX body
- publication state: draft, published date, optional precise publication timestamp, optional update date/timestamp
- organization: category, tags, optional language
- presentation: optional cover image and alt text, featured/pinned metadata
- optional discussion preference if a real comments implementation is adopted

Keep the schema CMS-independent. Unknown metadata should be preserved during content import/editing where practical, rather than silently discarded.

Series can be introduced as an optional collection of ordered post groupings, with title/status and optional default category; posts can reference a series and order. It does not create a project entity or replace posts.

Moments are a distinct optional short-form collection, not a subtype of long-form posts. A Moment may contain short text, publication/draft/pinned state, tags, optional location/mood, and multiple images with alt text. Do not include Moments in the initial core unless v1 scope explicitly adopts them.

Defer specialized fields such as encrypted/password-protected posts, per-post license overrides, custom permalink aliases, manual previous/next URL overrides, and home-content hiding until a concrete requirement justifies their security, UX, and maintenance cost.

The post detail route and publishing workflow should be shared. Avoid introducing a separate project content type unless a concrete future requirement justifies it.

### E. Configuration

Provide one obvious place for common site-wide settings:
- site name and URL
- wordmark presentation (`symbol-and-text` by default; `text-only` alternative) and configurable symbol asset path (final symbol artwork deferred to a future branding pass; current preference is organic/hand-drawn)
- wordmark typography (`playfair` by default; `lora` and `custom` alternatives), with a separate custom font-family value and fallback stack
- wordmark size (24px by default; independently configurable through a typed site-owner setting)
- wordmark weight (Regular/400 by default; independently configurable through a typed site-owner setting)
- wordmark symbol-to-text gap (10px by default; independently configurable through a typed site-owner setting)
- wordmark symbol size (28px by default, alongside 24px text; independently configurable through a typed site-owner setting)
- wordmark symbol/text alignment (optically centered by default; independently configurable through a typed site-owner setting)
- wordmark color (Ink Dark `#2F2F2F` by default, with symbol matching text; configurable through site-owner design settings)
- wordmark hover treatment (subtle opacity transition by default; configurable where appropriate, respecting reduced motion)
- wordmark link behavior (the complete symbol-and-text mark links to the homepage)
- primary navigation typography (sans-serif, 14px, Medium/500 by default; independently configurable)
- primary navigation link spacing (28px by default; independently configurable)
- primary navigation active state (subtle color change by default; configurable)
- primary navigation hover treatment (color transition only by default; configurable where appropriate, respecting reduced motion)
- navigation items (flat list; configurable labels, destinations, visibility, and order, with Home, Writing, About, and Contact as defaults)
- mobile navigation presentation (`fullscreen` by default; `drawer` and `dropdown` alternatives)
- header scroll behavior (`smart` by default; `always` and `static` alternatives)
- header background behavior (`scroll` by default; `solid` and `translucent` alternatives)
- header dimensions (76px desktop and 64px mobile by default; independently adjustable)
- social links
- theme/accent choices, with light mode as the only shipped v1 theme and dark mode deferred
- feature switches
- content collection options
- featured-content presentation mode (single large feature by default, with a multi-card alternative)
- post header alignment (center by default, with left as an alternative)
- post reading-time display (enabled by default, with a site-wide option to disable it)

Navigation items, featured-content mode, and post-header alignment are configured by the site owner in source code. The default primary navigation is Home, Writing, About, and Contact; items can be added, removed, renamed, or reordered without editing the navigation component. The header wordmark defaults to a restrained symbol beside the site name; expose a typed site-owner setting for `symbol-and-text` (default) or `text-only`, plus a configurable symbol asset path. If the asset is unavailable, retain a clean text-only fallback. These are source configuration choices, not visitor-facing controls. Use Playfair Display for the wordmark by default, with typed `playfair`, `lora`, and `custom` font options. The custom option accepts its own font-family value and fallback stack; wordmark typography is independent from heading and body typography. This remains a site-owner setting. Set the wordmark size to 24px by default and expose it as a separate typed site-owner configuration value, independent of font choice and symbol/text presentation. Set the wordmark weight to Regular (400) by default and expose it as another typed site-owner configuration value, independent of font choice and size. Set the gap between the wordmark symbol and text to 10px by default, with its own typed site-owner configuration value independent of symbol asset and typography. Set the wordmark symbol size to 28px by default alongside 24px text, with a separate typed site-owner configuration value independent of text size and symbol-to-text gap. Keep the v1 primary navigation flat; dropdowns are not part of the default scope. Place the global search icon at the far right of the header, after the navigation links, as a distinct action that opens the accessible search overlay. Configure header scroll behavior centrally with `smart` as the default (hide on downward scroll, reveal on upward scroll), plus `always` (remain visible) and `static` (scroll away) alternatives. This is a site-owner source setting, not a visitor-facing toggle. Keep behavior consistent across desktop and mobile, prevent hiding while the header contains focus or is actively interacted with, and respect reduced-motion preferences. Configure header background behavior independently with `scroll` as the default (transparent at page top, solid after scrolling), plus `solid` (always solid) and `translucent` (always subtly translucent) alternatives. This is also a site-owner source setting, not a visitor-facing toggle; maintain sufficient contrast in every state and respect reduced-motion preferences. Expose desktop and mobile header heights as separate typed numeric configuration values, defaulting to 76px and 64px respectively, so the owner can tune dimensions without changing component implementation. On mobile, use a full-screen navigation overlay by default, with a typed site-owner setting to select `fullscreen`, `drawer`, or `dropdown`; this changes presentation only, not navigation data, and is not exposed to visitors. Do not expose them as visitor-facing toggles. Light mode is the only shipped theme in v1; do not add a theme switcher or dark-theme UI yet. Keep theme-dependent values behind semantic design tokens so a future dark theme can provide alternate token values without requiring component-by-component restyling. Keep configuration typed/validated and avoid turning the configuration file into a programming language. If a setting becomes complex, it may belong in a component or dedicated module.

### F. Delivery and infrastructure

Start with the simplest deployment path that meets the site's needs. Keep build and deployment configuration separate from content and visual components.

## 3. Suggested Astro source layout

The chosen framework is Astro. The following is a practical starting layout, not a mandate to create empty folders for every category:

```text
project/
├── docs/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   ├── content/
│   │   ├── posts/
│   │   └── pages/
│   ├── layouts/
│   ├── pages/
│   ├── sections/
│   ├── config/
│   ├── styles/
│   └── utils/
├── scripts/
├── tests/
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

Use Astro's content collections for structured local content, with collection schemas for frontmatter validation. Keep static assets in `public/` when they need stable public paths; use Astro-managed assets when build-time image processing or module-level imports are useful. Final conventions should be confirmed during the content-model and implementation setup.

## 4. Framework decision: Astro

Astro is the chosen framework for this website template.

Reasons:
- The primary product is a content-focused publishing website rather than a highly interactive application.
- Astro provides static-first rendering and keeps client-side JavaScript opt-in at the component level.
- Its content collections provide a structured foundation for Markdown/MDX posts and schema validation.
- It supports a modular component/page architecture without requiring the entire site to use a client-side UI framework.

Initial implementation direction:
- Astro as the site framework.
- TypeScript for application code and configuration/content validation.
- Static site generation as the default rendering mode unless a concrete requirement calls for server rendering.
- Markdown as the primary post format; add MDX where component-rich authoring has a demonstrated benefit.
- Astro components and standard CSS for the initial implementation; choose any additional styling system separately.
- Use client-side JavaScript only for interactions that need it. Do not add React or another UI framework by default.

The Astro choice does not decide hosting provider, adapter, exact versions, or final content schema. Those remain separate decisions.

## 5. Rendering and interactivity

Default to server/static-rendered output for content and layout. Add client-side JavaScript only for interactions that need it.

Examples:
- Static by default: post pages, navigation structure, cards, metadata.
- Interactive when justified: mobile menu, theme switcher, search, filters, tabs.

The mobile menu should share one navigation data source across its supported presentations. The default is a full-screen overlay; a site-owner configuration setting may select a slide-out drawer or compact dropdown instead. Each presentation must retain keyboard accessibility, focus management, Escape-to-close behavior, and a clear expanded/collapsed state.

Do not hydrate entire pages just to support one small interaction.

## 6. Styling strategy

Use **plain CSS with Astro's scoped component styles** as the initial styling approach.

- Keep component-specific styles close to their Astro components using scoped `<style>` blocks.
- Maintain a small shared global layer for reset/base rules, typography defaults, and reusable global utilities.
- Centralize design tokens in CSS custom properties rather than scattering raw values across components.
- Prefer semantic tokens such as `--color-surface`, `--color-text`, `--color-border`, and `--color-accent`; components should consume these semantic roles rather than depend directly on a particular theme palette.
- Organize shared styles into a small set of purposeful files, initially:
  - `src/styles/tokens.css` — color, typography, spacing, radius, border, shadow, and layout tokens;
  - `src/styles/global.css` — reset, base element styles, and global defaults;
  - `src/styles/typography.css` — shared reading and editorial typography rules;
  - `src/styles/utilities.css` — only genuinely reusable utility classes.
- Ship only the warm light theme in v1; do not build a theme switcher or dark-theme UI yet.
- Structure semantic tokens so future theme variants can override values under a theme attribute or class without requiring component-level color rewrites.
- Avoid adding Tailwind, CSS Modules, or a CSS-in-JS dependency by default. Revisit only if implementation experience reveals a concrete need.

This approach favors custom visual control, low dependency overhead, and a styling structure that remains understandable to the template owner.

## 7. Extension boundaries

A feature should be removable or replaceable without destabilizing unrelated parts.

Examples:
- Search should not be tightly coupled to the header's visual markup.
- A post card should not own content-fetching policy.
- A theme switcher should consume design tokens rather than hard-code every component color.
- CMS integration should use content files or a documented data interface, not spread CMS-specific calls across page components.

## 8. CMS integration

A CMS is optional, not the core product. The website must remain fully usable with a direct content-file workflow and must not depend on Studio at build or runtime.

The current Ibnulab Studio + Shirone combination supports a richer editing/publishing workflow, but it is coupled to Shirone's repository conventions, content schema, asset paths, Markdown extensions, and pull-request publishing flow. Treat those capabilities as a compatibility reference, not as a drop-in integration contract.

If Studio integration is pursued:
- define a versioned, explicit adapter between Studio's managed content and the website's portable content contract;
- document supported frontmatter fields, defaults, and unknown-field preservation;
- define standalone Markdown versus directory-bundle conventions and media path resolution;
- align preview rendering with the new site's supported Markdown/MDX components, while safely handling unsupported extensions;
- define draft/published state mapping and the pull-request/batch-publishing workflow;
- validate round-trip editing so Studio does not silently discard website-specific metadata;
- test the adapter against representative posts, assets, series, and (if adopted) Moments.

Do not expose Shirone-specific APIs or assumptions throughout the website. Keep all CMS-specific mapping inside the adapter boundary.

## 9. Testing strategy

At minimum:
- build succeeds from a clean install;
- configuration schema/validation tests;
- content schema tests;
- tests for critical utilities;
- smoke checks for key routes;
- responsive and keyboard-accessibility review;
- visual review of the default pages;
- adapter contract and round-trip tests if Studio integration is implemented.

Prefer a small reliable test suite over a large suite that nobody maintains.

## 10. Upgrade strategy

- Pin or constrain dependencies deliberately.
- Update dependencies in grouped, reviewable batches.
- Read major-version migration notes before upgrading.
- Run tests and a production build after updates.
- Keep a changelog for template-level breaking changes.
- Avoid modifying vendor code directly; wrap or replace it where possible.


## 11. Header layout defaults

The shared site header uses vertically centered content, 32px desktop horizontal padding, and 20px mobile horizontal padding. The wordmark and navigation/search group are separated by flexible remaining space so the layout can adapt to different label lengths and viewport widths. The search control uses a 20px simple-outline icon. These are defaults, not hard-coded constraints: expose alignment, responsive padding, search icon size, and icon style through central site-owner configuration. Keep these layout settings independent from the previously established header height, background, sticky behavior, wordmark, and navigation settings.


## 12. Header alignment and motion configuration

The header's inner content shares the site's 1,160px maximum content width. Primary navigation is vertically centered relative to the wordmark, and the search control sits 28px after the final navigation item. The scrolled header changes background without a shadow or bottom border by default. Its scroll-state transition defaults to 140ms and supports configurable presets of 100ms, 140ms, 180ms, 220ms, and 300ms. Keep these values in central site-owner configuration and honor reduced-motion preferences, including disabling or minimizing transitions when requested by the user's system.


## 13. Mobile header configuration

The mobile header defaults to a 60px height with 20px horizontal padding. It displays the symbol-and-text wordmark, a simple hamburger menu trigger, and a search icon that remains visible outside the navigation overlay. The full-screen overlay remains the default mobile navigation mode. Expose these mobile-specific presentation and dimension choices through central site-owner configuration where applicable. Preserve accessible names, keyboard operation, adequate touch targets, and the established reduced-motion behavior.


## 14. Mobile navigation presentation and motion

The mobile navigation uses a full-screen overlay that slides down from the top, with a solid Paper Beige background (color #F8F5ED). Navigation links are left-aligned with 32px vertical spacing. Search remains in the persistent mobile header and is not duplicated in the overlay. Keep animation style, duration, and item spacing configurable in central site-owner settings. Honor reduced-motion preferences and preserve accessible focus management and keyboard interaction.


## 15. Mobile navigation typography and controls

Mobile navigation items default to 22px Medium (500), with the active page indicated by Sage Green text. The menu's header control changes from a hamburger to an X close icon in the same position while open. Do not render an additional menu footer or social links by default. Keep typography and active-state presentation configurable, and provide an accessible close-menu name and reliable focus restoration.


## 16. Desktop navigation behavior and configuration

Desktop navigation remains visible inline and does not collapse into a hamburger at wider breakpoints. The active item uses Sage Green text; hover feedback is a color-only transition. Each item has a comfortable padded interaction area, with 28px spacing between items by default. Keep presentation and spacing configurable where useful, and ensure keyboard focus is visible independently of hover styling.


## 17. Homepage hero configuration

Keep homepage hero content separate from its visual composition. The default desktop presentation is a split layout with introductory text on the left and a calm, warm image on the right. Expose a typed, validated site-owner setting with `split` as the default and `centered`, `full-visual`, and `asymmetric` alternatives. This is source configuration, not a visitor-facing toggle. All modes consume the same hero content and optional image data; an omitted image must produce an intentional text-only/fallback presentation. Adapt each supported mode for mobile, prioritizing text before imagery, compact height, readable contrast, and accessibility. Avoid turning this into an unrestricted page-builder system.


## 18. Homepage hero image and copy settings

Keep hero copy in site content/configuration rather than hard-coding it in the component. The supporting copy is configurable, with a concise one-line tagline as the default. The split hero image is optional, vertically centered against the text block, and uses a rounded-rectangle crop with a subtle warm-toned treatment by default. Expose image alignment, corner treatment, and warmth treatment as typed site-owner settings where practical. These settings affect presentation only; they must not change the shared hero content contract or create visitor-facing controls. When no image is supplied, adapt the layout cleanly rather than leaving an empty media slot.


## 19. Homepage hero image source and fallback

The homepage hero defaults to the original cover image of the featured post, reusing that post's existing media asset rather than requiring a separate upload. The default art direction is cozy-workspace photography: warm, natural desk or creative-workspace imagery with details such as a journal, books, coffee, and soft daylight. Keep the image-source strategy and optional fallback hero asset in typed, validated site-owner configuration where practical. If the featured post has no cover, use the configured fallback; if neither exists, omit the media region and render a balanced text-led hero. Never display a broken image or reserve an empty media slot. Preserve the established rounded-rectangle crop, subtle warm treatment, vertical centering, useful alt text, and mobile text-before-image order. This is a source-level site-owner setting, not a visitor-facing control.


## Homepage introduction content

Keep the homepage hero headline in editable site content/configuration, separate from the hero component and its composition settings. The default headline is **“Exploring ideas, making things, and figuring it out along the way.”** All supported hero compositions consume the same headline value; changing its wording must not require component changes.


## Homepage hero headline typography

The homepage hero headline uses Playfair Display as its primary editorial typeface, with the phrase **“along the way”** rendered in Dancing Script as a selective handwritten accent. Keep this typographic treatment within the hero presentation layer and preserve legibility at responsive sizes. Do not apply the handwritten face to the full headline by default.


## Homepage hero headline sizing

The homepage hero headline should use a compact, balanced display scale rather than an oversized or overly understated treatment. Size and wrapping must adapt to viewport width; avoid fixed line breaks that create awkward mobile layouts. Maintain the compact hero's goal of keeping content below the introduction discoverable without excessive scrolling.


## Homepage hero text alignment configuration

The homepage hero text is left-aligned by default. Provide a typed, validated site-owner configuration option for `left` or `center` alignment, with `left` as the default. This is a source-level presentation choice rather than a visitor-facing toggle, and it must not alter the shared hero content contract or image behavior.


## Homepage hero supporting copy

Treat the hero headline as the primary introduction. Supporting copy uses a minimal, understated tone and remains a short, quiet line rather than a competing explanatory sentence. Keep the copy editable through homepage content/configuration and separate from component implementation; omission is acceptable if the final content review finds the line unnecessary.


## Homepage hero supporting line and spacing

The default homepage hero supporting line is **“Learning as I go.”** Store it with editable homepage content/configuration, not inside the hero component. Keep the line short and understated so the headline remains dominant. Use moderate spacing between headline and supporting line, and moderate separation between the hero and featured-post section. Implement these as centralized design-token or typed presentation values so responsive refinement does not require changing component structure.


## Homepage hero action and responsive image behavior

The homepage hero provides one understated **“Explore my writing”** link to the writing archive. The featured-post-derived hero image links to that featured post when present; omit the link when no image is rendered. Keep mobile image visibility configurable through typed site-owner configuration, defaulting to visible and stacked after the text. These are presentation and navigation behaviors, not visitor-facing configuration controls.

## Project decision workflow

Use the established product direction, design system, and accepted decisions to resolve routine implementation and visual details without repeatedly requesting approval. Keep configuration options for meaningful future flexibility, but avoid unnecessary toggles. Bring the user into decisions that materially affect product identity, architecture, content strategy, accessibility, or major user experience, and organize discussion around coherent milestones with reviewable outcomes.


## Writing archive experience

The v1 `/writing/` route uses a compact archive introduction, category/tag filtering, result context, an editorial vertical list, and crawlable pagination. Reuse the same post-row presentation for category and tag archive routes. Rows support optional cover thumbnails with a consistent fallback, quiet category/date metadata, title, excerpt, useful tags, and a restrained pinned indicator. Apply published-post filtering, pinned priority, and publication-date-descending order consistently before pagination. Keep keyword search in the existing global search overlay rather than duplicating a full search interface in the archive. Refer to `WRITING-ARCHIVE-SPEC.md` for the accepted experience baseline and implementation requirements.


## Post detail reading experience

Individual writing posts use the accepted calm editorial reading baseline documented in `POST-DETAIL-SPEC.md`: centered editorial header by default (left alignment configurable), optional slightly wider cover, narrow comfortable reading column, semantic content components, hybrid in-flow TOC, quiet end matter, chronological previous/next navigation, and related writing. Estimated reading time is enabled by default. Avoid default sidebars, sticky TOC rails, floating action toolbars, comments, and reactions. The established post metadata contract remains unchanged.


## About, Contact, and shared footer

The v1 About and Contact routes are static pages, separate from the unified post collection. The About page uses an editable, first-person personal narrative rather than a résumé-style layout. The Contact page provides a configured direct email link and optional public profile links; no backend contact form is required. One quiet, responsive footer is shared across all routes, with configured links and an automatically generated copyright year. See `STATIC-PAGES-SPEC.md` for the accepted experience baseline.


## Site-wide essentials

The v1 site-wide baseline is accepted in `SITE-WIDE-ESSENTIALS-SPEC.md` (D-066). Apply it consistently across the homepage, Writing archive and taxonomy routes, post detail pages, About, and Contact:

- Keep global search accessible and build-generated, indexing published posts only with no per-query network requests.
- Generate unique page metadata, canonical URLs, social previews, and conservative structured data from centralized site identity/configuration and content metadata.
- Publish a static RSS feed, canonical XML sitemap, and `robots.txt` referencing the sitemap; exclude drafts, search states, and non-public routes.
- Provide a designed 404 response and graceful handling of missing optional content while preserving strict build-time validation.
- Treat semantic structure, keyboard access, visible focus, dialog focus management, contrast, useful image alternatives, and reduced-motion support as baseline requirements.
- Preserve static-first rendering, minimize client JavaScript and third-party resources, and do not add analytics, tracking, advertising, or remote search by default.

See `SITE-WIDE-ESSENTIALS-SPEC.md` for the complete requirements and implementation acceptance checklist. Routine library and technical choices are resolved during implementation against that specification.
