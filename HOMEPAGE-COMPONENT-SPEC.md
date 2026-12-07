# Homepage Component Specification

**Status:** Agreed initial component direction; visual measurements remain to be refined during design and implementation.

This document records the homepage component decisions for the warm, personal, journal-like visual direction. It supplements `ARCHITECTURE.md` and `DESIGN-PRINCIPLES.md`.

## 1. Homepage composition

Render the homepage sections in this order:

1. Compact introduction/hero
2. Featured post
3. Recent writing
4. Short About introduction
5. Footer

The hero should retain the handwritten introductory headline and warm supporting imagery, while staying roughly 30–40% shorter than the first oversized exploration. The introduction and the beginning of the recent-writing section should be visible within a typical desktop viewport where practical.

## 2. Featured post

**Default layout:** horizontal, with the cover image on the left and editorial text on the right.

- Use one prominent featured post by default.
- Let the image occupy approximately 45–50% of the feature's width.
- Prefer a landscape image around a 4:3 ratio.
- Place category/date metadata, a clear serif title, and a concise one- or two-line excerpt in the text area.
- Give the feature a subtle surface distinction from the page background; keep borders, shadows, and rounding restrained.
- On narrow screens, stack the image above the text.
- Source the feature from the unified post collection; do not introduce a separate project entity or workflow.

A multi-card featured presentation remains a supported alternative, selected by the site owner through central source configuration. It is not a visitor-facing toggle. Both presentation modes should consume the same post data.

## 3. Recent writing

**Default count:** three posts.

- Use a three-column grid on wide desktop layouts, two columns at medium widths, and one column on narrow mobile layouts.
- Each card may show a cover image, title, short excerpt, and publication date; category metadata may be included where it improves scanning.
- Keep image proportions consistent across cards, using a landscape crop around 5:3 as the starting point.
- Limit titles to roughly two lines and excerpts to two or three lines to keep the grid balanced.
- Include a clear “View all writing” link to the full archive/listing.
- Make the whole card a coherent, accessible link target and provide a restrained image-hover treatment that does not interfere with reduced-motion preferences.

### Optional cover images

Cover images are optional for posts. The homepage should not require every post to have artwork.

- When a post has a cover image, use it in the card.
- When a post has no cover image, show a consistent designed fallback rather than a broken image, empty gap, or unrelated random image.
- The fallback should share the site's warm palette and visual language. It may use a quiet texture, color field, or typographic treatment.
- Preserve consistent card dimensions and alignment whether an image is present or not.
- The same optional-image rule should be respected by the featured-post component.

## 4. About preview

- Keep the homepage introduction short and secondary to the writing.
- Use a compact horizontal composition where appropriate, with a small portrait or personal image, a short introduction (approximately 30–50 words), and a “More about me” link.
- Link to a dedicated About page for the full story.
- On mobile, stack or simplify the composition without making it visually dominant.

## 5. Responsive and accessibility expectations

- Design desktop, tablet, and mobile compositions intentionally rather than simply shrinking desktop layouts.
- Maintain readable text measures and clear hierarchy at every breakpoint.
- Ensure cards and links are keyboard accessible, have visible focus states, and expose meaningful accessible names.
- Do not rely on hover alone to communicate interactivity.
- Respect reduced-motion preferences for hover and entrance effects.
- Avoid layout shifts when optional images are absent or load late; reserve media space consistently.

## 6. Still to refine

The following remain open for the next design pass:

- exact typeface pairing and type scale;
- color palette and surface tokens;
- exact card spacing, radii, and image treatment;
- fallback artwork treatment for posts without cover images;
- desktop and mobile measurements;
- final labels and copy for section headings and links.

These are visual refinements, not reasons to reopen the agreed content model or component choices.
