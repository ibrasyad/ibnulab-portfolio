# Decision Log

Record decisions here as they are made. Update status when a proposal is confirmed, changed, or rejected.

## Confirmed

| ID | Decision | Reason |
|---|---|---|
| D-001 | The project's primary scope is a website template. | The user wants to own and control their template rather than depend on another template developer. |
| D-002 | The primary motivation is control. | Ownership of source, design, maintenance, and release decisions is the central goal. |
| D-003 | The project should be independent from Ibnulab Studio. | Keep the template and CMS as separate projects with optional integration. |
| D-004 | v1 targets a content-focused personal website combining portfolio and publishing needs. | The initial use case is the owner's own website, while keeping the foundation adaptable for other creators later. |
| D-005 | The content model is post-first: projects, case studies, notes, and articles are all posts. | The owner does not currently need a distinct project entity or workflow; portfolio presentation can emerge from featured/pinned posts. |
| D-006 | Posts may be highlighted through metadata such as featured or pinned rather than a separate project content type. | This keeps publishing and detail-page behavior simple while allowing different homepage and listing presentations. |
| D-007 | The leading visual direction is a warm, personal, journal-like design, with a compact homepage hero. | The handwritten introduction, warm paper-like surfaces, and calm imagery feel right for Ibnulab; reducing hero height keeps recent content visible sooner. |
| D-008 | Post detail headers default to centered editorial alignment, with left alignment available through source configuration. | Both treatments are appealing; a site-owner setting preserves flexibility without exposing a visitor-facing toggle. |
| D-009 | The website remains independent of Ibnulab Studio; any Studio integration uses an explicit adapter and is optional. | Studio currently targets Shirone's repository, schema, assets, and publishing workflow. The new site must remain usable without Studio. |
| D-010 | The core content model remains post-first; Series may be an optional collection, while Moments are a separate optional short-form collection. | Ordered long-form groupings and short-form updates are useful extensions, but neither should complicate the core post workflow or become a v1 commitment without further scope review. |
| D-011 | The new site's portable post contract should adopt useful Studio/Shirone metadata while deferring specialized fields without a demonstrated use case. | Preserve practical publishing capabilities and importability without inheriting every legacy or platform-specific behavior. |
| D-012 | Astro is the chosen framework for the website template. | Astro's content-first, static-first architecture fits a publishing-focused site while allowing small interactive components without making the whole site a client-side application. |
| D-013 | Use plain CSS with Astro's scoped component styles, supported by centralized design tokens for future theme flexibility. | This keeps the custom editorial design flexible and dependency-light, while Astro already provides component-level style scoping. Centralized semantic tokens make future themes possible without requiring a theme switcher in v1. |
| D-014 | featured and pinned are separate optional Boolean post fields. | Featured controls homepage prominence; pinned controls priority in relevant listings. Keeping them independent allows a post to use either or both behaviors. |
| D-015 | Post URLs are derived from post filenames; no separate slug frontmatter field is required in v1. | Filename-derived URLs reduce duplicate metadata and keep the writing workflow predictable. Custom permalink overrides are deferred until a concrete need appears. |
| D-016 | Each post may have one optional category and multiple optional tags. | Category provides broad classification; tags provide more granular, multi-valued discovery and filtering. |
| D-017 | Markdown is the default post format, with MDX available as an optional extension. | Markdown keeps everyday writing simple and broadly compatible; MDX remains available for posts that genuinely need custom components or richer embedded content. |
| D-018 | Use strict content validation with sensible defaults for optional fields. | Catch malformed or incomplete published content at build time while keeping optional metadata optional and allowing drafts to omit publication dates. |
| D-019 | Validate known frontmatter fields strictly, while preserving unknown fields and warning about them. | Catch typos and keep the site's contract predictable without discarding metadata that may be used by future CMS integrations or extensions. |
| D-020 | Reject posts whose updatedDate is earlier than pubDate. | Date-only publication and update metadata should remain chronologically consistent; an update cannot predate the original publication. |
| D-021 | Draft posts are available in local development but excluded from all production output in v1. | Prevent accidental publication of unfinished content and keep production listings, feeds, and recommendations limited to published posts; a dedicated preview workflow can be added later. |
| D-022 | Sort posts by publication date, newest first; updatedDate does not affect ordering. | Publication chronology is the most predictable default for a personal publishing site, while update metadata can still be displayed without causing older posts to jump in listings. |
| D-023 | The writing archive uses pagination, with a configurable page size defaulting to 10 posts per page. | Pagination keeps the archive manageable as the post collection grows; a configurable page size allows the site owner to tune density without changing the content model. |
| D-024 | Provide both dedicated category/tag archive pages and category/tag filters on the main writing archive. | Dedicated URLs support direct linking and focused browsing, while archive filters let visitors narrow the full collection without leaving the writing page. |
| D-025 | Provide simple client-side keyword search using a build-generated static index, opened through a search icon in the global navigation. | A navigation-level overlay makes search available from anywhere without leaving the current page, while keeping discovery lightweight and independent of a server or third-party search service. |
| D-026 | Use hybrid related-post selection: automatically recommend posts by shared category/tags by default, with an optional per-post manual override. | Automatic recommendations work without extra author effort, while explicit curation gives the author control for posts where editorial context matters. |
| D-027 | Provide previous/next post navigation chronologically by publication date, without per-post overrides. | Chronological navigation is predictable, consistent with the site's default ordering, and requires no additional content metadata or author maintenance. |
| D-028 | Use a hybrid table of contents: automatically show it on longer posts, with an optional per-post override to force it on or off. | Readers get navigation when an article benefits from it without adding unnecessary UI to short posts; authors retain control when the automatic choice is not appropriate. |
| D-029 | Show estimated reading time on post pages by default, with a site-wide configuration option to disable it. | Reading time helps visitors judge the commitment of an article, while a central setting lets the site owner keep the article header minimal if preferred; the estimate is derived from content rather than maintained as post metadata. |
| D-030 | Ship light mode only in v1, but make the design-token system ready for a future dark theme. | The warm journal-like light theme remains the focused visual identity for the first release; semantic theme tokens make a later dark theme possible without adding a second theme's design and testing workload now. |
| D-031 | Use a minimal, flat primary navigation with configurable items; default to Home, Writing, About, and Contact. | A clean header suits the editorial design, while central configuration lets the site owner add, remove, rename, or reorder links without modifying the navigation component. Dropdown navigation is not part of the default v1 scope. |
| D-032 | Place the global search icon at the far right of the header, after the primary navigation links. | This keeps search consistently accessible while preserving a clear separation between site navigation and the search action. Activating it opens the agreed accessible search overlay. |
| D-033 | Use a full-screen overlay as the default mobile navigation presentation, with a site-owner configuration option for drawer or dropdown presentation. | The full-screen treatment gives the small navigation set room to breathe on mobile, while a central setting preserves flexibility without exposing a visitor-facing style toggle. All presentations share the same navigation data and accessible interaction requirements. |
| D-034 | Use smart sticky header behavior by default, with a site-owner configuration option for always-visible or static behavior. | Hiding the header while scrolling down and revealing it while scrolling up preserves access to navigation without permanently consuming viewport space. A central setting allows the owner to choose `smart`, `always`, or `static` without changing the header component. Respect reduced-motion preferences in every mode. |
| D-035 | Use a transparent-at-top header that becomes solid after scrolling by default, with site-owner configuration options for always-solid or always-translucent backgrounds. | The transparent initial state blends the header into the homepage introduction, while the solid scrolled state preserves legibility. A separate `scroll`, `solid`, or `translucent` setting keeps background treatment independent from sticky-header behavior. Respect reduced-motion preferences. |
| D-036 | Use a comfortable header height by default, with independently configurable desktop and mobile dimensions. | A 76px desktop header and 64px mobile header provide comfortable room for the wordmark and controls without overpowering the compact editorial layout. Central configuration lets the owner tune either dimension later without modifying the header component. |
| D-037 | Use a symbol-plus-text wordmark by default, with a site-owner configuration toggle for text-only presentation and a replaceable symbol asset. | A restrained symbol adds a recognizable brand mark while keeping the header editorial and personal. Central configuration allows the owner to switch presentation or replace the symbol without changing header component code; the text remains a reliable fallback if the asset is unavailable. |
| D-038 | Defer the final wordmark symbol design to a later branding pass; an organic, hand-drawn mark is the current preference, not a final commitment. | This preserves the chosen warm, journal-like direction without prematurely locking the identity before visual exploration. Revisit and settle the symbol before creating the final logo asset. |
| D-039 | Use Playfair Display as the default wordmark font, with configurable Lora and custom-font alternatives. | Playfair Display keeps the wordmark consistent with the editorial heading system, while central configuration allows a softer Lora treatment or a separately specified custom font without changing heading or body typography. |
| D-040 | Use a balanced 24px wordmark size by default, with a configurable site-owner setting. | The default gives the wordmark a clear but restrained presence in the compact header; central configuration lets the owner tune its size independently of the wordmark font and symbol/text presentation. |
| D-041 | Use Regular wordmark weight by default, with a configurable site-owner setting. | Regular preserves the light editorial character of the chosen serif wordmark; central configuration lets the owner adjust weight independently of font family and size. |
| D-042 | Use 10px spacing between the wordmark symbol and text by default, with a configurable site-owner setting. | Balanced spacing keeps the symbol and name visually connected while giving each enough room; central configuration allows independent adjustment without changing the wordmark asset or typography. |
| D-043 | Use a 28px wordmark symbol by default alongside the 24px text, with an independently configurable site-owner setting. | A slightly larger symbol gives the organic mark more identity while keeping the overall header balanced; central configuration allows the owner to tune symbol size independently of text size and spacing. |
| D-044 | Optically center the wordmark symbol and text by default, with a configurable site-owner alignment setting. | Optical alignment accounts for the visual shape and weight of the organic symbol rather than relying only on mathematical centers; central configuration allows later tuning for the final logo artwork and typeface. |
| D-045 | Use Ink Dark for the wordmark, match the symbol color to the text, apply a subtle opacity hover transition, and make the entire wordmark link to the homepage by default. | A single restrained color keeps the identity cohesive; matching the symbol and text avoids unnecessary visual noise; a subtle hover state provides feedback without distraction; linking the complete wordmark gives visitors a predictable route home. Color and hover treatment remain configurable through site-owner settings where appropriate. |
| D-046 | Use sans-serif navigation typography at 14px and Medium (500), 28px spacing between links, a subtle color-change active indicator, and color-transition-only hover feedback by default. | Sans-serif navigation contrasts cleanly with the serif wordmark; the selected size, weight, and spacing balance readability with a compact header; a restrained active color and simple hover transition provide clear feedback without decorative clutter. Navigation typography, spacing, and interaction styling should be independently configurable through site-owner settings where useful. |

