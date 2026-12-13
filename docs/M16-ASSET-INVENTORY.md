# M16 — Existing media inventory

**Audit date:** 2026-12-13  
**Source:** Portfolio repository `main` recursive Git tree.  
**Method:** Filename, folder, and Git blob-size inventory only. Images were not visually inspected in this pass. Sizes are source-file bytes, not rendered or transfer sizes.

## Current state

- No files were found under `public/images/library/` on Portfolio `main`.
- The Studio Media Library supports selecting existing post-associated images for reuse and setting one as the homepage hero. Shared-library uploads are also supported.
- `src/config/site.ts` currently has an empty homepage hero `image.src` and `image.alt`; the site-wide social preview `defaultImage` and `defaultImageAlt` are also empty.
- The accepted header identity remains the text-only lowercase `ibnulab.` wordmark in Playfair Display. No logo symbol, favicon, or touch icon has been approved.
- The authenticated Studio Media API is protected by Cloudflare Access. This repository audit does not claim a live authenticated Studio inspection.

## Existing post-associated assets

| Existing file | Size | Likely content role from filename/location | Reuse assessment |
|---|---:|---|---|
| `2025-10-06-comment-system-in-static-website-like-hugo/cover comment.png` | 20,901 B | Comment-system project cover | Keep with article; possible supporting project visual |
| `2025-10-06-customer-growth-through-profiling/cover profiling.jpg` | 25,032 B | Customer profiling project cover | Keep as case-study cover |
| `2025-10-06-guest-speaker-revou-masterclass-data-analytics/cover masterclass.png` | 717,627 B | RevoU Masterclass cover | Potential event/story image; comparatively large source file |
| `2025-10-06-meloneats-recipe-finder/cover meloneats.png` | 47,814 B | MelonEats project cover | Keep as project cover |
| `2025-10-06-passenger-satisfaction-analysis/cover passenger.jpg` | 46,800 B | Passenger satisfaction cover; current featured/pinned post | Strong candidate to test in the homepage split-hero composition, subject to visual review |
| `2025-10-06-passenger-satisfaction-analysis/average-score.webp` | 78,512 B | Analysis chart | Keep within case study |
| `2025-10-06-passenger-satisfaction-analysis/clustering-result.webp` | 62,284 B | Analysis chart | Keep within case study |
| `2025-10-06-passenger-satisfaction-analysis/correlation-score.webp` | 112,330 B | Analysis chart | Keep within case study |
| `2025-10-06-passenger-satisfaction-analysis/current-situation-passenger.webp` | 25,502 B | Analysis chart/context visual | Keep within case study |
| `2025-10-06-welcome-to-my-world/cover.jpg` | 24,688 B | Introductory/personal article cover | Potential personal-site visual; inspect before hero use |
| `2025-11-20-gold-price-tracker/screenshot-2025-11-20-145215.png` | 68,752 B | Dashboard screenshot | Reuse in Gold Price Tracker article; not an obvious homepage hero |
| `2026-07-09-building-more-realistic-synthetic-datasets-for-data-analytics-practice/pasted-image-1783568863550.png` | 238,288 B | Synthetic dataset article image | Keep with article pending visual/alt-text review |
| `learning/desk-notes.svg` | 1,600 B | Existing learning illustration | Potential decorative/supporting illustration; inspect before reuse |
| `testing-another/1727441074851.jpg` | 180,372 B | Test post image | Exclude from curated homepage recommendations until its content/ownership is reviewed |
| `testing-new-post/frame-kacamata-patah.jpg` | 327,228 B | Intentional public testbench image | Keep testbench content; do not treat as brand/hero asset by default |

## Recommended next review

1. Open the existing assets in Studio's Media Library and visually inspect the best candidates at desktop and mobile crops.
2. Start by testing the currently featured Passenger Satisfaction cover and the Welcome to My World cover against the compact split hero. This is a review shortlist, not a selection.
3. Keep project charts and dashboard screenshots in their relevant articles/case studies rather than using data-heavy visuals as generic decoration.
4. Check the 717 KB Masterclass image and the larger testbench images for responsive delivery/optimization before any reuse.
5. Only after the owner selects a suitable image should Studio set the homepage hero path and meaningful alt text on the publishing branch.
6. Prepare a separate social-preview fallback proposal; do not set `defaultImage` until approved.

## Explicitly not done

No image has been uploaded, moved, deleted, transformed, selected as the homepage hero, or set as the social-preview fallback. No logo, favicon, touch icon, portrait, or new illustration has been generated. No production or Cloudflare setting has been changed.
