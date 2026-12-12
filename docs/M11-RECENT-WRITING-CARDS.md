# M11 — Recent-writing card refinement

**Date:** 2026-12-12  
**Status:** Implemented; awaiting CI and Cloudflare preview verification.

## Finding

The homepage card titles and excerpts had no line limits, so unusually long copy could make neighboring cards visually uneven. The shared `getCoverMedia` helper already supplies the designed warm-paper fallback for posts without a cover; the existing content test verifies that behavior. The card component should continue using that shared helper rather than introduce a second fallback implementation.

## Change

- Keep the shared cover-media helper and its existing optional-cover fallback unchanged.
- Preserve the consistent 16:10 image frame.
- Clamp card titles to two lines and descriptions to three lines to keep recent-writing rows balanced.
- Preserve the existing whole-card link, image alternative text, metadata, and responsive grid behavior.

No post metadata, content, routes, assets, or production settings are changed. The featured-writing section is not altered by this card-specific refinement.

## Verification

A focused regression test protects the shared cover-media integration, media ratio, and title/description line limits. Production build and preview checks remain required before merge; browser comparison remains part of the open M10 review.
