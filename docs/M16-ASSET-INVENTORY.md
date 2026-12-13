# M16 — Existing media inventory

**Audit date:** 2026-12-13  
**Source:** Portfolio repository `main` recursive Git tree plus direct inspection of selected image files.  
**Method:** Repository path, file-size, and visual review. Sizes are source-file bytes, not rendered or transfer sizes.

## Current state

- No files were found under `public/images/library/` in the audited Portfolio tree.
- The Studio Media Library supports shared uploads, selecting existing post-associated images for reuse, and setting a homepage hero. The authenticated Studio Media API is protected by Cloudflare Access; this audit does not claim a live authenticated Studio inspection.
- `src/config/site.ts` has a dedicated homepage hero `image.src` and `image.alt`; the homepage hero image and alt text are now selected in the Studio publishing batch (PR #138); they become part of `main` when that publishing PR merges.
- The site-wide social preview `defaultImage` and `defaultImageAlt` remain empty pending a separate owner decision.
- The accepted header identity remains the text-only lowercase `ibnulab.` wordmark in Playfair Display. The matching typographic `i` SVG favicon is now implemented at `public/favicon.svg` and linked in the shared document head; it is a browser icon, not a replacement header logo.

## Homepage visual direction

The owner reconfirmed the original warm editorial design reference on 2026-12-13. Treat it as the visual standard for the homepage and supporting components:

- Paper Beige `#F8F5ED` and Warm Cream `#F5EFE6` surfaces.
- Ink Dark `#2F2F2F`, Sage Green `#6B8F5B`, and Earth Brown `#8B6F4E` accents.
- Playfair Display headings, Lora body text, and selective Dancing Script accents.
- Calm, journal-like composition; restrained borders; soft natural imagery; botanical details; generous whitespace.
- Keep the lowercase text-only `ibnulab.` wordmark.
- Existing post covers remain attached to their own articles/case studies. **Do not reuse any existing post image as the homepage hero.**

## Dedicated homepage hero artwork

A new, original, text-free editorial workspace image was generated specifically for the homepage identity on 2026-12-13. The optimized upload-ready file is:

- Filename: `ibnulab-editorial-hero.webp`
- Dimensions: 1672 × 941 px
- Format: WebP
- File size: 81,480 bytes (about 80 KB)
- Intended shared-library path after upload: `/images/library/ibnulab-editorial-hero.webp`

**Integration status:** uploaded to the shared Media Library and selected through Studio. The corresponding asset and site-config change are in the Studio publishing PR #138 and are pending merge/deployment. The hero is independent of post covers; do not substitute a post cover.

### Hero presentation refinement

The owner requested that the artwork feel seamless rather than like a softly masked rectangle. The implementation now treats the selected artwork as a full-width, full-height background layer within the hero section, with its visual weight on the right and a gradual left-side fade behind the headline. Desktop and mobile use responsive positioning and opacity. This replaces the former side-by-side image element treatment; the underlying dedicated artwork and Studio-selected source remain unchanged.

## Existing post-associated assets

| Existing file | Size | Content role | Reuse assessment |
|---|---:|---|---|
| `2025-10-06-comment-system-in-static-website-like-hugo/cover comment.png` | 20,901 B | Comment-system project cover | Keep with article |
| `2025-10-06-customer-growth-through-profiling/cover profiling.jpg` | 25,032 B | Customer profiling project cover | Keep as case-study cover |
| `2025-10-06-guest-speaker-revou-masterclass-data-analytics/cover masterclass.png` | 717,627 B | RevoU Masterclass cover | Keep with its event/story article |
| `2025-10-06-meloneats-recipe-finder/cover meloneats.png` | 47,814 B | MelonEats project cover | Keep as project cover |
| `2025-10-06-passenger-satisfaction-analysis/cover passenger.jpg` | 46,800 B | Passenger satisfaction cover | Keep with case study |
| `2025-10-06-passenger-satisfaction-analysis/average-score.webp` | 78,512 B | Analysis chart | Keep within case study |
| `2025-10-06-passenger-satisfaction-analysis/clustering-result.webp` | 62,284 B | Analysis chart | Keep within case study |
| `2025-10-06-passenger-satisfaction-analysis/correlation-score.webp` | 112,330 B | Analysis chart | Keep within case study |
| `2025-10-06-passenger-satisfaction-analysis/current-situation-passenger.webp` | 25,502 B | Analysis chart/context visual | Keep within case study |
| `2025-10-06-welcome-to-my-world/cover.jpg` | 24,688 B | Introductory/personal article cover | Keep with article |
| `2025-11-20-gold-price-tracker/screenshot-2025-11-20-145215.png` | 68,752 B | Dashboard screenshot | Keep in Gold Price Tracker article |
| `2026-07-09-building-more-realistic-synthetic-datasets-for-data-analytics-practice/pasted-image-1783568863550.png` | 238,288 B | Synthetic dataset article image | Keep with article |
| `learning/desk-notes.svg` | 1,600 B | Existing learning illustration | Keep in its current supporting role |
| `testing-another/1727441074851.jpg` | 180,372 B | Test post image | Exclude from curated homepage recommendations until reviewed |
| `testing-new-post/frame-kacamata-patah.jpg` | 327,228 B | Intentional public testbench image | Keep testbench content; not a brand asset |

## Visual review notes

- Passenger Satisfaction cover: wide airplane-at-sunset image with large baked-in project title/subtitle; suitable as a project cover, not a general homepage hero.
- Welcome to My World cover: shallow panoramic desk/monitor banner with baked-in “DO MORE” lettering; unsuitable for the split hero without substantial cropping.
- RevoU Masterclass cover: authentic classroom/event photograph with a speaker and audience; keep associated with its article. It is not approved for homepage reuse.
- MelonEats cover: application UI screenshot with explanatory text; keep with its project article.
- Customer Growth cover: title-slide graphic; keep with its case study.
- Gold Price Tracker image: spreadsheet/dashboard screenshot; keep in its article.

## Next steps

1. Merge Studio publishing PR #138 after its CI blocker is resolved and Cloudflare preview is deployed.
2. Review desktop and mobile hero crops against the accepted reference after deployment.
3. Decide separately whether to approve a site-wide social-preview fallback; do not infer that the homepage hero should automatically become the social fallback.

## Explicitly not done

No existing post image has been moved, copied, deleted, or promoted to the homepage. The generated hero image has been uploaded and selected in Studio; its publication is pending PR #138. No social-preview fallback has been set. No production or Cloudflare setting has been changed.
