# M11 — Lightbox thumbnail keyboard focus

**Date:** 2026-12-12  
**Status:** Implemented; awaiting CI and Cloudflare preview verification.

When a thumbnail is selected, the lightbox rebuilds its thumbnail controls to mark the newly active image. Rebuilding those controls previously removed the focused button from the document, dropping keyboard focus. The lightbox now restores focus to the newly active thumbnail after updating the selection. Navigation from other controls is unchanged.

A focused regression test protects the behavior.
