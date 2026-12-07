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

## Working assumptions to validate

| ID | Proposal | Status |
|---|---|---|
| A-001 | “Hybrid” means an opinionated, ready-to-use base combined with modular components/layouts and configuration for common customization. | Accepted |
| A-002 | Astro is the initial framework candidate, not a final commitment. | Open |
| A-003 | Static-first delivery is preferred, with client-side code added only for necessary interactions. | Open |
| A-004 | The first release targets one content-focused website use case rather than every possible site category. | Confirmed by D-004 |

## Explicitly not decided

- Project name and branding.
- Framework and language versions.
- CSS/styling approach.
- Exact content schema and whether featured and pinned are separate fields.
- Whether to ship one template or multiple visual presets.
- License and distribution model.
- Deployment provider and hosting architecture.
- Whether a visual configuration UI is ever needed.
- Whether CMS integration is needed at launch and the exact Studio compatibility contract.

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
