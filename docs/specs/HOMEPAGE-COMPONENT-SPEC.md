# Homepage Component Specification

**Status:** Consolidated homepage milestone blueprint; agreed product direction, ready for milestone review. Layout measurements remain starting design targets to validate in implementation.

This document records the homepage component decisions for the warm, personal, journal-like visual direction. It supplements `ARCHITECTURE.md` and `DESIGN-PRINCIPLES.md`.

## 1. Homepage composition

Render the homepage sections in this order:

1. Compact introduction/hero
2. Featured post
3. Recent writing
4. Short About introduction
5. Footer

The hero should retain the handwritten introductory headline and warm supporting imagery, while staying roughly 30–40% shorter than the first oversized exploration. The introduction and the beginning of the recent-writing section should be visible within a typical desktop viewport where practical.

## 2. Global layout and spacing

Use a centered content container with a comfortable reading width and consistent side gutters.

Initial layout targets:
- **Maximum content width:** 1,160px.
- **Wide desktop gutters:** 32px.
- **Tablet gutters:** 24px.
- **Mobile gutters:** 18–20px.
- **Header height:** 76px on desktop and 60px on mobile by default. Expose independently configurable desktop and mobile height values in central site configuration. The 60px mobile value supersedes the earlier 64px starting target.
- **Section spacing:** approximately 64–80px on desktop, 48–56px on tablet, and 40–48px on mobile.
- **Card internal padding:** approximately 20–24px on desktop and 16–18px on mobile.
- **Corner radius:** restrained and consistent, approximately 10–14px for cards; smaller controls can use 8–10px.
- **Borders and shadows:** prefer a subtle warm border and little or no shadow. Avoid a floating-card look on every section.

These are design targets, not rigid pixel requirements. Tighten spacing where needed to preserve the compact first-screen composition.

## 3. Navigation

