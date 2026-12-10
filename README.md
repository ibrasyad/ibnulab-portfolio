# Ibnulab Website Portfolio

**Status:** M3 core page experiences in progress — M2 content contract merged  
**Framework:** Astro 7 + TypeScript  
**Repository:** This repository contains both the project documentation and website implementation.

Ibnulab is a content-focused personal website: a warm, editorial home for writing, projects, experiments, and things learned along the way. The site is being built as an independently maintainable Astro application, with a portable content model and an optional integration boundary for Ibnulab Studio.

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

## Development

The repository pins Node.js through `.nvmrc` and pins Astro in `package.json`. Install dependencies with `npm install`, start the local server with `npm run dev`, and create a production build with `npm run build`.

Use `npm test` to run content utility and schema tests, and `npm run build` to validate the static site and all loaded content. See the [content authoring guide](docs/guides/CONTENT-AUTHORING.md) for the frontmatter contract and publishing rules.
