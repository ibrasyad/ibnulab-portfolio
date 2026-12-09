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
npm install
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

Once `package-lock.json` is committed, use `npm ci` for clean, reproducible installs (including in CI).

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
- Keep Shirone and Ibnulab Studio as separate projects.
- Treat accepted specifications and the decision log as the implementation baseline.
- Prefer small, coherent commits grouped by meaningful milestones.
- Resolve routine implementation details within the accepted direction; raise substantial product, scope, or architecture trade-offs for review.
- Do not introduce dependencies or client-side JavaScript without a clear need.

## 5. Current implementation status

The repository currently contains the initial Astro application scaffold. The homepage is a temporary placeholder, not the approved finished homepage.

M0 is complete only when a clean install and production build have been verified and the baseline CI is passing. Continue with the [implementation plan](../IMPLEMENTATION-PLAN.md) for milestone scope and exit criteria.
