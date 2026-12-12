# M11 — Archive filter current-page semantics

**Date:** 2026-12-12  
**Status:** Implemented; awaiting CI and Cloudflare preview verification.

The archive filter navigation already provided a visible active style. It now also marks the active All writing, category, or tag destination with `aria-current="page"`, so assistive technology can identify the current location without relying on color alone.

A focused regression test protects all three states. No filter destinations or taxonomy behavior change.
