# Post Detail Page Specification

**Status:** Proposed baseline for review. These recommendations extend the agreed warm, personal, journal-like visual direction and unified post model. They should be treated as defaults until confirmed.

## 1. Design intent

The post page should prioritize comfortable, focused reading. Compared with the expressive homepage, the article layout should be calmer and more restrained while retaining the site's typography, warm palette, and personal character.

## 2. Page structure

Recommended order:

1. Compact global header
2. Article header: category/tag, title, excerpt, author/date/reading-time metadata
3. Optional cover image
4. Article body
5. Postscript or end matter (optional)
6. Tags and post navigation
7. Related posts
8. Compact footer

Do not add a sidebar to the default article layout. Keep the main reading flow centered and uncluttered.

## 3. Article header

- Center the article header above the reading column.
- Show one primary category or a small number of tags as restrained metadata.
- Use Playfair Display for the title.
- Use Lora for the excerpt and metadata.
- Keep the excerpt optional and concise (roughly 1–2 sentences).
- Show publication date and estimated reading time by default (for example, “December 8, 2026 · 6 min read”).
- Calculate reading time automatically from the article body; do not require or store a per-post reading-time field.
- Make the reading-time display configurable through central site configuration, enabled by default. When disabled, show the publication date without the estimate.
- The words-per-minute assumption and rounding convention are implementation details to define and test during implementation.
- Author attribution can be omitted or kept subtle on a personal site.
- Allow long titles to wrap naturally; do not force a fixed title height.

## 4. Cover image

- Cover image is optional, consistent with the unified post model.
- If present, place it after the article header and before the body.
- Use a wide landscape presentation, approximately 16:9 or 3:2 depending on the source image.
- Keep it within the article's overall visual container; a slightly wider-than-body image is acceptable if it remains balanced.
- If absent, begin the article body without an empty placeholder or artificial gap.
- Provide meaningful alternative text for informative images and empty alternative text for decorative images.

## 5. Reading column and typography

Initial targets:
- **Main reading width:** approximately 680–740px.
- **Body font:** Lora.
- **Body size:** approximately 18px desktop and 17px mobile as a starting point.
- **Line height:** approximately 1.7–1.85 for paragraphs.
- **Paragraph spacing:** approximately 1em to 1.3em.
- **Headings:** Playfair Display, with a clear descending hierarchy.
- **Inline emphasis:** restrained bold and italic use.
- **Links:** visible sage/ink treatment with clear hover and focus states; never rely on color alone.

Avoid overly long lines, dense paragraphs, and large blocks of uninterrupted text. Maintain sufficient contrast on paper and cream surfaces.

## 6. Article content components

Support common publishing elements without making every post use all of them:

- H2/H3 section headings
- Paragraphs, ordered and unordered lists
- Blockquotes
- Inline links and emphasis
- Images with captions
- Code blocks with syntax highlighting and horizontal overflow handling
- Inline code
- Tables with responsive overflow behavior
- Optional callout/note blocks
- Horizontal dividers where semantically useful

Components should use consistent spacing and preserve semantic document structure. Code and tables must remain usable on narrow screens without causing page-wide horizontal overflow.

## 7. Table of contents

Use a hybrid automatic-and-author-controlled table of contents:

- By default, automatically show a TOC on longer, structured posts when the article has enough eligible H2/H3 headings to benefit from navigation.
- Generate entries from the post's H2 and H3 headings, preserving their document order and hierarchy.
- Support an optional per-post frontmatter field named `toc`:
  - Omitted: use the automatic length/structure heuristic.
  - `true`: force the TOC to appear, provided the post has eligible headings.
  - `false`: suppress the TOC, even when the automatic heuristic would show it.
- Do not render an empty TOC when a post has no eligible headings.
- The exact automatic heading-count threshold is an implementation detail to tune against real articles; keep it configurable or easy to adjust.
- Prefer a compact in-flow TOC near the beginning of the article. On mobile, use a collapsible in-flow contents panel.
- A sticky desktop side rail is not part of the default behavior; consider it only if later layout testing demonstrates that it does not narrow the reading column or distract from reading.
- Keep anchor links accessible and ensure heading targets are not obscured by any sticky header.

## 8. End matter and navigation

- After the article, show tags when present.
- Provide previous/next post navigation chronologically by publication date, without manual per-post overrides. Previous points to the immediately older published post; next points to the immediately newer published post. Omit either direction when no such post exists. Exclude drafts and keep the controls visually secondary.
- Include a subtle “Back to writing” link.
- Optionally include a short author/about note, but avoid repeating a large homepage-style About section.

## 9. Related posts

- Show a small related-writing section after the end matter.
- Start with two or three posts, using the same card system as the homepage.
- Use hybrid selection: automatically recommend two or three published posts based on shared tags/category by default; allow a per-post `relatedPosts` list of filename slugs to manually override membership and order. An explicit empty list suppresses the section for that post. Validate references at build time, exclude drafts, and omit the section when no suitable recommendations exist.
- Respect optional cover images and use the same designed fallback treatment as the homepage.
- Keep the section visually secondary to the article itself.

### Related-post selection contract

