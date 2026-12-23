# Ibnulab Website Portfolio

**Status:** Core portfolio implementation and M20–M24 closeout work are merged. The latest main branch also includes metric-adjusted editorial font fallbacks, with repeatable preview evidence showing materially lower mobile layout shift while preserving the approved font families. Production deployment and final hands-on acceptance remain separate gates; see the [active roadmap](docs/ROADMAP.md) and [final acceptance matrix](docs/FINAL-ACCEPTANCE.md).

**Framework:** Astro 7 + TypeScript  
**Repository:** This repository contains both the project documentation and website implementation.

Ibnulab is a content-focused personal website: a warm, editorial home for writing, projects, experiments, and things learned along the way. The live site is an independently maintainable Astro application, with a portable content model and an optional integration boundary for Ibnulab Studio.

## Project structure

```text
.
├── docs/
│   ├── README.md
│   ├── specs/
│   └── guides/
├── src/
│   ├── pages/
│   └── styles/
├── public/
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

## Start here

- [Documentation index](docs/README.md)
- [Project plan](docs/PROJECT-PLAN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Design principles](docs/DESIGN-PRINCIPLES.md)
- [Decision log](docs/DECISIONS.md)
- [Roadmap](docs/ROADMAP.md)
- [Implementation plan](docs/IMPLEMENTATION-PLAN.md)
- [Getting started guide](docs/guides/GETTING-STARTED.md)
- [Content authoring guide](docs/guides/CONTENT-AUTHORING.md)
- [Release readiness and Cloudflare deployment](docs/guides/RELEASE-READINESS.md)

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

- **Shirone** is retired. It is a historical source for migration/content verification only, not an active deployment or compatibility target.
- **Ibnulab Studio** remains a separate authoring/publishing application. Website integration is optional and must use an explicit adapter.
- The website must remain usable and buildable without Studio.

## Development

The repository pins Node.js through `.nvmrc` and pins Astro in `package.json`. Install the pinned dependencies with `npm ci`, start the local server with `npm run dev`, and create a production build with `npm run build`.

Use `npm test` for content/schema and Studio-adapter tests. Run `npm run build` followed by `npm run test:production` to verify the generated public site. CI runs all four stages on pushes and pull requests. See the [content authoring guide](docs/guides/CONTENT-AUTHORING.md) for the frontmatter contract and publishing rules, and the [release-readiness guide](docs/guides/RELEASE-READINESS.md) for deployment, QA, and rollback procedures.
