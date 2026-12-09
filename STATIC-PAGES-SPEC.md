# About, Contact & Footer Specification

**Status:** Accepted milestone baseline — approved overall direction; implementation details remain subject to responsive and accessibility QA.

## 1. Design intent

The About and Contact pages complete the personal side of the site. They should feel like natural extensions of the warm, personal, journal-like identity—not corporate portfolio pages or a conventional résumé website.

The About page should introduce the person behind the writing through an honest, editable narrative. The Contact page should make reaching out straightforward. The shared footer should provide a quiet sense of closure and useful onward links without competing with page content.

## 2. About page

### Purpose and tone
- Present a human introduction to the site owner: interests, approach to learning and making, and the ideas or work that tend to occupy their attention.
- Favor a first-person, conversational voice over a formal professional biography.
- Avoid inflated personal-brand language, generic claims, and an exhaustive chronology.
- Keep the content fully editable independently of the page layout.
- The page should remain useful even as interests, projects, and experience evolve.

### Recommended structure
1. Page title: **About**.
2. A concise opening introduction in first person.
3. Main biography/story in a readable editorial text column.
4. Optional portrait or personal/workspace image, only when a suitable image is available.
5. Optional short section about interests, current learning, or things the owner enjoys making.
6. Optional selected links to writing or work, using existing posts rather than introducing a separate project model.
7. Shared footer.

### Presentation
- Reuse the established Playfair Display heading and Lora body typography.
- Keep the content column comfortable for reading, consistent with the post detail width.
- Use the same warm paper background, restrained cream surfaces, ink text, and sage interactive accents.
- If a portrait or image is provided, treat it as optional supporting media; do not let it dominate the introduction.
- Do not require a timeline, skill-meter grid, résumé download, testimonials, client logos, or a large project gallery in v1.
- Allow headings and simple Markdown content. MDX is not required for an ordinary About page.

## 3. Contact page

### Purpose and default interaction
- Make the preferred contact method immediately clear.
- Prefer a direct email link as the dependable baseline. Use a `mailto:` link when an email address is configured.
- Do not require a backend, database, serverless function, or third-party form service for the v1 contact experience.
- Do not display a nonfunctional form or pretend a message has been submitted.
- If no public email address is configured, show only the configured alternative contact links and a concise explanation; never render an empty or broken action.

### Recommended structure
1. Page title: **Contact**.
2. A short, welcoming invitation to get in touch.
3. One clear primary email action when configured.
4. A small set of optional configured social/profile links.
5. A brief expectation-setting note only if the owner chooses to provide one.
6. Shared footer.

### Privacy and usability
- Do not expose private contact details beyond the explicitly configured public email/profile links.
- Use descriptive link labels; do not rely on icon-only links without accessible names.
- Open external profile links safely and make their destination clear.
- Keep the page short and low-friction.

### Deferred contact features
- Contact form and form-processing service.
- Newsletter signup.
- Scheduling/booking integrations.
- CRM or mailing-list integration.
- CAPTCHA or anti-spam infrastructure.

These may be added later if a real workflow requires them; they are not prerequisites for launch.

## 4. Shared footer

Use one shared footer across the homepage, archive, post detail, About, and Contact pages.

### Content
- A compact site identity/wordmark or short site-owner label.
- A small set of relevant configured links, such as About, Writing, Contact, and selected social/profile destinations.
- A quiet copyright line with the current year generated automatically.
- No large sitemap, duplicated primary navigation, newsletter form, or promotional block by default.

### Presentation
- Keep the footer visually quiet and proportionate to the page.
- Use a subtle divider or spacing transition rather than a heavy card or large contrasting panel.
- Align its inner content to the shared site container and responsive gutters.
- On desktop, arrange identity/copyright and links in a balanced horizontal layout where space permits.
- On mobile, wrap or stack cleanly with comfortable tap targets.
- Preserve readable contrast, keyboard focus, and descriptive link text.

### Configuration
- Footer links and optional social/profile links are site-owner configuration.
- Omit unconfigured links rather than showing placeholders.
- Copyright year is generated; do not hard-code a year that becomes stale.
- Keep the footer structure shared and avoid per-page variants unless a future content need justifies them.

## 5. Content and configuration boundaries

- About and Contact are static pages, separate from the unified post collection.
- Their content should be editable as page content, not embedded in layout components.
- Keep presentation settings and public contact/profile destinations in centralized, typed site configuration where appropriate.
- Do not create a new project, portfolio-item, résumé, or contact-message content schema for this milestone.
- The homepage's short About introduction remains a compact preview that links to the full About page; it should not duplicate the entire biography.

## 6. Accessibility and responsive behavior

- Use a single clear page-level heading and a logical heading hierarchy.
- Ensure links are keyboard accessible, visibly focused, and clearly named.
- Provide meaningful alt text for informative images and empty alt text for decorative images.
- Keep text columns and media fluid with safe mobile gutters.
- Avoid layout shifts when optional images or links are absent.
- Respect reduced-motion preferences and maintain sufficient contrast.

## 7. Deliberately deferred

Not part of the default v1 scope:
- A résumé/CV builder or downloadable résumé.
- Testimonials, client logos, endorsements, or skill-rating meters.
- A project gallery separate from the unified post model.
- A contact form or backend submission workflow.
- Newsletter signup and marketing automation.
- Social-feed embeds or live activity widgets.
- Separate footer designs for individual page types.

## 8. Implementation and review boundaries

The accepted overall experience is a personal, first-person About page; a minimal Contact page centered on a configured direct email link and optional profile links; and one quiet, shared footer across the site.

Routine details—exact spacing, footer alignment, image sizing, and responsive breakpoints—should be resolved during implementation and visual QA rather than through separate approval rounds. The overall content and experience direction is accepted. Routine implementation details remain subject to visual, responsive, and accessibility QA.