| D-055 | Use the featured post's original cover image as the default homepage hero image, with a cozy-workspace visual direction and configurable fallback behavior. | Reusing the featured post's cover keeps the homepage introduction editorially connected to the content and avoids maintaining duplicate imagery; a separate fallback preserves a deliberate appearance when the featured post has no cover. |
| D-056 | Use “Exploring ideas, making things, and figuring it out along the way.” as the default homepage hero headline, with the wording configurable as site content. | The phrase reflects the owner's lifelong self-directed, learn-by-doing approach (“otodidak”) and gives the site a personal, authentic voice without turning the introduction into a promotional slogan. |
| D-057 | Use Playfair Display for the homepage hero headline, with “along the way” highlighted in Dancing Script. | The editorial serif keeps the headline readable and cohesive with the site's typography, while a selective handwritten accent gives the personally meaningful phrase warmth and character without making the whole heading difficult to read. |
| D-058 | Use a compact, balanced hero headline size, with responsive line wrapping. | This keeps the introduction prominent but controlled, preserving the compact hero and allowing visitors to reach featured and recent writing sooner. |
| D-059 | Left-align homepage hero text by default, with center alignment available through site-owner configuration. | Left alignment supports the split hero's natural editorial reading flow, while a configuration option preserves the softer centered treatment without changing shared hero content. |
| D-060 | Keep homepage hero supporting copy minimal and understated; the headline should carry most of the introduction. | A short, quiet supporting line avoids competing with the personal headline and preserves the compact, editorial feel of the homepage. |
| D-053 | Use a text-left/image-right homepage hero by default, with the composition configurable by the site owner. | The balanced editorial layout supports the warm journal-like identity, while a source setting preserves the ability to try centered text-only, full-width visual, or asymmetric compositions later without rewriting the homepage. |

