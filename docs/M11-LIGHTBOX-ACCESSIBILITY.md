# M11 — Lightbox description announcement

**Status:** Implemented; awaiting CI and Cloudflare preview verification.

The article image lightbox displayed the source image's alternative text both as the enlarged image's accessible name and as its visible figure caption. Assistive technology could therefore announce the same description twice.

The enlarged image is now decorative within the dialog because the adjacent visible caption already provides the description. The original article image remains fully described and keyboard-operable; thumbnail controls retain their descriptive labels. A regression test protects the single-announcement behavior.

No image content, captions, navigation, or focus-restoration behavior changes.
