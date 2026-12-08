# Content Model and Ibnulab Studio Integration Contract

**Status:** Agreed direction and proposed portable contract. Exact implementation schema remains open until the framework and content tooling are selected.

## 1. Goals and boundaries

- The website is a publishing platform first; portfolio presentation emerges from posts.
- The website owns its content contract and remains usable without Ibnulab Studio.
- Studio remains a separate optional CMS project.
- Integration must happen through an explicit adapter, not through Shirone-specific assumptions scattered across the website.
- Existing Studio/Shirone capabilities inform requirements, but are not automatically v1 commitments.

## 2. Core content entities

### Post — core

Projects, case studies, technical write-ups, notes, and articles share one post type and one detail route.

Proposed portable fields:

| Group | Fields | Notes |
|---|---|---|
| Identity | `title`, `slug` or content path | Stable identity and route |
| Body | Markdown/MDX body | Keep body separate from presentation |
| Summary | `excerpt` or `description` | Optional short summary |
| Publication | `draft`, `published`, optional `publishedAt` | Date-only field plus optional precise timestamp |
| Updates | optional `updated`, `updatedAt` | Timestamp should be consistent with its date |
| Organization | optional `category`, `tags`, `lang` | Use only where useful |
| Media | optional `image`/cover and alt text | Cover images are optional |
| Presentation | optional `featured`, `pinned` | Do not create a separate project type |
| Discussion | optional `comment` preference | Only meaningful if comments are implemented |

The distinction between `featured` and `pinned` is not finalized. Keep the schema extensible until actual homepage/archive behavior establishes whether one field or two are needed.

### Series — optional collection

A Series groups existing posts in a deliberate order. Proposed fields include title, slug, status (for example ongoing/completed), optional description/default category, and post membership/order (post-side `series` and `seriesOrder`, or an equivalent normalized relationship).

A Series is organizational metadata, not a new post subtype and not a project entity. It can be deferred until ordered multi-post publishing is needed.

### Moments — optional short-form collection

Moments are distinct from long-form posts. The existing Shirone implementation demonstrates short entries with publication/draft/pinned state, tags, optional location and mood, and multiple images with alt text.

Do not merge Moments into Posts just to keep a single content type. If adopted, implement Moments as a separate optional collection with its own archive/detail presentation. Whether Moments belong in v1 remains open.

### Static pages

About, Contact, and similar evergreen pages remain separate from the post collection.

## 3. Existing Studio/Shirone compatibility inventory

The inspected Shirone post schema includes:

- Core: `title`, `description`, `image`, `category`, `tags`, `lang`.
- Dates/state: `published`, `publishedAt`, `updated`, `updatedAt`, `draft`, `pinned`.
- Discussion/visibility: `comment`, `hideHomeContent`.
- Series: `series`, `seriesOrder`.
- Licensing: `license` (string or structured configuration).
- Encryption: `encrypted`, `password`, `passwordHint`.
- Routing/navigation: `alias`, `permalink`, `prevUrl`, `nextUrl`, `prevTitle`, `prevSlug`, `nextTitle`, `nextSlug`.

The schema also supports directory-based page bundles and associated assets. Studio's editor preserves unknown frontmatter fields and supports Markdown/source editing, visual editing, live preview, media management, and pull-request-based batch publishing.

These are verified capabilities of the current Studio + Shirone combination. They do not prove that Studio can publish correctly to the new website without adaptation.

## 4. Portable subset and deferred fields

Adopt the practical common denominator first: title, slug/path, excerpt/description, body, draft/publication/update metadata, category, tags, optional language, optional cover image/alt text, and featured/pinned presentation.

Defer unless a concrete requirement appears:

- password-protected/encrypted posts (security and preview/feed implications);
- per-post license overrides;
- custom permalink aliases and manual previous/next URL overrides;
- home-content hiding;
- comment controls before a comments system exists.

Preserve unknown metadata during imports and edits wherever feasible. Do not silently drop fields that may be meaningful to a future adapter.

## 5. Studio adapter responsibilities

If integration is approved later, the adapter must own:

1. **Schema mapping:** map Studio/Shirone frontmatter to the portable website contract, with documented defaults and validation.
2. **Repository layout:** support the selected standalone Markdown or page-bundle convention.
3. **Asset resolution:** map post-local and public assets to stable website URLs; preserve image alt text and relative references.
4. **Preview parity:** render the subset of Markdown/MDX extensions supported by the website; unsupported interactive blocks must degrade safely and visibly in preview.
5. **Publishing state:** map draft/published state and preserve publication/update date semantics.
6. **Unknown-field safety:** round-trip frontmatter without erasing unrecognized metadata.
7. **Publishing workflow:** adapt Studio's branch/PR batch-publishing workflow to the new repository and branch protections.
8. **Compatibility tests:** verify representative posts, images, bundles, Series, and Moments if those collections are adopted.

The website must not import Studio's private APIs or require Studio to build, render, or deploy.

## 6. Integration acceptance criteria

A future Studio integration is acceptable only when:

- a representative post can be created or edited in Studio and published to the new repository;
- the website build succeeds and renders the post correctly;
- associated images resolve correctly in local preview and production;
- supported Markdown/MDX features render consistently enough between Studio preview and the website;
- unknown metadata survives an edit/publish round trip;
- draft state and dates are preserved;
- a failed or unsupported mapping produces a clear validation error rather than silent content loss;
- the website remains buildable and maintainable without Studio.

## 7. Open decisions

- Exact schema syntax and whether `featured` and `pinned` are separate.
- Whether Series is included in v1.
- Whether Moments is included in v1.
- Whether Studio integration is required at launch or follows the website's first working release.
- Exact Markdown/MDX extension subset.
- Whether page bundles are the canonical asset convention.