## Working assumptions to validate

| ID | Proposal | Status |
|---|---|---|
| A-001 | “Hybrid” means an opinionated, ready-to-use base combined with modular components/layouts and configuration for common customization. | Accepted |
| A-002 | Static-first delivery is preferred, with client-side code added only for necessary interactions. | Open |
| A-003 | The first release targets one content-focused website use case rather than every possible site category. | Confirmed by D-004 |

## Explicitly not decided

- Project name and branding. The final wordmark symbol design is deferred; revisit the current organic/hand-drawn preference during the branding pass before finalizing logo assets.
- Framework and language versions.
- Final validation details and any additional optional post fields beyond the confirmed `toc` override.
- Whether Series and Moments ship in v1.
- Whether to ship one template or multiple visual presets.
- License and distribution model.
- Deployment provider and hosting architecture.
- Whether a visual configuration UI is ever needed.
- Whether Studio integration is needed at launch and its final publishing contract.

## Decision record template

For future decisions, use:

### D-XXX — Short decision title
- **Date:**
- **Status:** Proposed / Accepted / Superseded
- **Context:** What problem are we solving?
- **Decision:** What did we choose?
- **Alternatives:** What else did we consider?
- **Consequences:** What becomes easier or harder?
- **Revisit when:** What evidence would justify changing this?