- Place the site wordmark on the left and primary navigation on the right.
- Default wordmark presentation: a restrained symbol/monogram beside the `Ibnulab` text. Expose a typed site-owner setting in central configuration to switch between `symbol-and-text` (default) and `text-only`; this is not a visitor-facing toggle.
- Default wordmark typeface: Playfair Display. Expose a typed site-owner setting in central configuration with `playfair` (default), `lora`, and `custom` options. When `custom` is selected, accept a separately configured font-family value and sensible fallback stack. This setting applies only to the wordmark; it must not change heading or body typography. This is not a visitor-facing toggle.
- Default wordmark size: approximately 24px (balanced and restrained). Expose a typed site-owner setting in central configuration so the owner can adjust the wordmark size without editing the header component. Keep this setting independent of wordmark typography and symbol/text presentation; it is not a visitor-facing control.
- Default wordmark weight: Regular (400). Expose a typed site-owner setting in central configuration so the owner can adjust the wordmark weight without editing the header component. Keep this setting independent of wordmark font family and size; it is not a visitor-facing control.
- Default gap between the wordmark symbol and text: approximately 10px. Expose a typed site-owner setting in central configuration so the owner can adjust this spacing independently of symbol asset, font family, size, and weight; it is not a visitor-facing control.
- Default wordmark symbol size: approximately 28px, paired with the 24px wordmark text. Expose a typed site-owner setting in central configuration so the owner can adjust symbol size independently of text size, symbol-to-text gap, and typography; it is not a visitor-facing control.
- Default wordmark symbol/text alignment: optically centered. Expose a typed site-owner setting in central configuration so alignment can be tuned for the final symbol artwork and typeface; it is not a visitor-facing control.
- Default wordmark color: Ink Dark (`#2F2F2F`). Use the same color for the symbol and text by default so the mark reads as one cohesive unit. Keep wordmark color configurable through central site-owner design settings; it is not a visitor-facing control.
- Apply a subtle opacity transition on wordmark hover as the default interaction feedback. Expose the hover treatment through central site-owner configuration where appropriate; respect reduced-motion preferences.
- Make the complete wordmark (symbol and text together) a single accessible link to the homepage. Provide a clear accessible name and visible keyboard-focus treatment.
- Default primary navigation typography: a clean sans-serif typeface at approximately 14px and Medium (500) weight, contrasting with the serif wordmark. Expose font family, size, and weight as typed site-owner settings in central configuration.
- Use approximately 28px spacing between primary navigation links by default. Expose link spacing as a typed site-owner setting so density can be tuned independently of typography.
- Indicate the active navigation item with a subtle color change by default, using an accessible contrast level. Keep the active-state treatment configurable through central design settings.
- Use a color transition only for navigation hover feedback by default; avoid adding an animated underline or other decorative movement. Keep hover treatment configurable where appropriate and respect reduced-motion preferences.
- Keep the symbol asset path configurable so the owner can replace the mark without editing the header component. If the symbol asset is missing or unavailable, render the text wordmark cleanly rather than showing a broken-image placeholder.
- The final symbol artwork is intentionally undecided. The current visual preference is an organic, hand-drawn mark that complements the journal-like direction; revisit and settle this during a dedicated branding pass before creating the final asset.
- Place the global search icon at the far right of the header, after the primary navigation links. Keep it visually distinct from navigation items; activating it opens the global accessible search overlay.
- Default header scroll behavior: `smart` — hide the header while scrolling down and reveal it while scrolling up. Expose a typed site-owner setting in central configuration with `smart` (default), `always` (remain visible while scrolling), and `static` (scroll away with the page) modes. This is not a visitor-facing toggle.
- Default header background behavior: `scroll` — transparent at the top of the page, becoming a solid warm background after scrolling. Expose a separate typed site-owner setting with `scroll` (default), `solid` (solid background at all times), and `translucent` (subtly translucent background at all times) modes. This is not a visitor-facing toggle and must remain independent from the header scroll-behavior setting.
- Ensure text and controls remain legible against the page content in the transparent state; use an appropriate transition when motion is allowed and respect `prefers-reduced-motion`.
- Keep behavior consistent across desktop and mobile. Do not hide the header while it contains keyboard focus or is being actively interacted with, avoid accidental hiding near the top of the page, and respect `prefers-reduced-motion` by removing or minimizing transitions.
- Default primary navigation items: Home, Writing, About, and Contact.
- Read navigation items from central site configuration. The site owner can add, remove, rename, and reorder items without changing the navigation component.
- Keep the v1 primary navigation flat and minimal; dropdowns are not part of the default scope.
- Keep the header quiet and compact; avoid a large call-to-action button or unnecessary menu items. The global search action remains available at the far right as a distinct icon control.
- Light mode is the only shipped theme in v1, so do not include a theme toggle.
- On mobile, retain the wordmark and provide an accessible menu trigger.
- Default mobile menu presentation: a full-screen overlay with a clear close control and comfortably spaced navigation links.
- Expose a typed site-owner setting in central configuration to switch the mobile menu presentation among `fullscreen` (default), `drawer` (slide-out side panel), and `dropdown` (compact panel beneath the header). This is a source-code configuration choice, not a visitor-facing toggle.
- All three presentations use the same configured navigation items and preserve keyboard operation, visible focus, Escape-to-close behavior, appropriate focus management, and an announced expanded/collapsed state.
- Indicate the current page with a restrained visual treatment, such as an underline or color change.

## 4. Hero

**Default content**
- Headline: **“Exploring ideas, making things, and figuring it out along the way.”**
- Supporting line: **“Learning as I go.”**
- One understated link: **“Explore my writing”**, pointing to the writing archive.
- Keep headline and supporting line editable as homepage content/configuration, not hard-coded in the component.

**Default composition and visual treatment**
- Use a compact desktop split layout: text on the left, cozy-workspace image on the right.
- Keep text left-aligned by default. Use Playfair Display for the main headline and selectively render **“along the way”** in Dancing Script.
- Keep the headline compact and balanced, with natural responsive wrapping rather than forced line breaks.
- Use moderate spacing between headline and supporting line, and moderate separation between the hero and featured-post section.
- Vertically center the image against the text block. Use a rounded-rectangle crop and subtle warm-toned treatment; keep the photography natural and restrained.
- The hero should establish the site's personality without dominating the first viewport. Preserve the goal of bringing featured and recent writing into view promptly.

**Image source and interaction**
- Reuse the featured post's original cover image by default; do not duplicate its asset or metadata.
- If the featured post has no cover, use a separately configured fallback hero image when supplied.
- If neither image exists, omit the media region and adapt to a balanced text-led hero. Never show a broken image or empty media slot.
- Link the hero image to the featured post when that image is present. The image link must have meaningful accessible semantics.
- Keep mobile image visibility configurable, defaulting to visible.

