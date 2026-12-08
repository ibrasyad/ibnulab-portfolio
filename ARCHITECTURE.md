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
- theme behavior, if dark/light themes are included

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
- navigation
- social links
- theme/accent choices
- feature switches
- content collection options
- featured-content presentation mode (single large feature by default, with a multi-card alternative)
- post header alignment (center by default, with left as an alternative)

The featured-content mode and post-header alignment are configured by the site owner in source code. Do not expose them as visitor-facing toggles. Keep configuration typed/validated and avoid turning the configuration file into a programming language. If a setting becomes complex, it may belong in a component or dedicated module.

### F. Delivery and infrastructure
Start with the simplest deployment path that meets the site's needs. Keep build and deployment configuration separate from content and visual components.

## 3. Suggested source layout

Illustrative only; adjust to the chosen framework:

```text
project/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DESIGN-PRINCIPLES.md
│   └── ...
├── public/
│   └── assets/
├── src/
│   ├── components/
│   ├── sections/
│   ├── layouts/
│   ├── pages/
│   ├── content/
│   ├── styles/
│   ├── config/
│   └── utils/
├── tests/
├── scripts/
├── .github/
│   └── workflows/
├── package.json
└── README.md
```

This is a starting map, not a requirement to create empty folders for every category.

## 4. Framework direction

Astro is a reasonable initial candidate because the existing website work already uses Astro and the project is likely to benefit from content-oriented, static-first rendering.

However, the framework is **not yet locked**. At restart:
- confirm the template's intended site type;
- verify current Astro capabilities and adapter/deployment requirements;
- compare the cost of staying with Astro against any compelling alternative;
- choose only after a small proof of concept.

Avoid choosing a framework solely because it is familiar, but do not switch without a concrete benefit.

## 5. Rendering and interactivity

Default to server/static-rendered output for content and layout. Add client-side JavaScript only for interactions that need it.

Examples:
- Static by default: post pages, navigation structure, cards, metadata.
- Interactive when justified: mobile menu, theme switcher, search, filters, tabs.

Do not hydrate entire pages just to support one small interaction.

## 6. Styling strategy

- Define design tokens for color, spacing, typography, radius, borders, and elevation.
- Use semantic tokens (for example, `--surface`, `--text`, `--border`, `--accent`) rather than scattering raw color values.
- Keep component styles close to their components when that improves ownership.
- Keep global reset, tokens, and typography rules in a small global layer.
- Avoid a styling system that makes simple changes require understanding a large abstraction stack.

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
