# Getting Started

This guide is for setting up and resuming development of the Ibnulab Website Portfolio.

## 1. Requirements

- Git
- Node.js **22.23.4 or newer** (the repository's `.nvmrc` pins 22.23.4)
- npm **10.9.2** (pinned through `packageManager` in `package.json`)

Astro's current installation requirements specify Node.js 22.23.4 or newer. See the [official Astro installation guide](https://docs.astro.build/en/install-and-setup/).

If you use nvm:

```sh
nvm install
nvm use
node --version
npm --version
```

## 2. Install and run

From the repository root:

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro in your terminal.

Create a production build with:

```sh
npm run build
```

Preview the production build locally with:

```sh
npm run preview
```

## 3. Understand the repository

- `src/` — Astro application source.
- `src/pages/` — file-based routes.
- `src/styles/` — global styles and design tokens.
- `public/` — static assets served as-is.
- `docs/` — project planning and architecture documents.
- `docs/specs/` — accepted feature and page specifications.
- `docs/guides/` — practical development and maintenance guides.

Start with the [documentation index](../README.md), then read the project plan, architecture, decision log, and implementation plan.

## 4. Working agreements

- Keep the website implementation and its documentation in this repository.
- Treat Portfolio as the only website and publishing destination; Shirone is retired.
- Keep Ibnulab Studio optional and independent. Portfolio must build and run without Studio.
- Treat accepted specifications and the decision log as the implementation baseline.
- Prefer small, coherent commits grouped by meaningful milestones.
- Resolve routine implementation details within the accepted direction; raise substantial product, scope, or architecture trade-offs for review.
- Do not introduce dependencies or client-side JavaScript without a clear need.

## 5. Current implementation status

The Shirone-to-Portfolio content migration (M8) is complete. M9 content verification is active, including a live deployment discrepancy where the production archive appears to omit a published MDX post. M10 post-launch review and improvement discovery is also in progress. M11–M13 remain planned; do not implement their scope ahead of the roadmap. Studio is an optional authoring tool that publishes to Portfolio, not a runtime dependency.

For a full release candidate check, follow the [release-readiness guide](RELEASE-READINESS.md). See the [implementation plan](../IMPLEMENTATION-PLAN.md) for milestone scope and exit criteria.
