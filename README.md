# Ibnulab Website Portfolio

**Status:** In active planning and implementation  
**Framework:** Astro + TypeScript  
**Repository:** This repository contains both the project documentation and website implementation.

Ibnulab is a content-focused personal website: a warm, editorial home for writing, projects, experiments, and things learned along the way. The site is being built as an independently maintainable Astro application, with a portable content model and an optional integration boundary for Ibnulab Studio.

## Project structure

```text
.
├── docs/
│   ├── README.md
│   ├── specs/
│   └── guides/
├── public/
├── src/
├── scripts/
├── tests/
├── astro.config.mjs
├── package.json
└── README.md
```

The application directories and Astro configuration will be introduced during M0. The documentation is organized under `docs/`.

## Start here

- [Documentation index](docs/README.md)
- [Project plan](docs/PROJECT-PLAN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design principles](docs/DESIGN-PRINCIPLES.md)
- [Decision log](docs/DECISIONS.md)
- [Roadmap](docs/ROADMAP.md)
- [Implementation plan](docs/IMPLEMENTATION-PLAN.md)
- [Getting started guide](docs/guides/GETTING-STARTED.md)

## Technical direction

- Astro with TypeScript; static-first output.
- Astro content collections for structured local content.
- Markdown by default; MDX is opt-in.
- One primary post collection for writing and portfolio-related work.
- Filename-derived post URLs.
- Centralized semantic design tokens and plain CSS.
- Minimal client-side JavaScript, added only for necessary interactions.
- Warm editorial/light visual direction in v1.

## Project boundaries

- **Shirone** remains a separate existing project and is a reference for migration/compatibility only.
- **Ibnulab Studio** remains a separate authoring/publishing application. Website integration is optional and must use an explicit adapter.
- The website must remain usable and buildable without Studio.

## Development status

The project is progressing milestone by milestone. M0 establishes the repository structure and development foundation. See the [implementation plan](docs/IMPLEMENTATION-PLAN.md) for scope and exit criteria.