**Configuration and responsive behavior**
- Keep the desktop composition configurable through typed, validated site-owner settings: `split` (default), `centered`, `full-visual`, and `asymmetric`. These are owner settings, not visitor controls.
- Centered text alignment is an available site-owner alternative to the default left alignment.
- On mobile, place text before the image. Keep the image visible by default, but allow the owner to hide it through configuration if a tested layout or performance need justifies that choice.
- All composition modes share the same content and image data. Simplify or adapt modes on narrow screens rather than preserving desktop geometry at the expense of readability.
- Preserve accessible contrast, keyboard access for the CTA and image link, useful alternative text, and reduced-motion preferences.

## 5. Featured post

**Default layout:** horizontal, with the cover image on the left and editorial text on the right.

- Use one prominent featured post by default.
- Let the image occupy approximately 45–50% of the feature's width.
- Prefer a landscape image around a 4:3 ratio.
- Target a total feature height of approximately 220–280px on desktop, depending on content and image crop.
- Place a small featured label, category/date metadata, a clear serif title, and a concise one- or two-line excerpt in the text area.
- Give the feature a subtle surface distinction from the page background; keep borders, shadows, and rounding restrained.
- On narrow screens (around 720px and below), stack the image above the text and preserve a consistent media ratio.
- Source the feature from the unified post collection; do not introduce a separate project entity or workflow.

A multi-card featured presentation remains a supported alternative, selected by the site owner through central source configuration. It is not a visitor-facing toggle. Both presentation modes should consume the same post data.

## 6. Recent writing

**Default count:** three posts.

- Order Recent writing by publication date, newest first, independently of the archive's pinned-first ordering. The separate `featured` field selects the Featured post; `pinned` must not silently promote a post into the homepage's recent list.

- Use a three-column grid on wide desktop layouts (starting around 1,024px and above), two columns at medium widths (around 640–1,023px), and one column on narrow mobile layouts.
- Use a consistent gap of approximately 20–24px on desktop and 16px on mobile.
- Place the section heading on the left and a “View all writing” link on the right; allow these to wrap cleanly on small screens.
- Each card may show a cover image, title, short excerpt, and publication date; category metadata may be included where it improves scanning.
- Keep image proportions consistent across cards, using a landscape crop around 5:3 as the starting point.
- Limit titles to roughly two lines and excerpts to two or three lines to keep the grid balanced.
- Make the whole card a coherent, accessible link target and provide a restrained image-hover treatment that does not interfere with reduced-motion preferences.
- Use Playfair Display for card titles and Lora for excerpts and metadata.

### Optional cover images

Cover images are optional for posts. The homepage should not require every post to have artwork.

- When a post has a cover image, use it in the card.
- When a post has no cover image, show a consistent designed fallback rather than a broken image, empty gap, or unrelated random image.
- The fallback should share the site's warm palette and visual language. It may use a quiet texture, color field, or typographic treatment.
- Preserve consistent card dimensions and alignment whether an image is present or not.
- The same optional-image rule should be respected by the featured-post component.

## 7. About preview and footer

About preview:
- Keep the homepage introduction short and secondary to the writing.
- Use a compact horizontal composition where appropriate, with a small portrait or personal image, a short introduction (approximately 30–50 words), and a “More about me” link.
- Link to a dedicated About page for the full story.
- On mobile, stack or simplify the composition without making it visually dominant.

Footer:
- Keep it quiet and compact.
- Include a short sign-off and a small set of relevant social/contact links.
- Avoid repeating the full primary navigation if it adds clutter.

## 8. Initial typography and color direction

The selected first visual-system option is the working baseline:

Typography:
- **Playfair Display** for headings, editorial titles, and prominent section headings.
- **Lora** for body copy, excerpts, and longer reading.
- **Dancing Script** for selective handwritten accents, especially the homepage hero.
- Keep the script face decorative and limited; it should not be used for long text or essential interface labels.

Color tokens:
- Paper Beige: `#F8F5ED` — primary page background.
- Warm Cream: `#F5EFE6` — cards and raised surfaces.
- Ink Dark: `#2F2F2F` — primary text.
- Sage Green: `#6B8F5B` — restrained accent and interactive emphasis.
- Earth Brown: `#8B6F4E` — secondary warm accent.

