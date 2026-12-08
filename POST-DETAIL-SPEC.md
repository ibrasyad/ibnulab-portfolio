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
- Show publication date and, where useful, an estimated reading time.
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

- Do not force a table of contents onto every post.
- For longer, structured articles, support an optional table of contents generated from H2/H3 headings.
- On desktop, it may appear as a compact in-flow section near the start of the article or a discreet sticky side rail only if the layout can support it without narrowing the reading column.
- On mobile, prefer a collapsible in-flow contents panel.
- Keep anchor links accessible and ensure heading targets are not obscured by any sticky header.

## 8. End matter and navigation

- After the article, show tags when present.
- Provide previous/next post navigation where appropriate, without making it visually dominant.
- Include a subtle “Back to writing” link.
- Optionally include a short author/about note, but avoid repeating a large homepage-style About section.

## 9. Related posts

- Show a small related-writing section after the end matter.
- Start with two or three posts, using the same card system as the homepage.
- Related posts should be selected from shared tags or curated metadata; the selection mechanism can be finalized with the content model.
- Respect optional cover images and use the same designed fallback treatment as the homepage.
- Keep the section visually secondary to the article itself.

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
- Whether the table of contents should be in-flow only or support a desktop side rail.
- Whether reading time should be displayed.
- Whether dark mode belongs in the first release.
- Exact typography scale and spacing values.
