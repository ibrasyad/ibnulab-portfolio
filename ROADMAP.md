# Roadmap

This roadmap is intentionally staged. Do not begin later phases until the previous phase has produced a working, understandable result.

## Phase 0 — Resume and define

**Outcome:** A clear product brief and confirmed technical direction.

- [ ] Confirm the meaning of the hybrid approach.
- [x] Choose the initial target website category.
- [ ] Review 3–5 template references and identify what to learn from them.
- [x] Define the minimum useful first release direction.
- [ ] Choose framework and deployment target after a small comparison.
- [x] Establish the planning repository and baseline documentation.

**Exit criteria:** Scope, target user, stack, and first-release requirements are written down. Framework and deployment remain open.

## Phase 1 — Foundation

**Outcome:** A clean project that builds and deploys.

- [ ] Initialize the framework project.
- [ ] Establish formatting, linting, type checking, and build scripts.
- [ ] Add CI for pull requests.
- [ ] Define global design tokens and typography.
- [ ] Establish the content and asset conventions.
- [ ] Document local development and deployment.

**Exit criteria:** Fresh clone can install, test, build, and deploy by following the README.

## Phase 2 — Complete default template

**Outcome:** A coherent website that works before customization.

- [ ] Global shell, navigation, and footer.
- [ ] Home page.
- [ ] Content listing page.
- [ ] Content detail/article page.
- [ ] Static informational page.
- [ ] Responsive layouts.
- [ ] Metadata, social previews, sitemap, and robots behavior as appropriate.
- [ ] Error and empty states.

**Exit criteria:** The default site is presentable and usable on desktop and mobile.

## Phase 3 — Customization surface

**Outcome:** Common changes do not require editing many unrelated files.

- [ ] Central site configuration.
- [ ] Navigation and social-link configuration.
- [ ] Theme/design token customization.
- [ ] Feature switches only where they simplify real use cases.
- [ ] Document how to replace sections and layouts.
- [ ] Add examples of common customizations.

**Exit criteria:** A user can make several common changes by following concise documentation.

## Phase 4 — Content workflow

**Outcome:** Content can be created and maintained reliably, independently of any CMS.

- [ ] Implement the portable post schema described in `CONTENT-MODEL-AND-STUDIO-INTEGRATION.md`.
- [ ] Decide whether featured and pinned are one field or separate fields.
- [ ] Add example posts covering article, note, and project/case-study use cases.
- [ ] Define image, page-bundle, and asset conventions.
- [ ] Define and test the supported Markdown/MDX subset.
- [ ] Decide whether Series and Moments belong in v1.
- [ ] Document the direct content-file workflow.
- [ ] Decide whether Studio integration follows the first working website release.
- [ ] If integration is approved, implement and test the explicit Studio adapter; do not couple the website core to Studio.

**Exit criteria:** Content workflow is predictable, validated, documented, and usable without Studio. Any Studio integration passes the adapter acceptance criteria.

## Phase 5 — Quality and maintainability

**Outcome:** The template can be maintained without rediscovering how it works.

- [ ] Accessibility review.
- [ ] Responsive review across common viewport sizes.
- [ ] Performance and bundle review.
- [ ] SEO and metadata review.
- [ ] Automated tests for critical behavior.
- [ ] Dependency update and release process.
- [ ] Backup and recovery notes.
- [ ] Upgrade/migration notes.

**Exit criteria:** A release candidate passes the documented quality checklist.

## Phase 6 — v1 release

**Outcome:** A versioned template ready for repeated use.

- [ ] Freeze v1 scope.
- [ ] Write setup and customization guide.
- [ ] Write changelog and release notes.
- [ ] Tag v1.0.0.
- [ ] Test a fresh installation from the release tag.
- [ ] Record known limitations and next priorities.

## Later possibilities — only if justified

- Additional visual presets.
- More page compositions.
- Optional search or advanced content features.
- CMS-specific integrations.
- A configuration interface.
- A distribution or starter-kit experience for other users.

These are not v1 commitments.