Treat these as initial design tokens, not immutable values. Check text contrast and tune the palette during implementation. Use paper texture and decorative imagery sparingly so that they do not reduce readability or page performance.

## 9. Responsive behavior

Use these initial breakpoint ranges as a guide; adjust them to the content rather than forcing the design to fit arbitrary device labels.

- **Wide desktop (1,024px and above):** full horizontal navigation; two-part hero; horizontal featured post; three recent-post columns; horizontal About preview.
- **Tablet (640–1,023px):** compact navigation as space requires; hero remains side-by-side only when text and image have enough room; two recent-post columns; featured post may stack near the lower end of this range.
- **Mobile (below 640px):** compact header with accessible menu; hero stacks text then image; featured post stacks image then text; recent posts use one column; About preview stacks or simplifies; footer links wrap without horizontal scrolling.

At all widths:
- Prevent horizontal overflow.
- Preserve readable text measures and clear hierarchy.
- Keep touch targets comfortably sized.
- Let long titles and navigation labels wrap or adapt without clipping.
- Reserve image dimensions to prevent layout shifts.

## 10. Accessibility expectations

- Ensure cards and links are keyboard accessible, have visible focus states, and expose meaningful accessible names.
- Do not rely on hover alone to communicate interactivity.
- Respect reduced-motion preferences for hover and entrance effects.
- Ensure color choices meet accessible contrast requirements, especially for muted text and accent-colored links.
- Provide useful alternative text for meaningful images; use empty alternative text for purely decorative imagery.
- Make the mobile navigation operable by keyboard and assistive technology, with a clear expanded/collapsed state.

## 11. Still to refine

The following remain open for the next design pass:

- exact type scale and font loading strategy;
- final wordmark symbol design (current preference: organic/hand-drawn; revisit during the branding pass);
- fallback artwork treatment for posts without cover images;
- exact card image crop and border treatment;
- final labels and copy for section headings, navigation, and links;

These are visual refinements, not reasons to reopen the agreed content model or component choices.


## 12. Header proportions and search affordance

- Vertically center the wordmark, primary navigation, and search control within the header.
- Default horizontal header padding: 32px on desktop and 20px on mobile.
- Use flexible remaining space between the wordmark and the navigation/search group; do not enforce a fixed wordmark-to-navigation gap.
- Render the search icon at 20px using a simple outline style.
- Expose vertical alignment, desktop/mobile horizontal padding, search icon size, and search icon style as independently configurable site-owner settings.
- Preserve the established responsive navigation behavior and accessible search-overlay interaction.


## 13. Header content alignment and scroll feedback

- Vertically center the primary navigation relative to the wordmark.
- Constrain the header's inner content to the shared 1,160px site content maximum width.
- Use a 28px gap between the final navigation item and the search control.
- On scroll, the header changes background only by default; do not add a shadow or bottom border.
- Use a 140ms transition for header scroll-state changes by default. Make the duration configurable, with presets of 100ms, 140ms, 180ms, 220ms, and 300ms.
- Keep these settings independent from header height, horizontal padding, sticky behavior, background mode, and search icon appearance/size.


## 14. Mobile header composition

- Keep the complete symbol-and-text wordmark visible on mobile by default.
- Use a simple hamburger icon as the mobile menu trigger.
- Keep the search icon visible in the header on mobile, outside the menu overlay.
- Set the mobile header height to 60px by default and horizontal padding to 20px.
- Retain the full-screen overlay as the default mobile navigation presentation.
- Expose mobile wordmark presentation, menu-control appearance, search placement, header height, and horizontal padding as site-owner configuration where applicable.
- Ensure the menu trigger and search control remain independently keyboard-accessible, have clear accessible names, and provide comfortable touch targets within the compact header.


## 15. Mobile navigation overlay presentation

- The full-screen mobile navigation overlay slides down from the top by default.
- Use a solid Paper Beige background, color #F8F5ED.
- Left-align navigation items with 32px vertical spacing.
- Do not duplicate search inside the menu; search remains available in the persistent mobile header.
- Make animation style, animation duration, and item spacing configurable through site-owner settings.
- Respect reduced-motion preferences and ensure opening/closing remains understandable without animation.
- Preserve keyboard operation, focus management, an accessible expanded state, and clear focus indication.


## 16. Mobile navigation typography and controls

