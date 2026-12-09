# Post Detail Page Specification

**Status:** Accepted milestone baseline — approved overall direction; implementation details remain subject to responsive and accessibility QA.

## 1. Design intent

The post page is a calm, comfortable reading environment within the site's warm, personal, journal-like visual identity. The homepage may be expressive; the article itself should be restrained, focused, and easy to read.

Priorities, in order:
1. Excellent long-form readability.
2. Clear hierarchy and orientation.
3. Useful navigation without distraction.
4. Consistent presentation of varied content.
5. Responsive and accessible behavior.

Do not add a default sidebar, sticky reading rail, floating action cluster, or decorative UI that competes with the article.

## 2. Page structure

Recommended order:

1. Shared global header.
2. Article header: optional category/tags, title, optional description, publication metadata.
3. Optional cover image.
4. Optional in-flow table of contents.
5. Article body.
6. End matter: optional tags and a quiet return-to-writing link.
7. Previous/next post navigation.
8. Related writing.
9. Shared footer.

The reading column remains the visual center of the page. The article header and cover may use a slightly wider presentation, but the body should retain a comfortable measure.

## 3. Article header

- Default to a centered editorial header.
- Retain left-aligned editorial alignment as a site-owner source-configuration option; it is not a reader-facing toggle.
- Use Playfair Display for the title and Lora for description and metadata.
- Allow titles to wrap naturally. Do not clamp title height or force a fixed number of lines.
- Show the optional category as quiet context, not as a large badge.
- Show the optional description/excerpt beneath the title when present; keep it concise and visually secondary.
- Show publication date and estimated reading time by default, for example: “December 8, 2026 · 6 min read”.
- If an `updatedDate` is present and differs from `pubDate`, show a discreet updated-date indicator without replacing the original publication date.
- Calculate reading time from the article body. Do not store a per-post reading-time field.
- Reading-time visibility is controlled by central site configuration and is enabled by default.
- Omit author attribution by default on this personal site; the site identity already establishes authorship. Keep the component structure flexible enough to add it later if the site becomes multi-author.
- Exact title sizes, metadata spacing, and responsive scaling are implementation and visual-QA details.

## 4. Cover image

- Cover images remain optional.
- When present, place the cover after the article header and before the table of contents/body.
- Default to a centered landscape image that is slightly wider than the text column, while remaining within the overall content container. Use the source image's natural composition rather than forcing every image into an inflexible crop.
- If absent, begin the contents/body naturally; do not render an empty media slot or artificial gap.
- Reuse the post's cover asset; do not require a separate article-specific upload.
- Use meaningful alt text for informative images and empty alt text for decorative images.
- The cover's width, aspect treatment, and corner styling should follow the shared design tokens and remain responsive.

## 5. Reading column and typography

Initial implementation targets:

| Property | Starting point |
|---|---|
| Article body width | 680–740px |
| Body typeface | Lora |
| Body font size | 18px desktop, 17px mobile |
| Paragraph line height | 1.7–1.85 |
| Paragraph spacing | 1em–1.3em |
| Article headings | Playfair Display |
| Text color | Ink Dark on warm paper/cream surfaces |

- Keep line length comfortable and paragraphs distinct.
- Use a clear descending heading hierarchy.
- Links must be visibly identifiable and have clear hover and keyboard-focus states; do not rely on color alone.
- Bold and italic should remain readable and restrained.
- Use semantic HTML for all content and preserve a logical heading outline.
- Exact typography and spacing values can be tuned against real sample posts during implementation.

## 6. Supported article content

The article renderer should handle common publishing needs without requiring every post to use every component:

- H2/H3 section headings, with sensible H1 handling reserved for the article title.
- Paragraphs, ordered and unordered lists, and nested lists.
- Blockquotes.
- Inline links, bold, italic, and inline code.
- Images with meaningful alt text and optional captions.
- Code blocks with syntax highlighting and horizontal overflow contained within the code block.
- Tables with responsive overflow contained within the table region.
- Optional callout/note blocks.
- Horizontal dividers when semantically useful.

Use a coherent spacing system across these elements. Avoid introducing a large custom component library before actual content requires it. Markdown remains the default authoring format; MDX is an opt-in extension for posts that genuinely need custom Astro components or richer embedded content.

Code blocks and tables must not create page-wide horizontal scrolling on narrow screens. Images must scale within their container and preserve appropriate intrinsic proportions.

## 7. Table of contents

