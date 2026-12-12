# M11 — Responsive article image grids

**Date:** 2026-12-12  
**Status:** Implemented; awaiting CI and Cloudflare preview verification.

## Finding

Article image grids support up to four author-selected columns. The article stylesheet kept those column counts unchanged at narrow viewport widths, which could leave three- or four-column images cramped on phones even though the overall article layout stacks.

## Change

- Preserve the author's selected grid layout on wider screens.
- At 700px and below, reduce three- and four-column article image grids to two columns.
- Preserve intentional one- and two-column layouts.
- Keep image fit modes and aspect-ratio behavior unchanged.

A focused regression test protects the responsive override. Real device/browser verification remains open under M10.