- Use 22px Medium (500) typography for mobile navigation items by default.
- Indicate the active page with Sage Green text; do not add an underline or decorative dot by default.
- Replace the hamburger menu trigger with an X close icon in the same header position while the menu is open.
- Keep the menu focused on navigation; do not add a separate footer or social-link block.
- Expose navigation font size, weight, and active-state styling through site-owner configuration.
- Give the close control an accessible name such as "Close menu" and preserve focus management when opening and closing the overlay.


## 17. Desktop navigation behavior

- Keep desktop navigation visible inline; do not collapse it into a hamburger at wider breakpoints.
- Use Sage Green text for the active navigation item.
- Use a color-only transition for hover feedback, without an underline animation or opacity effect by default.
- Make the full padded navigation-item area clickable, not just the text; preserve comfortable pointer and keyboard interaction.
- Set desktop navigation item spacing to 28px.
- Expose visual styling and spacing through site-owner configuration where useful, while retaining inline desktop navigation as the default behavior.


## 18. Configurable hero composition

- Default desktop composition: introductory text on the left and one calm, warm image on the right.
- Expose the desktop hero composition through a typed, validated site-owner source-configuration setting, not a visitor-facing toggle.
- Supported composition values should include `split` (default; text left, image right), `centered` (centered text-only treatment), `full-visual` (full-width visual with carefully legible text treatment), and `asymmetric` (editorial asymmetric arrangement).
- All modes use the same headline, supporting copy, and optional image data; selecting a mode changes presentation, not content structure.
- The hero image is optional. If no image is configured, use an intentional text-only presentation and avoid reserving a broken or empty image area.
- Preserve the compact hero intent and responsive behavior. On mobile, stack text before any image and adapt or simplify compositions that do not translate naturally to a narrow viewport.
- Validate every supported mode for readability, contrast, keyboard/accessibility, and layout stability. This is a site-owner setting, not a visitor-facing control.


## 19. Hero image and supporting copy details

- Vertically center the hero image against the complete text block by default.
- Use a rounded-rectangle image crop by default, with a restrained corner radius consistent with the site's card language.
- Apply a subtle warm-toned image treatment by default. Keep photography natural; avoid heavy filters or overlays that obscure image detail.
- Keep image vertical alignment, corner radius/shape treatment, and warmth treatment configurable through typed site-owner settings where practical.
- Make the supporting sentence configurable as homepage content. Use a concise, single-line tagline as the default rather than hard-coding the copy into the component.
- Keep the image optional. When absent, adapt spacing and text width so the hero remains intentional and balanced.
- Preserve readable contrast, useful alternative text for meaningful imagery, and responsive stacking with text before the image on mobile.


## 20. Hero image source and visual direction

- Use a cozy-workspace visual direction by default: warm, natural workspace photography with details such as a desk, journal, books, coffee, and soft daylight.
- By default, use the original cover image belonging to the featured post as the homepage hero image. Reuse the existing post cover asset rather than maintaining a duplicate hero image.
- If the featured post has no cover image, use a separately configurable site-owner fallback hero image when supplied.
- If neither source is available, omit the image region and let the hero adapt into an intentional text-led layout; do not render a broken image or empty media slot.
- Keep the image-source strategy and fallback asset configurable through typed, validated site-owner settings where practical. These are source configuration values, not visitor-facing controls.
- Use the existing image presentation defaults: vertically centered against the hero text, rounded-rectangle crop, and subtle warm-toned treatment.
- Preserve meaningful alternative text, responsive image sizing, and mobile stacking with text before the image.
- The selected image source must not alter the featured post's own cover metadata or duplicate its content record.


## Homepage hero headline

Use **“Exploring ideas, making things, and figuring it out along the way.”** as the default hero headline. Treat it as editable homepage content/configuration, separate from the hero component and its visual composition. Keep the wording consistent across the supported hero layouts. The phrase should retain its conversational, self-directed-learning character; it is intended to sound like an honest personal introduction, not a promotional tagline.


## Homepage hero headline typography

Render the default hero headline primarily in **Playfair Display**, with **“along the way”** selectively highlighted in **Dancing Script**. Use the script face as a restrained handwritten accent, not for the entire heading. Preserve clear reading order and legibility across desktop and mobile; keep the typography treatment independent of the hero composition setting.


