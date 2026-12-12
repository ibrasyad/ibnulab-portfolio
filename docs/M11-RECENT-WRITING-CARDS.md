# M11 — Recent-writing card refinement

**Date:** 2026-12-12  
**Status:** Implemented; awaiting CI and Cloudflare preview verification.

## Finding

The homepage recent-writing cards rendered no media element when a post had no cover. This made the media region disappear and caused cards in the same grid to start their text at different vertical positions. The accepted homepage specification explicitly allows optional covers but requires a consistent designed fallback and aligned card dimensions.

## Change

- Keep the existing cover image when a post has one.
- Render a decorative warm-paper fallback in the same 16:10 media frame when a cover is absent. It uses the post category as a restrained typographic detail and is hidden from assistive technology because it conveys no additional content.
- Keep card titles to two lines and descriptions to three lines to reduce uneven card heights.
- Preserve the existing whole-card link, image alternative text, and responsive grid behavior.

No post metadata, content, routes, assets, or production settings are changed. The featured-writing section already has its own text-only no-cover behavior and is not altered by this card-specific change.

## Verification

A focused regression test protects the optional-cover branch, decorative semantics, consistent media ratio, and text clamping. Production build and preview checks remain required before merge; browser comparison remains part of the open M10 review.
