# Writing Archive Specification

**Status:** Accepted milestone baseline — approved overall direction; implementation details remain subject to responsive and accessibility QA.
**Route:** `/writing/`
**Related decisions:** D-014 through D-025, D-031, D-032.

This document proposes the v1 browsing experience for the unified post collection. It builds on the accepted content model and discovery behavior; it does not introduce a new content type or publishing workflow.

## 1. Product intent

The writing archive should feel like a calm editorial index or personal reading journal, not a generic blog template or a portfolio project grid. It should make the author's range of interests visible while remaining easy to scan as the collection grows.

Priorities:
- Put the writing first; avoid a large promotional page hero.
- Make titles and descriptions easy to scan.
- Preserve publication chronology and clearly communicate pinned items.
- Support category/tag discovery without overwhelming the page.
- Keep browsing fast, accessible, responsive, and crawlable.

## 2. Page structure

1. Global site header and navigation (shared site shell).
2. Compact archive introduction.
3. Filter and active-filter controls.
4. Result count/context.
5. Editorial post list.
6. Pagination.
7. Shared footer.

### Archive introduction

- Page title: **Writing**.
- Optional short description, editable as page content. Suggested default: “A collection of things I’m learning, making, and thinking about.” This is proposed copy, not locked.
- Keep the introduction compact; no large hero image or oversized banner.
- On category/tag routes, use the taxonomy name as the page heading and a concise contextual label such as “Posts filed under …”.

## 3. Default listing presentation

**Recommendation: editorial vertical list**, rather than a dense card grid.

Each post row contains:
- Optional landscape thumbnail on the left, with a consistent crop and reserved dimensions.
- Category and publication date as quiet metadata.
- Post title as the primary visual anchor.
- Short description/excerpt beneath the title.
- Optional compact tag labels where they help identify the topic.
- A restrained pinned indicator for pinned posts.

Behavior and visual rules:
- The full row is one accessible link to the post.
- Rows are separated by whitespace and, where useful, a subtle warm divider; avoid heavy card borders and shadows.
- Use a consistent thumbnail ratio and a designed fallback when no cover exists. The text column must align consistently whether or not an image is present.
- Keep titles and excerpts readable without forcing identical row heights.
- Use the established typography and warm palette: Playfair Display for titles, Lora for descriptions/body, and restrained Sage Green for interactive emphasis.
- On mobile, stack or reduce the thumbnail to preserve a comfortable text measure and avoid making every result excessively tall.

Rationale: a list is more compact and reading-oriented than a card grid, handles longer titles/descriptions better, and scales naturally to a growing archive. The homepage already provides the image-card treatment for a more visual preview.

## 4. Sorting and pinned behavior

- Exclude drafts from all production archive and taxonomy output.
- Sort published posts with pinned posts first, then publication date descending within each group, consistent with D-022 and D-023.
- Do not let `updatedDate` affect ordering.
- Mark pinned posts clearly but quietly; do not make the badge louder than the title.
- Featured status alone does not change archive order.
- Apply sorting before pagination and filtering consistently. Category/tag filters operate on the same published, sorted collection.

## 5. Filters and discovery

- Provide category and tag filters directly on `/writing/`, as already agreed in D-024.
- Keep controls compact and unobtrusive. Recommended presentation: a category selector and a tag selector/control, with active selections shown as removable chips.
- Support combining one category with one or more tags.
- Provide an obvious “All writing” / clear-filters action.
- Keep selected filters reflected in stable, shareable URLs. Browser back/forward should restore the prior filter state.
- Do not render empty category/tag choices. Taxonomy pages are generated only for values used by published posts.
- Dedicated routes remain `/categories/<category-slug>/` and `/tags/<tag-slug>/`, using the same post-row component, sorting, pagination, and empty-state behavior.
- The global search overlay remains the primary keyword-search experience; avoid duplicating a second full search field in the archive by default.

## 6. Pagination

- Default to 10 posts per page, configurable centrally.
- Apply published filtering, active taxonomy filters, pinned priority, and publication-date ordering before slicing into pages.
- Use stable, crawlable page URLs and ordinary links for Previous, Next, and page navigation.
- Show the current page clearly; omit or disable unavailable directions.
- Preserve active filters when moving between pages.
- Avoid client-only infinite scroll or “Load more” as the sole way to reach older posts.

## 7. Empty and edge states

- If there are no published posts, show a calm empty state with a short explanation rather than a blank page.
- If filters produce no matches, explain that no posts match and provide a clear way to clear filters.
- If a post has no cover image, use the shared designed fallback; never show a broken image or unrelated random media.
- If category/tag metadata is absent, omit that metadata rather than showing placeholders.
- Long titles, long category/tag names, and translated labels must wrap without clipping or horizontal overflow.

## 8. Responsive behavior

- Desktop: editorial rows with thumbnail and text side by side; filters remain in a compact toolbar.
- Tablet: preserve the list layout, reducing thumbnail width and gaps as needed.
- Mobile: single-column flow, compact filter controls that remain easy to operate, and clear active-filter chips.
- Do not sacrifice readable text size to fit filters on one line; allow wrapping or a compact stacked control layout.
- Reserve image dimensions to prevent layout shift.

## 9. Accessibility, performance, and SEO

- Use semantic page landmarks and a single clear page-level heading.
- Filters must have visible labels, keyboard operation, and announced state changes.
- Post rows and pagination must be keyboard accessible with visible focus.
- Do not communicate pinned or active-filter state by color alone.
- Maintain accessible contrast and reduced-motion behavior.
- Generate archive, taxonomy, and pagination pages statically wherever possible; avoid unnecessary client-side JavaScript.
- Provide descriptive page titles and metadata for archive and taxonomy routes.
- Ensure canonical URLs and crawlable links; filtered URL behavior should avoid creating uncontrolled duplicate-indexing paths.
- Keep thumbnails responsive and lazy-load below-the-fold images.

## 10. Shared components

The archive and taxonomy pages should reuse:
- `PostListItem` — one consistent editorial row.
- `PostMedia` — optional cover with shared fallback behavior.
- `ArchiveFilters` — category/tag controls and active selections.
- `Pagination` — stable links and current-page state.
- `ArchiveIntro` — title and optional short description.

Avoid separate implementations for category and tag archives; they should compose the same shared pieces with different page context.

## 11. Proposed defaults summary

| Area | Proposed default |
|---|---|
| Main route | `/writing/` |
| Page title | Writing |
| Layout | Editorial vertical list |
| Thumbnail | Optional, consistent landscape crop |
| Metadata | Category + publication date; tags when useful |
| Sorting | Pinned first, then publication date newest first |
| Page size | 10 posts |
| Filters | Category + multiple tags, combinable |
| Keyword search | Existing global search overlay |
| Pagination | Crawlable Previous/Next and page links |
| Drafts | Excluded from production |

## 12. Implementation notes and review boundaries

The editorial vertical list is accepted as the v1 baseline. Routine details such as exact thumbnail dimensions, divider opacity, filter spacing, and responsive breakpoints should be resolved during implementation and visual QA without separate approval rounds. Reopen the overall presentation only if implementation or usability evidence reveals a meaningful problem.