## Homepage hero headline scale

Use a compact, balanced headline scale: prominent enough to anchor the introduction, but restrained enough to preserve the compact hero and bring featured/recent writing into view sooner. Allow natural responsive line wrapping; do not hard-code desktop line breaks for mobile. Preserve legibility and the Playfair Display/Dancing Script hierarchy at all supported widths.


## Homepage hero text alignment

Left-align the hero introduction by default in the split text-left/image-right composition. Expose a typed, validated site-owner setting for `left` (default) or `center` alignment. This changes text presentation only; all supported alignments use the same headline, supporting copy, and image data. Keep the setting independent of hero composition and responsive layout behavior.


## Homepage hero supporting-copy tone

Use a minimal, understated supporting line beneath the homepage hero headline. The headline remains the primary message; supporting copy should be short, quiet, and non-competing rather than a second explanatory sentence. Keep the wording editable as homepage content/configuration, and allow it to be refined independently of the hero component. A supporting line may be omitted if the final content review shows it is unnecessary.


## Homepage hero supporting line and spacing

Use **“Learning as I go.”** as the default supporting line beneath the hero headline. Keep this wording editable through homepage content/configuration rather than hard-coding it in the component. Maintain a minimal, understated tone. Use moderate vertical spacing between the headline and supporting line so they read as one introduction without feeling crowded. Use moderate separation between the hero and featured-post section so the sections remain distinct while featured content appears within the initial browsing flow. Treat both spacing values as design settings/tokens that can be tuned during responsive implementation.


## Homepage hero action and responsive image behavior

- Include one subtle primary hero link labeled **“Explore my writing”** that navigates to the writing archive. Keep it visually secondary to the headline and consistent with the warm editorial design; do not add a second hero CTA by default.
- When the hero image is sourced from the featured post, make the image a link to that featured post. Preserve meaningful accessible link text/semantics and do not make a missing image region clickable.
- On mobile, show the hero image by default after the text. Expose image visibility as a typed, validated site-owner setting so it can be hidden when a specific layout or performance need justifies it.
- Routine presentation details should follow the established design system without requiring individual user approval; reserve review questions for meaningful experience or product decisions.


## Homepage milestone baseline

This section is the consolidated reference for the agreed v1 homepage experience. If an earlier exploratory note in this document conflicts with this baseline, follow this consolidated baseline and the latest accepted decision log entry.

**Page structure**
1. Global site header and navigation.
2. Compact personal hero.
3. One prominent featured post by default.
4. Three recent-writing cards.
5. A short About introduction linking to the full About page.
6. Quiet footer with a small set of relevant contact/social links.

**Editorial visual system**
- Warm, personal, journal-like direction with Paper Beige background, Warm Cream surfaces, Ink Dark text, Sage Green interactive accent, and restrained Earth Brown details.
- Playfair Display for headings/editorial titles, Lora for body and longer reading, Dancing Script only for selective handwritten accents.
- A centered content container capped around 1,160px, responsive gutters, restrained corner radii, subtle borders, and little or no shadow.
- Light mode only in v1. Semantic tokens should leave room for a future dark theme without shipping a theme switcher now.

**Content behavior**
- The featured item comes from the unified post collection and uses the separate `featured` metadata. The default presentation is one horizontal editorial feature with image left and text right; a multi-card mode remains an owner-configurable alternative.
- Recent writing displays the three newest eligible published posts, using the agreed publication-date ordering and consistent image fallbacks for posts without covers.
- About preview remains brief and secondary; the full story lives on the dedicated About page.
- All post imagery is optional. Missing imagery must produce a designed fallback, never a broken image or accidental layout gap.

**Navigation and usability**
- Default navigation: Home, Writing, About, Contact; search remains a distinct icon at the far right and opens the accessible search overlay.
- Desktop navigation stays inline. Mobile uses the full-screen navigation overlay, with the wordmark and search remaining in the compact header.
- Preserve keyboard operation, visible focus, meaningful image alternatives, sufficient contrast, reduced-motion support, stable image dimensions, and no horizontal overflow.

**Implementation posture**
- Treat dimensions and spacing as responsive starting values, not rigid pixel contracts.
- Routine visual details should be resolved in implementation using this blueprint and the shared design tokens. Reopen decisions only when testing reveals a meaningful usability, accessibility, performance, or visual problem.
