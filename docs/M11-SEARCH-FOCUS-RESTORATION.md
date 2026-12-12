# M11 — Search dialog focus restoration

**Status:** Merged and verified in Portfolio PR #103. GitHub Actions and Cloudflare Workers Builds preview both passed.

The global search dialog previously returned focus to the header search button after every close, including when a visitor opened it with Ctrl/⌘K from another control or link. It now records the invoking element and restores focus there when that element remains available. If the previous focus target was inside the mobile navigation that gets closed, or is otherwise unavailable, focus safely returns to the search button.

The change preserves native dialog behavior, Escape/backdrop/close-button dismissal, and existing keyboard shortcuts. A regression test covers the focus-return logic.
