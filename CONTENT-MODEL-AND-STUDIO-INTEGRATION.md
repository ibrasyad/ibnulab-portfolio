# Content Model and Ibnulab Studio Integration Contract

**Status:** Agreed v1 direction with an implementation-ready proposed post schema. Optional collections and the final Studio adapter remain open.

## 1. Goals and boundaries

- The website is a publishing platform first; portfolio presentation emerges from posts.
- The website owns its content contract and remains usable without Ibnulab Studio.
- Studio remains a separate optional CMS project.
- Integration must happen through an explicit adapter, not through Shirone-specific assumptions scattered across the website.
- Existing Studio/Shirone capabilities inform requirements, but are not automatically v1 commitments.

## 2. Core content entities

### Post — v1 core

Projects, case studies, technical write-ups, notes, and articles share one post type and one detail route.

#### Proposed frontmatter

~~~yaml
title: "Building My Personal Website"
description: "A look at how I built my own website."

pubDate: 2026-12-08
updatedDate: 2026-12-09

category: "Development"
tags:
  - Astro
  - Web Development

cover:
  image: "/images/building-my-website/cover.jpg"
  alt: "A laptop displaying the website"

featured: true
pinned: false

draft: false
lang: "en"

toc: true # Optional: force the table of contents on; omit for automatic behavior
~~~

The Markdown body follows the frontmatter.

#### Field contract

| Field | Requirement | Type and behavior |
|---|---|---|
| title | Required | Non-empty string |
| description | Optional | Short summary for cards and metadata; an excerpt may be generated when absent |
| pubDate | Required for published posts | Date-only publication date |
| updatedDate | Optional | Date-only last-updated date |
| category | Optional | One category string per post; omit when the post has no category |
| tags | Optional | Zero or more tag strings; defaults to an empty array |
| cover | Optional | Object containing image and alt; omit the whole object when there is no cover |
| featured | Optional | Boolean; defaults to false; controls homepage featured eligibility |
| pinned | Optional | Boolean; defaults to false; controls priority in relevant listings |
| draft | Optional | Boolean; defaults to false; drafts may omit pubDate |
| lang | Optional | Language tag/string; defaults to the site's configured default language |
| relatedPosts | Optional | Array of post filename slugs for a manual related-post override; when omitted, related posts are selected automatically |
| toc | Optional | Boolean override for the table of contents; when omitted, the site decides automatically based on article length and heading structure. `true` forces it on when eligible headings exist; `false` suppresses it. |



#### Writing archive pagination

- The writing archive uses paginated pages rather than rendering the entire post collection on one page.
- The initial default is 10 posts per page; expose the page size through central site configuration so the site owner can adjust it.
- Order posts using the default publication-date-descending rule before dividing them into pages. Apply any explicitly supported pinned priority consistently before pagination, while preserving publication-date order within priority groups.
- Provide clear Previous and Next navigation and indicate the current page. Omit or disable navigation where no previous or next page exists.
- Generate stable, crawlable page URLs for each archive page; do not rely on a client-side Load More interaction as the only way to discover older posts.
- Drafts remain excluded from production archive results before pagination is calculated.

#### Category and tag discovery

Support both dedicated taxonomy archive pages and filtering within the main writing archive:

- Generate a dedicated category page for each category used by at least one published post, using the route pattern `/categories/<category-slug>/`.
- Generate a dedicated tag page for each tag used by at least one published post, using the route pattern `/tags/<tag-slug>/`.
- Each taxonomy page lists the published posts assigned to that category or tag. Use the same default publication-date-descending order as other post listings; if pinned priority is enabled for these listings, apply it consistently before pagination.
- Taxonomy pages should use pagination when their result set exceeds the configured archive page size. Exclude drafts before calculating results or pagination.
- The main `/writing/` archive also provides category and tag filters. Visitors can combine a category with one or more tags where practical, and can clear filters to return to the full archive.
- Filtering must preserve the archive's ordering and draft-exclusion rules. Filtered results should remain accessible through stable, shareable URLs rather than relying only on transient client-side state.
- Taxonomy slugs are derived consistently from category/tag labels. If two distinct labels normalize to the same slug, surface a clear build-time error rather than silently merging them.
- Do not require a centrally registered taxonomy vocabulary in v1; pages are generated from taxonomy values actually used by published posts.

#### Search

Provide simple client-side keyword search as part of the writing discovery experience:

