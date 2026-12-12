# M11 — Homepage responsive grid alignment

**Date:** 2026-12-12  
**Status:** Implemented; awaiting CI and Cloudflare preview verification.

## Finding

The homepage used three Recent writing columns down to 801px, then switched to two. The accepted homepage specification defines three columns from 1,024px, two columns from 640–1,023px, and one column below 640px. The 801–1,023px range therefore did not match the documented tablet layout.

## Change

- Keep three columns at 1,024px and wider.
- Switch to two columns at 1,023px and below.
- Preserve the existing one-column narrow-mobile layout.
- Leave the hero, featured post, section spacing, and navigation breakpoints unchanged; this is a targeted grid correction.

A regression test reads the documented breakpoint requirement and verifies the homepage CSS implements the corresponding column transitions. Browser/device review remains open under M10.
