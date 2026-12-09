# Site-wide Essentials Specification

**Status:** Proposed milestone blueprint — awaiting overall review before being treated as accepted.

## 1. Purpose

Define the cross-site capabilities that support discovery, search-engine visibility, resilient navigation, accessibility, and performance. These requirements apply across the homepage, Writing archive, post detail pages, About, and Contact.

This specification consolidates existing decisions where they already exist and adds implementation guidance for the remaining site-wide essentials. It does not replace the individual page specifications.

## 2. Global search

The global search experience follows the previously accepted search decision (D-025).

### Entry and interaction
- A search icon remains at the far right of the global header and opens an accessible search overlay/dialog.
- Provide a clearly labeled search input and a visible close control.
- Focus the input when the overlay opens.
- Escape closes the overlay; closing restores focus to the invoking search control.
- Support keyboard navigation through results and standard dialog focus management.
- A Ctrl/Cmd+K shortcut may open search where it does not conflict with browser or assistive-technology behavior.
- Prevent background interaction while the modal dialog is open.
- On mobile, use a viewport-appropriate overlay that preserves the same search behavior and remains easy to dismiss.

### Index and matching
- Generate a static search index at build time; do not make per-query network requests.
- Index published posts only. Drafts must never appear in the index or result snippets.
- Search title, description/excerpt, body text, category, and tags.
- Use relevance-based ordering, with publication date descending as a tie-breaker.
- Display concise result context such as title, excerpt, category, and date where available.
- Highlighting query terms is optional; correctness and legibility take priority.
- Show a helpful empty state before a query and a distinct no-results state after a query.
- Provide a clear way to clear the query and try again.
- Search result links must navigate to the canonical post URL.

### URL and implementation
- Preserve query state in the URL where practical so results can be shared and browser back/forward behavior remains predictable.
- Choose the search-index library during implementation (Pagefind or a lightweight static index are candidates); evaluate output size, accessibility, Astro compatibility, and maintenance rather than selecting a dependency prematurely.
- Keep search functionality progressively enhanced: the rest of the site remains fully navigable if JavaScript fails.

## 3. SEO and metadata

### Page-level metadata
- Every indexable page must have a unique, descriptive title and meta description.
- Use a consistent title pattern, with the page/post title first and site name as a suffix where appropriate.
- Use post frontmatter `description` when supplied; otherwise generate a clean excerpt from the content.
- About and Contact use editable page descriptions or sensible configured defaults.
- Avoid duplicate descriptions and generic metadata repeated across all pages.
- Set the document language from the configured site language, with per-post `lang` respected where appropriate.

### Canonical URLs and indexing
- Configure one canonical production site URL centrally.
- Emit an absolute canonical URL for each canonical page and post.
- Keep trailing-slash behavior consistent with the established route convention.
- Do not index drafts, preview output, internal search-result states, or nonexistent routes.
- Category and tag archives that contain published posts are indexable and have unique metadata.
- Paginated archive pages should have stable, crawlable URLs and self-consistent canonical handling; do not canonicalize every page to page one when doing so would hide older archive content.
- Avoid creating duplicate indexable URL variants for the same content.

### Social previews
- Generate Open Graph and Twitter/X-compatible metadata for public pages.
- For posts, use the post cover image when present; otherwise use a configured site-wide fallback social image.
- For static pages, use the configured default social image unless a page-specific image is explicitly supplied.
- Provide correct title, description, canonical URL, image URL, and image alternative text where supported.
- Missing social images must fall back gracefully; never emit broken or empty image URLs.

### Structured data
- Add appropriate structured metadata conservatively:
  - Website identity for the site.
  - Person identity for the personal site owner when public identity details are configured.
  - Article metadata for individual posts, including headline, description, publication date, modification date when present, canonical URL, and representative image when available.
  - Breadcrumb metadata only where it reflects visible, useful navigation.
- Do not invent author credentials, ratings, reviews, or other unsupported claims.
- Validate generated structured data and ensure it matches visible page content.

## 4. Feeds and search-engine discovery

### RSS
- Publish a standard RSS feed at a stable, documented route such as `/rss.xml`.
- Include published posts only, ordered newest first by publication date.
- Include title, canonical link, publication date, description/excerpt, and full article content when practical and safe.
- Use the configured site identity and absolute canonical URLs.
- Exclude drafts and never expose draft content in feed metadata or body.
- Advertise the feed in the document head with an autodiscovery link.
- Keep the feed generation static at build time.

### Sitemap
- Generate an XML sitemap containing canonical, publicly indexable routes:
  - Homepage.
  - Published post detail pages.
  - Writing archive and valid paginated archive pages.
  - Published category and tag archive pages.
  - About and Contact.
- Exclude drafts, search states, 404 pages, and noncanonical duplicates.
- Use absolute canonical URLs.
- Include last-modified information only when reliable; do not substitute build time for content modification time.

### Robots
- Publish a standard `robots.txt` that permits indexing of public site content and references the sitemap.
- Do not rely on robots.txt to protect private content. Drafts and private previews must not be deployed publicly in the first place.

