# Getting Started Later

This document is a restart guide for when the project is picked up again after a long pause.

## 1. Re-read in this order

1. `README.md`
2. `PROJECT-PLAN.md`
3. `DECISIONS.md`
4. `ARCHITECTURE.md`
5. `ROADMAP.md`
6. `DESIGN-PRINCIPLES.md`

Do not start coding until the open decisions that affect the first release are resolved.

## 2. Reconfirm the product

Answer these questions in a short project brief:

- What kind of website is this template primarily for?
- Who is the first intended user: only the owner, or other people too?
- What does “hybrid” mean in this project?
- What must work immediately after installation?
- Which customizations should be configuration, and which should remain code?
- Is a CMS required for the first release, or is a file-based content workflow enough?
- What hosting and recurring-cost limits apply?

## 3. Inspect the current ecosystem

Before selecting versions or dependencies:
- check current framework documentation and support status;
- inspect the existing website and CMS projects only for reusable lessons, not as dependencies;
- check deployment-provider compatibility and current pricing;
- verify accessibility and performance guidance;
- avoid copying old package versions from a previous project.

## 4. Create the repository

Suggested initial repository setup:
- `README.md`
- `docs/` containing this documentation pack
- `.gitignore`
- license decision (do not assume one)
- CI workflow for basic validation
- issue/PR templates only if they will actually be used

Keep the project independent from:
- `ibrasyad/ibnulab-shirone`
- `ibrasyad/ibnulab-studio`

Those projects may later integrate through documented interfaces, but should not be merged into this repository.

## 5. Build a small proof of concept

Before committing to the full architecture, build only:
- one representative page;
- one content detail page;
- one reusable section;
- one configurable design token;
- one content item;
- one deployment preview.

Use this to test the framework, styling approach, content workflow, and deployment path.

## 6. Keep the first release small

Do not build a generic page builder or plugin system just because modularity is a goal. First prove that the default template is useful and that its important parts can be changed cleanly.

## 7. Definition of “ready to resume”

The project is ready to enter implementation when:
- hybrid approach is confirmed;
- target site category is chosen;
- v1 scope is agreed;
- stack and hosting are selected;
- proof-of-concept acceptance criteria are written;
- repository is created and this documentation is committed.