### D-047 — Header alignment, spacing, and search icon
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Establish consistent header proportions and a restrained search affordance across desktop and mobile.
- **Decision:**
  - Vertically center the header contents.
  - Use 32px horizontal header padding on desktop and 20px on mobile.
  - Let flexible remaining space separate the wordmark from the navigation/search group rather than imposing a fixed gap.
  - Use a 20px search icon with a simple outline appearance.
  - Keep each value independently configurable through site-owner configuration.
- **Alternatives:** Slightly above/below-center alignment; narrower or wider horizontal padding; fixed 48px or 64px wordmark/navigation gaps; 18px or 22px search icon; heavier or filled icon treatment.
- **Consequences:** The header has balanced vertical alignment, comfortable but controlled edge spacing, and a layout that adapts naturally to different wordmark and navigation lengths. The search affordance remains visually light and consistent with the minimal navigation.
- **Revisit when:** Responsive testing or final branding/icon design shows a clear usability or visual reason to adjust these defaults.


### D-048 — Header content width, navigation alignment, and scroll transition
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Refine the shared header's alignment, content measure, search spacing, and scrolling feedback.
- **Decision:**
  - Vertically center the primary navigation relative to the wordmark.
  - Constrain the header's inner content to the same 1,160px maximum width as the main site content.
  - Set the gap between the final navigation item and the search icon to 28px.
  - After scrolling, change the header background without adding a shadow or bottom border by default.
  - Use a 140ms transition duration by default for header scroll-state changes. Expose the duration as a site-owner setting, with 100ms, 140ms, 180ms, 220ms, and 300ms as the supported preset values.
- **Alternatives:** Slightly offset navigation alignment; a 1,280px or full-width header; 20px or 36px search spacing; subtle shadow or bottom border; instant or longer transitions.
- **Consequences:** The header aligns with the site's editorial content grid, keeps the search affordance distinct without excessive separation, and changes state quickly but smoothly. Owners can tune transition timing without changing component implementation.
- **Revisit when:** Responsive and motion testing, accessibility review, or final visual QA demonstrates a clear improvement from different defaults.


### D-049 — Mobile header composition and dimensions
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Define a compact mobile header that preserves the site's identity while keeping navigation and search easy to discover.
- **Decision:**
  - Keep the wordmark symbol and text visible together on mobile by default.
  - Use a simple hamburger icon for the mobile menu control.
  - Keep the search icon visible directly in the mobile header rather than moving it into the menu.
  - Set mobile header height to 60px by default, replacing the earlier 64px provisional default.
  - Set mobile horizontal header padding to 20px.
  - Preserve the full-screen overlay as the default mobile navigation presentation.
  - Keep mobile wordmark presentation, menu-control style, search placement, header height, and horizontal padding configurable through site-owner settings where applicable.
- **Alternatives:** Symbol-only or configurable wordmark presentation; menu icon with text or text-only control; search inside the menu or configurable placement; 64px or 68px header height; 16px or 24px horizontal padding.
- **Consequences:** The mobile header remains compact without hiding the brand, and both navigation and search remain immediately discoverable. The 60px height gives the content more vertical room while retaining comfortable controls.
- **Revisit when:** Device testing, accessibility review, or final wordmark proportions show that the compact layout needs adjustment.


### D-050 — Mobile navigation overlay presentation
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Define the visual presentation and motion of the full-screen mobile navigation overlay.
- **Decision:**
  - Animate the full-screen menu sliding down from the top by default.
  - Use a solid Paper Beige background, color #F8F5ED.
  - Left-align navigation items.
  - Use 32px vertical spacing between navigation items.
  - Keep search in the persistent mobile header; do not add a duplicate search item inside the menu.
  - Keep animation style, duration, and navigation-item spacing configurable through site-owner settings where applicable.
  - Respect reduced-motion preferences by suppressing or minimizing the opening/closing animation.
- **Alternatives:** Fade or slide from the right; translucent or Warm Cream background; centered or larger left-aligned navigation; 24px or 40px item spacing; duplicate or menu-only search.
- **Consequences:** The overlay feels like a natural extension of the paper-toned site, remains easy to scan, and avoids duplicating a search action already available in the header.
- **Revisit when:** Mobile usability testing, accessibility review, or visual QA indicates that another presentation is clearer or more comfortable.