Use the previously agreed hybrid automatic-and-author-controlled behavior:

- Automatically show a TOC on longer, structured posts when enough eligible H2/H3 headings make navigation useful.
- Generate entries in document order and preserve H2/H3 hierarchy.
- Support the optional per-post frontmatter field `toc`:
  - Omitted: use the automatic length/structure heuristic.
  - `true`: show the TOC when eligible headings exist.
  - `false`: suppress it.
- Never render an empty TOC.
- Keep the heading-count threshold configurable or straightforward to tune during implementation.
- Default to a compact in-flow TOC near the beginning of the article.
- On mobile, present it as a collapsible in-flow disclosure.
- Do not use a sticky desktop side rail by default.
- TOC links must be keyboard accessible, have stable heading anchors, and account for the sticky global header so targets are not obscured.

## 8. End matter and post navigation

After the article body:

- Show the post's tags when present, using quiet text links rather than prominent badges.
- Include a subtle “Back to writing” link.
- Provide previous/next post navigation based on publication date, not update date:
  - Previous = the immediately older published post.
  - Next = the immediately newer published post.
  - Exclude drafts.
  - Hide either direction when no adjacent post exists.
- Keep navigation visually secondary to the article and use descriptive link labels that include the destination title where practical.
- Do not add manual previous/next frontmatter overrides in v1.

## 9. Related writing

- Show a small related-writing section after the end matter/navigation.
- Use two or three posts by default, reusing the homepage post-card presentation.
- Respect optional covers and the shared fallback treatment.
- Keep this section visually secondary to the article.

Selection contract:

- If `relatedPosts` is omitted, select relevant published posts automatically using shared tags and category. Prefer stronger overlap, then use publication-date-descending order as a stable tie-breaker.
- If `relatedPosts` is supplied, use the referenced posts in the specified order as a manual override.
- An explicitly supplied empty array disables the section for that post; omission means automatic selection.
- References use filename-derived post slugs.
- Missing, duplicate, self-referential, or draft references must produce actionable build errors.
- Never expose drafts through automatic or manual recommendations.
- If fewer than two suitable automatic matches exist, show the available match; omit the section when none exist.
- Exact automatic matching weights can be tuned during implementation.

## 10. Responsive behavior and accessibility

- Keep the reading column fluid with safe mobile gutters.
- Scale the title and body typography without compromising hierarchy or readability.
- Stack header content naturally; do not force fixed title heights.
- Keep the cover image within the viewport.
- Make the TOC collapsible on mobile.
- Contain horizontal overflow inside code and table regions.
- Preserve semantic heading order, descriptive links, meaningful image alt text, and visible keyboard focus.
- Ensure all interactive controls work by keyboard and have accessible names/states.
- Respect reduced-motion preferences.
- Avoid sticky elements that obscure content or consume excessive mobile viewport space.
- Check contrast against the selected warm surfaces.

## 11. Site-owner configuration

Keep meaningful presentation options in typed, validated central configuration rather than adding visitor-facing controls.

Proposed settings:
- Article header alignment: `center` (default) or `left`.
- Estimated reading-time visibility: enabled by default.
- Reading width and typography scale: centralized design tokens, not independent per-post settings.
- TOC automatic threshold: centrally adjustable implementation setting.

Do not expose a large matrix of per-component styling controls. Prefer a small set of coherent site-wide settings and shared design tokens.

## 12. Deliberately deferred

Not part of the default v1 post experience unless a concrete content need emerges:

- Desktop sticky TOC side rail.
- Floating share/action toolbar or reading progress bar.
- Comments and reactions.
- Per-post custom reading-time values.
- Manual previous/next navigation overrides.
- Password-protected/encrypted posts.
- Per-post layout builders or arbitrary component placement.
- Multi-author profile blocks.

The site remains light-mode-only in v1, with the semantic token system prepared for a future dark theme as already decided.

## 13. Implementation and review boundaries

The accepted overall experience is a centered editorial article header, optional slightly wider cover, narrow and comfortable reading column, restrained in-flow TOC, clear end matter/navigation, and a small related-writing section.

Routine details—including exact font sizes, margins, cover crop, divider treatment, TOC threshold, and responsive breakpoints—should be resolved during implementation and visual QA rather than through separate approval rounds.

The existing post schema and content-model decisions remain authoritative. This document specifies presentation and behavior; it does not introduce a new content type or alter the established post metadata contract.