- If `relatedPosts` is omitted, choose recommendations automatically using shared tags and category, preferring stronger overlap and using newest publication date as a tie-breaker.
- If `relatedPosts` is supplied, render the referenced posts in the specified order; an empty array intentionally disables related posts.
- References use filename-derived post slugs. Missing, duplicate, self-referential, or draft references must produce actionable build errors.
- Recommendations must never expose drafts. If fewer than two automatic matches exist, show the available match; if none exist, omit the section.

## 10. Responsive behavior and accessibility

- Keep the reading column fluid with safe side gutters on smaller screens.
- Collapse any optional contents navigation into an in-flow disclosure on mobile.
- Ensure images scale within the viewport and tables/code blocks scroll within their own containers.
- Preserve visible keyboard focus, semantic heading order, descriptive link labels, and meaningful image alt text.
- Respect reduced-motion preferences.
- Avoid sticky elements that obscure content or consume too much mobile viewport space.

## 11. Open decisions for review

- Whether article headers should be centered or left-aligned.
- Whether cover images should be full reading-column width or slightly wider.
- The exact automatic heading-count threshold for displaying a table of contents.
- Whether dark mode belongs in the first release.
- Exact typography scale and spacing values.


## 12. Article header alignment configuration

**Default: centered editorial (Option A).** Retain left-aligned editorial (Option B) as a source-code configuration option. This is a site-owner setting, not a reader-facing toggle.

Illustrative configuration:

```js
export const siteConfig = {
  postLayout: {
    headerAlignment: "center", // "center" | "left"
  },
};
```

Both modes use the same post data, header component, typography scale, and responsive behavior. Only alignment and associated spacing change. Validate the setting and fall back to `center` if invalid.

## 13. Ibnulab Studio compatibility findings

Studio is a separate private CMS for the Shirone Astro website. It is not automatically a drop-in CMS for the new independent website. Its capabilities are useful requirements and integration references; compatibility must be established against the new site's actual content schema and repository contract.

### Existing Shirone post metadata

The inspected `src/content.config.ts` defines:

- Core presentation: `title`, `description`, `image`, `category`, `tags`, `lang`.
- Dates and state: `published`, `publishedAt`, `updated`, `updatedAt`, `draft`, `pinned`.
- Discussion and visibility: `comment`, `hideHomeContent`.
- Series: `series`, `seriesOrder`.
- Licensing: `license` (string or structured object with enable/name/url/author/source details).
- Encryption: `encrypted`, `password`, `passwordHint`.
- URL/navigation overrides: `alias`, `permalink`, `prevUrl`, `nextUrl`, `prevTitle`, `prevSlug`, `nextTitle`, `nextSlug`.

This is a compatibility inventory, not a requirement to copy every field. Defer encryption, legacy URL/navigation overrides, comment toggles, and home-hiding behavior unless the new site has a concrete use case. Preserve unknown metadata when importing existing content.

### Additional Studio-managed content

- **Series:** separate Markdown records with title, ongoing/completed status, optional default category, and ordered post membership via `series` and `seriesOrder`. This can be an optional organizational feature; it does not require a separate project content type.
- **Moments:** separate short-form records with publication date, draft/pinned state, optional location and mood, tags, and an array of images with alt text. Moments are distinct from long-form posts; if adopted, keep them as a separate optional collection.

### Studio editing and publishing capabilities

The current Studio + Shirone combination supports:
- Hybrid Markdown/source and visual editing, side-by-side live preview, editor-only and preview-only modes.
- Frontmatter metadata editing that preserves unknown fields and unsupported YAML constructs.
- Standalone Markdown posts and directory-based page bundles with associated assets.
- Post creation, duplication, deletion, draft/published state management.
- Post-local media browsing, upload, preview, and insertion.
- A safe static preview subset for Shirone Markdown/MDX extensions: admonitions, steps, collapse panels, file trees, annotations, marker highlights, image captions/widths, KaTeX, galleries, and spoilers. Interactive components may remain placeholders.
- Series management and post membership/order controls.
- Moments management.
- Persistent pending-branch saves and batch publishing through a pull request, separate from production publishing.

These are capabilities of the current Studio + Shirone combination, not guaranteed compatibility with the new website until Studio's repository adapter, schema mapping, asset paths, and publishing workflow are deliberately adapted and tested.

### Recommended approach for the new website

- Keep the core content model post-first and CMS-independent.
- Initial portable fields: title, slug/path, excerpt/description, body, publication/update dates, draft state, category, tags, optional cover image, and featured/pinned presentation.
- Consider Series as an optional collection if ordered groupings become useful.
- Treat Moments as a separate optional feature, not part of the initial post model.
- Defer encryption, licensing overrides, custom permalink aliases, manual previous/next links, comment toggles, and home-hiding controls until needed.
- Keep a clean boundary between the website schema and any CMS adapter. The website must work without Studio.
- If Studio integration is pursued, build an explicit adapter for the new site's schema and repository layout rather than assuming the existing Shirone API can be reused unchanged.

## 14. Open decisions for review

- Whether cover images should be full reading-column width or slightly wider.
- Whether reading time should be displayed.
- Whether Series should be included in the first release.
- Whether Moments should be included in the first release.
- Whether dark mode belongs in the first release.
- Exact typography scale and spacing values.
