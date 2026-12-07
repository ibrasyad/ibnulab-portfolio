# Decision Log

Record decisions here as they are made. Update status when a proposal is confirmed, changed, or rejected.

## Confirmed

| ID | Decision | Reason |
|---|---|---|
| D-001 | The project's primary scope is a website template. | The user wants to own and control their template rather than depend on another template developer. |
| D-002 | The primary motivation is control. | Ownership of source, design, maintenance, and release decisions is the central goal. |
| D-003 | The project should be independent from Ibnulab Studio. | Keep the template and CMS as separate projects with optional integration. |

## Working assumptions to validate

| ID | Proposal | Status |
|---|---|---|
| A-001 | “Hybrid” means an opinionated, ready-to-use base combined with modular components/layouts and configuration for common customization. | Needs confirmation at restart |
| A-002 | Astro is the initial framework candidate, not a final commitment. | Open |
| A-003 | Static-first delivery is preferred, with client-side code added only for necessary interactions. | Open |
| A-004 | The first release targets one content-focused website use case rather than every possible site category. | Open |

## Explicitly not decided

- Project name and branding.
- Whether the template is for personal portfolios, blogs, documentation, business sites, or a broader category.
- Framework and language versions.
- CSS/styling approach.
- Content format and schema.
- Whether to ship one template or multiple visual presets.
- License and distribution model.
- Deployment provider and hosting architecture.
- Whether a visual configuration UI is ever needed.
- Whether CMS integration is needed at launch.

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