- Generate a lightweight static search index during the Astro build; the deployed site must not need a search server, database, or third-party search service.
- Index published posts only. Production drafts must be excluded from the generated index just as they are excluded from archives, feeds, sitemap, and other discovery output.
- Search across each post's title, description (or generated excerpt when no description exists), rendered/plain-text body content, category, and tags.
- Search results link directly to the canonical post URL and show useful context such as title, excerpt, and publication date.
- Search runs in the browser against the generated index. It must not require a network request for each query.
- Add a search icon/button to the global navigation on all primary site pages. Activating it opens a search overlay (modal/dialog) without navigating away from the current page.
- The overlay contains a clearly labeled search input and a results area. It should support keyboard interaction: focus the input when opened, close with Escape, allow result navigation by keyboard, and return focus to the trigger when closed. Provide an accessible dialog name and sensible focus management.
- Search results link directly to canonical post URLs and show useful context such as title, excerpt, and publication date. Include clear loading, empty-query, and no-results states.
- Keep the overlay visually consistent with the warm editorial design and usable on mobile as well as desktop. The overlay complements writing archive pagination and category/tag filters rather than replacing them.
- Support a keyboard shortcut such as Ctrl/Cmd+K where it can be implemented accessibly without interfering with normal browser or assistive-technology behavior.
- Keep query state in a stable URL parameter where practical so a search can be shared or revisited. Clearing the query returns to the unsearched state.
- Use a straightforward relevance ordering for matches; where relevance is equivalent, retain publication-date-descending order.
- Keep the index limited to fields needed for discovery. Do not expose unpublished drafts or unrelated private metadata in the generated client-side asset.

The initial search experience should remain lightweight and accessible, with a labeled input, clear empty state, and a helpful no-results state. More advanced ranking, fuzzy matching, dedicated search infrastructure, or external search providers are deferred unless real content volume or usage demonstrates a need.

#### Related-post selection

Use a hybrid approach for the related-writing section at the end of each post:

- When a post does not define `relatedPosts`, select two or three relevant published posts automatically using shared tags and category. Prefer stronger overlap (shared tags, then shared category) and use publication-date-descending order as a stable tie-breaker.
- When `relatedPosts` is supplied, use that ordered list as the manual override instead of automatic selection. This lets the author control both membership and presentation order.
- An explicitly supplied empty array disables the related-post section for that post; omission means automatic selection.
- Store references as filename-derived post slugs, consistent with the site's URL convention; do not introduce a second post identity field.
- Validate that every manually referenced slug exists and points to a published post in production. Report missing, duplicate, self-referential, or draft references as actionable build errors rather than silently substituting unrelated content.
- Never expose drafts through automatic or manual recommendations. If a referenced post becomes a draft, the production build should fail with a clear message so the author can correct the curation.
- Exclude the current post from automatic results. If fewer than two suitable posts exist, show the available one; omit the section when no suitable related posts exist.
- Use the existing post-card presentation and optional-cover fallback; keep the section visually secondary to the article.

The exact scoring weights for automatic matching can be tuned during implementation, but the behavior above is the v1 contract.

#### Default post ordering

- The default order for post listings is publication date descending: newest `pubDate` first.
- `updatedDate` is metadata for displaying when a post was revised; it must not change a post's position in the default chronological order.
- Listings that explicitly honor the `pinned` flag may apply pinned priority as a separate listing rule. Within the resulting priority groups, retain publication-date-descending order.
- Do not treat `featured` as a sorting flag; it controls homepage featured eligibility independently.

#### Draft handling across environments

- Draft posts remain available during local development so authors can write and review unfinished content.
- Production builds must exclude drafts completely. Drafts must not appear in the homepage, featured or recent-post sections, writing archives, feeds, sitemap, search/discovery output, or related-post recommendations.
- Published posts appear normally, subject to the site's other listing and presentation rules.
- A production preview deployment that exposes drafts is not part of v1. A dedicated, access-controlled preview workflow may be designed later without changing the core post model.
- Build-time filtering must be applied consistently wherever posts are queried; hiding drafts only in the visible page template is insufficient.

A post has at most one category, while tags are multi-valued. Category is intended for broad classification; tags describe more specific topics and can be used for finer-grained discovery. The initial schema does not require a centrally registered category or tag vocabulary.

A published post must have pubDate; a draft may omit it. This conditional rule should be checked by content validation/build logic if it is not expressed directly in the Astro collection schema.

#### Validation policy

Use strict validation for the post collection. Required values must be present and valid, and supplied optional values must match their declared types and constraints. Optional fields remain optional and receive documented defaults where appropriate; validation must not make optional metadata mandatory.

- A post must have a non-empty `title`.
- A published post must have a valid `pubDate`; a draft may omit it.
- `pubDate` and `updatedDate` must be valid date-only values in `YYYY-MM-DD` format; do not treat them as timestamps or infer a time zone.
- When both dates are present, `updatedDate` must be equal to or later than `pubDate`; reject an earlier update date.
- A draft may omit `pubDate`; if it supplies both dates, the same chronological consistency rule applies.
- `featured`, `pinned`, and `draft` must be Booleans when supplied.
- `tags` must be an array of strings when supplied; omitted tags default to an empty array.
- `cover`, when supplied, must follow the declared object shape, including its image path and alt text.
- Invalid content must fail the build with an actionable error rather than silently being coerced or ignored.

The exact Astro/Zod schema syntax and any cross-field refinement for the published-post date requirement will be settled during implementation setup.

#### Unknown frontmatter fields

Apply a hybrid policy:

- Validate every recognized field strictly against the post contract.
- Preserve unrecognized frontmatter fields in the source content and through CMS/import-edit-publish round trips wherever feasible.
- Emit a clear build warning for unknown fields so likely misspellings and unsupported metadata are visible.
- Unknown fields must not affect rendering, routing, sorting, or other site behavior unless they are intentionally added to the schema in a future change.
- Do not silently discard unknown metadata during adapter operations. If a tool cannot preserve it, report that limitation clearly before publishing.

This keeps the website's supported contract explicit while allowing future Studio extensions and migrations without unnecessary metadata loss.

The featured and pinned flags are independent. A post may use either, both, or neither. Featured status does not automatically imply pinned status.

#### Identity and URL convention

- Each post is one Markdown file in src/content/posts/.
- Use a lowercase kebab-case filename, for example building-my-website.md.
- Derive the post's URL slug from the filename/content entry ID; do not repeat it in frontmatter.
- The initial route pattern is /writing/<filename-slug>/.
- Do not add a custom permalink override in v1. Revisit only if migration or publishing requirements demonstrate a real need.

#### Cover image convention

Cover images are optional. When present, keep image path and alt text together in a cover object. The site must render a consistent designed fallback when a post has no cover image. The same image may be reused in homepage, archive, and post-detail contexts with appropriate crop behavior.

#### Content files and media

Initial organization:

~~~text
src/
└── content/
    ├── posts/
    │   ├── building-my-website.md
    │   └── my-learning-journey.md
    └── pages/
        ├── about.md
        └── contact.md

public/
└── images/
    ├── building-my-website/
    │   ├── cover.jpg
    │   └── screenshot-01.jpg
    └── my-learning-journey/
        └── cover.jpg
~~~

Use one Markdown file per post for the initial direct-file workflow, with lowercase kebab-case filenames and the `.md` extension by default. MDX (`.mdx`) is also supported as an opt-in format for posts that genuinely need custom Astro components or richer embedded content. Ordinary prose, notes, and articles should remain Markdown; authors do not need to learn or use MDX unless a concrete post calls for it. Store public post media under a folder named after the post filename slug. Astro content collection configuration and the exact page-content implementation will be finalized during implementation setup.

### Series — optional collection

A Series groups existing posts in a deliberate order. Proposed fields include title, slug, status (for example ongoing/completed), optional description/default category, and post membership/order (post-side series and seriesOrder, or an equivalent normalized relationship).

A Series is organizational metadata, not a new post subtype and not a project entity. It can be deferred until ordered multi-post publishing is needed.

### Moments — optional short-form collection

Moments are distinct from long-form posts. The existing Shirone implementation demonstrates short entries with publication/draft/pinned state, tags, optional location and mood, and multiple images with alt text.

Do not merge Moments into Posts just to keep a single content type. If adopted, implement Moments as a separate optional collection with its own archive/detail presentation. Whether Moments belong in v1 remains open.

### Static pages

About, Contact, and similar evergreen pages remain separate from the post collection.

## 3. Existing Studio/Shirone compatibility inventory

The inspected Shirone post schema includes:

- Core: title, description, image, category, tags, lang.
- Dates/state: published, publishedAt, updated, updatedAt, draft, pinned.
- Discussion/visibility: comment, hideHomeContent.
- Series: series, seriesOrder.
- Licensing: license (string or structured configuration).
- Encryption: encrypted, password, passwordHint.
- Routing/navigation: alias, permalink, prevUrl, nextUrl, prevTitle, prevSlug, nextTitle, nextSlug.

The schema also supports directory-based page bundles and associated assets. Studio's editor preserves unknown frontmatter fields and supports Markdown/source editing, visual editing, live preview, media management, and pull-request-based batch publishing.

These are verified capabilities of the current Studio + Shirone combination. They do not prove that Studio can publish correctly to the new website without adaptation.

## 4. Portable subset and deferred fields

Adopt the practical common denominator first: title, filename-derived slug/path, description, Markdown body, draft/publication/update metadata, optional single category, multiple tags, optional language, optional cover image/alt text, and independent featured/pinned presentation.

Defer unless a concrete requirement appears:

- password-protected/encrypted posts (security and preview/feed implications);
- per-post license overrides;
- custom permalink aliases and manual previous/next URL overrides;
- home-content hiding;
- comment controls before a comments system exists;
- a separate explicit slug field when the filename already determines the route.

Preserve unknown metadata during imports and edits wherever feasible. Do not silently drop fields that may be meaningful to a future adapter.

## 5. Studio adapter responsibilities

If integration is approved later, the adapter must own:

1. **Schema mapping:** map Studio/Shirone frontmatter to the portable website contract, with documented defaults and validation.
2. **Repository layout:** support the selected standalone Markdown convention and the agreed media folder/path convention.
3. **Asset resolution:** map post media and public assets to stable website URLs; preserve image alt text and relative references.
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

- Whether Series is included in v1.
- Whether Moments is included in v1.
- Whether Studio integration is required at launch or follows the website's first working release.
- Exact supported Markdown syntax and MDX component/extension subset.
- Whether any future migration requirement justifies custom permalink support.
- Final Astro collection schema implementation and validation mechanics.