### D-051 — Mobile navigation typography and controls
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Complete the mobile navigation overlay's typographic hierarchy and interaction controls.
- **Decision:**
  - Set mobile navigation item text to 22px with Medium (500) font weight by default.
  - Indicate the active page using Sage Green text.
  - When the menu is open, replace the hamburger control with an X close icon in the same header position.
  - Do not add a separate footer or social-link area to the mobile menu.
  - Keep navigation typography and active-state styling configurable through site-owner settings.
- **Alternatives:** 20px or 24px text; Regular or Semibold weight; underline or decorative-dot active indicator; close icon with text or text-only close control; social-link or copyright footer.
- **Consequences:** The menu has clear, readable navigation hierarchy and an obvious close action without adding competing content. Active state remains visible without extra decoration.
- **Revisit when:** Mobile usability, accessibility, or visual testing identifies a clearer typographic or interaction treatment.


### D-052 — Desktop navigation behavior and interaction
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Finalize desktop navigation's active state, hover feedback, click targets, spacing, and responsive presentation.
- **Decision:**
  - Indicate the active desktop navigation item with Sage Green text.
  - Use color transition only for hover feedback; do not add an underline animation or opacity effect by default.
  - Give each navigation item a comfortable padded click/tap area rather than making only the text clickable.
  - Set desktop navigation item spacing to 28px.
  - Keep desktop navigation visible inline; do not collapse it into a hamburger at wider breakpoints.
  - Keep visual styling and spacing configurable through site-owner settings where useful, while preserving the inline desktop navigation behavior.
- **Alternatives:** Underline or dot active indicators; animated underline or opacity hover effects; text-only or full-header-height click targets; 24px or 32px spacing; breakpoint-based collapse.
- **Consequences:** Desktop navigation remains calm and predictable, with clear active-page feedback and forgiving interaction targets. The inline layout avoids introducing an unnecessary menu interaction on desktop.
- **Revisit when:** Responsive testing with real navigation labels or accessibility review demonstrates a concrete need to change the layout.


### D-053 — Configurable homepage hero composition
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Choose a homepage introduction layout that feels personal and editorial while preserving room to evolve the visual presentation.
- **Decision:**
  - Default to a two-part desktop hero with introductory text on the left and one calm, warm image on the right.
  - Expose the hero composition as a typed, validated site-owner source-configuration setting; it is not a visitor-facing toggle.
  - Support the agreed default plus centered text-only, full-width visual, and asymmetric editorial alternatives where practical.
  - Keep hero content and presentation separate so changing the composition does not require changing the homepage content model.
  - Treat the hero image as optional; when omitted, use a deliberate text-only/fallback presentation rather than a broken or empty image region.
  - On mobile, preserve a readable stacked layout with text before imagery, regardless of the selected desktop composition where a meaningful mobile adaptation exists.
- **Alternatives:** Hard-code the two-part layout; expose only a text-only alternative; use a full-width visual as the default.
- **Consequences:** The homepage has a clear, balanced default while retaining controlled visual flexibility. Additional layout modes add some responsive implementation and QA work, so each mode should reuse the same content and be validated rather than becoming an unrestricted layout builder.
- **Revisit when:** Responsive implementation or visual testing shows that an alternative is difficult to support accessibly or does not work with real hero content.


### D-054 — Homepage hero image and supporting-copy treatment
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Refine the default split hero so its image and supporting copy feel cohesive with the warm, personal journal-like direction.
- **Decision:**
  - Vertically center the hero image relative to the text block by default.
  - Use a rounded-rectangle image shape by default.
  - Apply a subtle warm-toned treatment to the image by default; keep it natural and restrained rather than heavily filtered.
  - Make the supporting copy configurable by the site owner, with a concise one-line tagline as the default.
  - Keep image alignment, corner treatment, and image treatment adjustable through typed site-owner configuration where practical; these are not visitor-facing controls.
  - Preserve the optional-image behavior and ensure the layout remains balanced when no hero image is supplied.
- **Alternatives:** Top-align or offset the image; use irregular or nearly square image edges; use unfiltered photography or a visible paper texture; use fixed supporting copy.
- **Consequences:** The hero feels balanced and gently art-directed without competing with the handwritten headline. Configurable copy and restrained image styling allow future adjustments without changing the hero's content structure.
- **Revisit when:** Real imagery, responsive testing, or accessibility/contrast review shows that a different crop, treatment, or alignment is clearer.


