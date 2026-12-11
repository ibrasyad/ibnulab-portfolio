# Project documentation

This folder is the source of truth for the Ibnulab Website Portfolio's product decisions, architecture, specifications, and implementation plan.

## Core project documents

- [Project plan](PROJECT-PLAN.md) — purpose, product direction, scope, and success criteria.
- [Architecture](ARCHITECTURE.md) — application layers, content model, configuration, and technical boundaries.
- [Design principles](DESIGN-PRINCIPLES.md) — visual direction and design rules.
- [Decision log](DECISIONS.md) — accepted decisions, assumptions, and open questions.
- [Roadmap](ROADMAP.md) — staged product and implementation direction.
- [Implementation plan](IMPLEMENTATION-PLAN.md) — milestones, technical baseline, quality gates, and release strategy.
- [Content model and Studio integration](CONTENT-MODEL-AND-STUDIO-INTEGRATION.md) — portable content contract and optional adapter boundary.

- [M10 post-launch audit](M10-POST-LAUNCH-AUDIT.md) — post-launch findings, accepted design reference, and prioritized milestone boundaries.

## Feature specifications

- [Homepage](specs/HOMEPAGE-COMPONENT-SPEC.md)
- [Writing archive](specs/WRITING-ARCHIVE-SPEC.md)
- [Post detail](specs/POST-DETAIL-SPEC.md)
- [About, Contact, and footer](specs/STATIC-PAGES-SPEC.md)
- [Site-wide essentials](specs/SITE-WIDE-ESSENTIALS-SPEC.md)

## Guides

- [Getting started](guides/GETTING-STARTED.md)
- [Content authoring](guides/CONTENT-AUTHORING.md)
- [Studio adapter](guides/STUDIO-ADAPTER.md)
- [Release readiness and Cloudflare deployment](guides/RELEASE-READINESS.md)

## Working principles

- Keep this documentation and the Astro implementation in the same repository.
- Treat accepted specifications and the decision log as the implementation baseline.
- Resolve routine implementation details without reopening settled product decisions.
- Bring meaningful scope, architecture, or user-experience trade-offs back for review.
- Portfolio replaces the legacy Shirone website; do not preserve a dual-site workflow or Shirone-only behavior. Ibnulab Studio remains a separate, optional authoring application.
