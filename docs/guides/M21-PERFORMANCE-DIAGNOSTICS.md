# M21 — Performance diagnostics

The manual Lighthouse workflow remains the measurement entry point. Its summary now adds an LCP diagnostics section with sample range, phase medians, and candidate LCP element when the Lighthouse JSON exposes those fields. An empty report directory now fails instead of looking like a successful baseline.

Compare the same target, Lighthouse version, runner class, and device profile. Confirm the intended page loaded rather than a Cloudflare challenge. Inspect repeatability, LCP element, and phase breakdown before proposing changes. Use CrUX/field data for real-user Core Web Vitals when available; TBT is not INP.

This milestone improves measurement quality rather than making speculative rendering or Cloudflare changes. No production deployment or security setting is changed.