### D-055 — Homepage hero image source and visual direction
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Choose an image direction for the right side of the split homepage hero and define how its image relates to published content.
- **Decision:**
  - Use a cozy-workspace visual direction by default: a warm, natural desk or creative workspace with details such as a journal, books, coffee, and soft daylight.
  - By default, source the homepage hero image from the original cover image of the featured post. Reuse the post's existing cover asset; do not require a duplicate hero upload.
  - If the featured post has no cover image, use a separately configurable site-owner fallback hero image when one is provided.
  - If neither the featured post cover nor a fallback image is available, omit the image area and adapt the hero as an intentional text-led presentation; never show a broken or empty media slot.
  - Keep the image-source behavior and fallback asset in typed, validated site-owner configuration where practical. They are source settings, not visitor-facing controls.
  - Preserve the established crop, rounded-rectangle shape, subtle warm treatment, vertical centering, meaningful alt text, and mobile stacking behavior.
- **Alternatives:** Maintain a dedicated hero image independent of post content; use a fixed stock/workspace image; use a nature, lifestyle, or abstract visual direction.
- **Consequences:** The hero remains naturally connected to the featured writing and avoids duplicate image maintenance. A fallback allows the site owner to retain a consistent visual composition when the featured post has no cover. The default visual direction reinforces the warm, personal journal-like identity.
- **Revisit when:** Real content and image testing shows that featured-post covers are too inconsistent for the hero, or a dedicated hero asset provides a clear editorial improvement.


### D-056 — Homepage hero headline
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Choose an introductory headline that feels genuinely representative of the site owner and the spirit behind the personal website.
- **Decision:** Use **“Exploring ideas, making things, and figuring it out along the way.”** as the default homepage hero headline. Keep the headline editable as homepage content/configuration rather than hard-coding it into the hero component.
- **Reasoning:** “Figuring it out along the way” is an authentic expression of the owner's lifelong self-directed, learn-by-doing approach — the spirit of *otodidak*. It communicates curiosity, experimentation, making, and ongoing learning without sounding like a personal-brand pitch.
- **Alternatives:** “Thoughts, creations, and little discoveries along the way”; “A collection of things I make, learn, and find interesting”; “A little space for the things I think, make, and discover.”
- **Consequences:** The homepage introduction has a clear, personal default voice while remaining easy to revise independently of layout and typography. The headline should work across all supported hero compositions.
- **Revisit when:** The site owner's voice or content focus changes enough that the wording no longer feels authentic.


### D-057 — Homepage hero headline typography
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Establish a distinctive but readable typographic treatment for the homepage hero headline.
- **Decision:** Set the main headline in Playfair Display and render the phrase **“along the way”** in Dancing Script as a selective handwritten accent. Keep the wording and typographic treatment separate from the hero layout/composition settings.
- **Alternatives:** Use Playfair Display throughout; use Dancing Script throughout; pair the serif with a sans-serif accent.
- **Consequences:** The heading retains an editorial, readable foundation while the meaningful closing phrase adds warmth and personality. Use the accent selectively rather than applying script styling to the entire heading.
- **Revisit when:** Responsive typography and accessibility/legibility testing shows that the script accent needs adjustment.


### D-058 — Homepage hero headline scale
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Set the visual scale of the homepage headline while preserving the previously agreed compact hero.
- **Decision:** Use a compact, balanced headline scale rather than an oversized display treatment or a small understated heading. Let line wrapping respond naturally to available width and viewport size; do not force desktop line breaks onto mobile.
- **Alternatives:** A larger, bold editorial headline; a smaller, understated headline.
- **Consequences:** The introduction remains visually important without dominating the first viewport or pushing featured/recent writing too far down. Responsive typography and wrapping must preserve comfortable reading and the established serif/script hierarchy.
- **Revisit when:** Responsive visual testing shows that the headline is too dominant, too quiet, or wraps awkwardly at common viewport widths.


### D-059 — Homepage hero text alignment
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Define the default alignment for the homepage hero's introductory text in the split text-left/image-right composition.
- **Decision:** Left-align the hero text by default. Provide a typed, validated site-owner configuration option for centered alignment as an alternative. This is a source-level presentation setting, not a visitor-facing control.
- **Alternatives:** Center-align the hero text by default; support only one fixed alignment.
- **Consequences:** The default split hero has a clear editorial reading flow and aligns naturally with the image beside it. Owners can select a softer centered treatment without changing the headline content, image source, or hero composition data.
- **Revisit when:** Visual and responsive testing shows that another alignment works better for the selected hero composition or content length.