## 5. Error and fallback experiences

### 404 page
- Provide a designed 404 page consistent with the warm editorial identity.
- Explain simply that the requested page could not be found.
- Offer a clear route back to the homepage and Writing archive.
- Keep the global header and shared footer.
- Do not expose stack traces, filesystem paths, build internals, or private content.
- Return the correct HTTP 404 status in production hosting.

### Missing and invalid content
- Preserve strict build-time content validation already agreed.
- Invalid required metadata, invalid date relationships, invalid references, or taxonomy collisions should fail the build with actionable messages.
- Missing optional media should use the established designed fallback or omit the media slot, depending on the component; never show broken-image icons or accidental empty gaps.
- Missing optional links should be omitted.
- A post with no optional category, tags, cover, description, or related posts must still render correctly.
- Unknown frontmatter behavior follows the accepted validation and preservation policy; do not silently discard metadata.

## 6. Accessibility baseline

Accessibility is a cross-site requirement, not a final polish task.

- Use semantic landmarks: header, navigation, main, article, complementary content only when appropriate, and footer.
- Maintain one clear page-level H1 and a logical heading hierarchy.
- Ensure every interactive element is keyboard operable with a visible focus indicator.
- Provide descriptive link names and accessible labels for icon-only controls.
- Ensure dialogs manage focus correctly, support Escape, and prevent background interaction while open.
- Provide meaningful alt text for informative images and empty alt text for decorative images.
- Do not rely on color alone to convey active, selected, or error states.
- Maintain sufficient text and control contrast against warm surfaces.
- Respect reduced-motion preferences and avoid essential information being available only through animation.
- Ensure responsive layouts, code blocks, tables, and media do not cause unintended page-wide horizontal scrolling.
- Use accessible form semantics if a form is introduced in a later milestone.
- Test with keyboard-only navigation and at least one screen reader during implementation QA.

## 7. Performance baseline

- Generate static pages by default; avoid client-side JavaScript where it is not needed.
- Keep JavaScript limited to progressive enhancements such as search, mobile navigation, and other genuinely interactive controls.
- Use responsive image dimensions and modern image formats where supported; include width/height or aspect-ratio reservation to reduce layout shift.
- Lazy-load below-the-fold imagery; do not lazy-load the primary above-the-fold hero image when doing so would delay its display.
- Load fonts efficiently and limit font weights/styles to those actually used.
- Avoid large UI frameworks or client-side dependencies without a clear benefit.
- Keep third-party scripts and embeds out of the default experience.
- Evaluate search-index size as part of the build output.
- Use production build and real-device testing to identify performance regressions.

## 8. Privacy and external resources

- Do not add analytics, tracking pixels, advertising scripts, or cookie banners by default.
- Do not send search queries or reading behavior to a remote service.
- External links should be clearly identifiable where needed and should not create unsafe opener relationships when opened in a new tab.
- Add third-party services only when a concrete requirement is approved, with their privacy and performance implications documented.

## 9. Configuration boundaries

Keep the following in centralized, typed site configuration:
- Production site URL and site identity.
- Default site description and social-preview image.
- Public author/person metadata used in structured data.
- Default language.
- Public feed identity/description where required.
- Optional indexing controls for a deliberate public deployment configuration.

Avoid adding per-page SEO controls for every metadata field unless a real content need emerges. Existing post/page metadata should provide the primary content-specific values.

## 10. Implementation acceptance checklist

The site-wide essentials milestone is complete when:
- Search opens from the global header and works by keyboard and touch.
- Search indexes published posts only and produces relevant, navigable results.
- Every public page has unique, valid metadata and a canonical URL.
- Social preview metadata uses the correct image fallback.
- Structured data is valid and reflects visible content.
- RSS contains published posts only and uses canonical absolute links.
- Sitemap includes all intended public canonical routes and excludes drafts/nonexistent routes.
- robots.txt references the sitemap.
- The custom 404 page renders with an actual 404 status in production.
- Missing optional data does not break layout or output.
- Keyboard, focus, dialog, semantic, contrast, and reduced-motion checks pass.
- Production output remains static-first and avoids unnecessary JavaScript and third-party requests.

## 11. Deliberately deferred

Not part of the default v1 baseline:
- Analytics and visitor tracking.
- Cookie consent interface (unless future third-party services make it necessary).
- Newsletter delivery or subscription management.
- Remote search service or hosted search API.
- Personalized recommendations.
- Comments, reactions, and social engagement widgets.
- Multi-language routing beyond the existing per-post language metadata until a real multilingual publishing strategy is defined.
- Automated social posting or cross-platform publishing.

## 12. Implementation and review boundaries

This proposal consolidates the existing global search, accessibility, draft exclusion, and static-first decisions while defining a practical baseline for SEO, RSS, sitemap, robots.txt, 404 handling, and performance.

The overall scope is for review. Library choices, exact metadata templates, social-image dimensions, structured-data implementation, and other routine technical details should be settled during implementation using these requirements, not as separate approval questions.