### D-060 — Minimal homepage hero supporting copy
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Set the tone and role of the short supporting copy beneath the homepage hero headline.
- **Decision:** Use a minimal, understated supporting line. Keep it concise and quiet so the headline remains the primary message; avoid a longer explanatory sentence or copy that competes for attention. The supporting copy remains editable homepage content/configuration, consistent with D-054.
- **Alternatives:** Personal and conversational; creative and exploratory; no supporting text. The selected direction is minimal and understated, with no requirement to remove the supporting line entirely.
- **Consequences:** The hero remains focused and compact, with the headline carrying the emotional and editorial weight. Final wording can be refined as homepage content without changing the component.
- **Revisit when:** A visual review shows that the supporting line adds no value, or a real content need calls for a different tone.


### D-061 — Homepage hero supporting line and spacing
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Finalize the default wording for the understated hero supporting line and establish the two key vertical spacing relationships in the homepage introduction.
- **Decision:** Set the default supporting line to **“Learning as I go.”** Keep it editable as homepage content/configuration. Use moderate spacing between the headline and supporting line, and moderate separation between the hero and featured-post section.
- **Alternatives:** Other short supporting lines; tighter or more spacious spacing at either transition.
- **Consequences:** The hero stays compact and understated, with a personal line that reinforces the self-directed-learning theme without competing with the headline. Moderate spacing preserves clear grouping while allowing the featured content to appear promptly.
- **Revisit when:** Responsive visual testing shows that either spacing relationship feels cramped or unnecessarily spacious, or the homepage introduction content changes.


### D-062 — Homepage hero actions, image behavior, and decision workflow
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Complete the remaining hero behavior decisions and reduce unnecessary approval rounds during the project.
- **Decision:** The hero includes one subtle **“Explore my writing”** link as its primary call to action. The hero image links to the featured post when a featured post and image are available. On mobile, the image remains visible by default, with visibility exposed as a site-owner configuration option. For the project workflow, the assistant should make routine visual and implementation decisions using the established design direction and prior choices, keeping sensible flexibility in configuration where useful. User approval should focus on consequential decisions and milestone reviews rather than tiny details.
- **Alternatives:** No hero action or multiple actions; a non-clickable or configurable hero image link; always hide or always show the mobile image; request approval for each small detail.
- **Consequences:** The hero offers a clear route into the site's writing without feeling promotional. The featured image becomes a useful navigation affordance, while mobile presentation can be adjusted if real-device testing warrants it. Project discussions move faster and reserve the user's attention for decisions with meaningful product impact.
- **Revisit when:** Usability or responsive testing reveals a problem, or the user asks to change the workflow or a specific design choice.


### D-063 — Writing archive experience
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Establish the overall v1 browsing experience for the unified post collection.
- **Decision:** Adopt the Writing Archive milestone blueprint in `WRITING-ARCHIVE-SPEC.md`. The archive uses a compact introduction followed by category/tag filters, result context, an editorial vertical list of posts, and crawlable pagination. Each row uses an optional consistent thumbnail, quiet category/date metadata, a prominent title, a short description, useful tags, and a restrained pinned indicator. Published pinned posts appear first, followed by publication-date-descending posts. Keep the established category/tag archive routes, combinable filters, and global search behavior.
- **Alternatives:** A dense multi-column card grid or a more visual masonry-style archive.
- **Consequences:** The archive emphasizes reading and scanning, complements the image-card presentation on the homepage, and remains compact as the post collection grows. Routine dimensions and styling are deferred to implementation and responsive QA.
- **Revisit when:** A working implementation or usability testing demonstrates that a different listing presentation materially improves browsing.


### D-064 — Post detail reading experience
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Establish the v1 presentation and navigation baseline for individual writing posts.
- **Decision:** Adopt the accepted `POST-DETAIL-SPEC.md` baseline: a calm, centered editorial article header; optional slightly wider cover image; narrow, comfortable reading column; restrained in-flow table of contents; consistent semantic content components; quiet end matter and chronological previous/next navigation; and a small related-writing section. Retain the previously agreed hybrid TOC and related-post behavior, automatic reading-time display by default, and configurable centered/left header alignment. Keep the default article experience free of sidebars, sticky TOC rails, floating action toolbars, comments, and reactions.
- **Alternatives:** A sidebar-led layout, sticky table-of-contents rail, or engagement/action-heavy article template.
- **Consequences:** Long-form reading remains the primary activity. The article presentation complements the expressive homepage and compact archive without competing with the content. Routine typography, spacing, responsive, and component details are resolved during implementation and QA.
- **Revisit when:** Real content, accessibility review, or responsive testing demonstrates a meaningful usability problem.


### D-065 — About, Contact, and shared footer
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Define the personal information and contact experience that complements the site's writing-focused core.
- **Decision:** Adopt `STATIC-PAGES-SPEC.md` as the v1 baseline. The About page uses an editable, conversational first-person narrative rather than a formal résumé. The Contact page prioritizes a configured direct email link and optional public profile links, without requiring a form backend. A single quiet, responsive footer is shared across all site pages, with configured links and an automatically generated copyright year. About and Contact remain static pages separate from the post collection.
- **Alternatives:** Corporate résumé-style About page, a backend-dependent contact form, or page-specific elaborate footers.
- **Consequences:** The site's personal identity remains authentic and maintainable, contact is low-friction, and shared navigation/identity stays consistent. Unconfigured contact and social links are omitted rather than shown as placeholders.
- **Revisit when:** A real contact workflow requires form submissions or the site's content/identity changes enough to justify a different About structure.


### D-066 — Site-wide essentials
- **Date:** 2026-12-09
- **Status:** Accepted
- **Context:** Establish the cross-site baseline for discovery, search-engine visibility, resilient navigation, accessibility, privacy, and performance across all v1 pages.
- **Decision:** Adopt `SITE-WIDE-ESSENTIALS-SPEC.md` as the v1 baseline. This includes accessible global static-index search over published posts; page metadata, canonical URLs, social previews, and conservative structured data; RSS, sitemap, and robots.txt; a designed 404 and resilient optional-content fallbacks; semantic and keyboard accessibility with focus/reduced-motion handling; static-first performance; and no analytics, tracking, or remote search by default. Drafts and non-public routes/content must remain excluded from production discovery surfaces.
- **Alternatives:** Defer cross-site essentials until after launch, or add hosted search, analytics, and third-party services by default.
- **Consequences:** The site launches with a complete, privacy-conscious publishing and discovery foundation. Routine library and implementation details remain with the implementation phase, bounded by the accepted specification.
- **Revisit when:** A concrete product requirement, accessibility review, privacy need, or production measurement justifies changing the baseline.


### D-067 — Accepted visual design reference
- **Date:** 2026-12-11
- **Status:** Accepted
- **Context:** Preserve the visual direction previously presented to and accepted by the site owner.
- **Decision:** Treat the image linked in `M10-POST-LAUNCH-AUDIT.md` as the accepted visual reference for the Portfolio. Implementations should be reconciled against this reference and the written design specifications; do not introduce a replacement visual direction without an explicit review.
- **Alternatives:** Reinterpret the site independently from the screenshot or create a new visual direction during post-launch review.
- **Consequences:** The live-site visual discrepancy is an implementation/verification task, not an invitation to redesign. The reference URL is retained in project documentation. If the external image becomes unavailable, preserve the URL and request a durable copy before claiming pixel-level comparison is complete.
- **Revisit when:** The owner explicitly approves a revised visual direction.

### D-068 — Canonical Project category label
- **Date:** 2026-12-12
- **Status:** Accepted
- **Context:** The migrated writing archive exposed separate `Project` and `Projects` category filters for otherwise equivalent project-style posts.
- **Decision:** Use **`Project`** as the single canonical category label. Normalize existing `Projects` category entries to `Project`; do not change post slugs, canonical post URLs, or content as part of this taxonomy cleanup.
- **Alternatives:** Preserve both labels as separate categories.
- **Consequences:** Project-style writing appears under one category archive, and the redundant `/writing/category/projects/` archive is no longer generated. The former category URL remains usable through a permanent 301 redirect to `/writing/category/project/`; production-output and read-only production-smoke tests protect this behavior.
- **Revisit when:** The owner explicitly chooses a different taxonomy.

### D-069 — Keep the published Studio testbench
- **Date:** 2026-12-12
- **Status:** Accepted
- **Context:** The public `testing-new-post` entry is a Studio publishing verification post rather than accidental placeholder content.
- **Decision:** Keep `testing-new-post` published as the owner's public testbench. Do not delete it, convert it to a draft, or otherwise hide it without a new owner decision.
- **Alternatives:** Remove the verification entry or mark it as a draft after testing.
- **Consequences:** The post remains part of the public Writing collection and discovery surfaces. Production-output tests explicitly protect its route and search-index presence.
- **Revisit when:** The owner decides the testbench is no longer needed.
