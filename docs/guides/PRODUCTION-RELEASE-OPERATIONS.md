# Production release operations

## Preflight

Use the repository-pinned Node.js and npm versions. A release candidate must pass:

```sh
npm ci --no-audit --no-fund
npm test
npm run build
npm run test:production
npm run verify:release
```

The release preflight verifies the generated public routes and discovery files, checks every published search-index entry has a generated route represented in RSS and sitemap, confirms the custom 404 is noindex, validates the Worker name/assets/404 configuration, and checks that the complete security-header policy is present in the built `dist/_headers` file. It does not authenticate to Cloudflare or deploy anything.

## HTTP security headers

The Cloudflare Workers Static Assets policy is maintained in `public/_headers` and copied into `dist/_headers` during the Astro build. The current policy applies to all static routes and sets:

- `Strict-Transport-Security: max-age=31536000` (one year; no `includeSubDomains` until every subdomain has been explicitly audited).
- `X-Content-Type-Options: nosniff`.
- `X-Frame-Options: DENY`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `Permissions-Policy` disables camera, microphone, geolocation, payment, and USB access.
- `Cross-Origin-Opener-Policy: same-origin`.
- `X-Permitted-Cross-Domain-Policies: none`.

The enforced Content Security Policy is maintained alongside the other response headers. It defaults to same-origin resources; restricts executable scripts to same-origin files; blocks plugin content, inline event handlers, framing of the portfolio, and untrusted base URLs; allows the known Google Fonts stylesheet/font origins; and permits the verified Looker Studio dashboard frame. `style-src` retains `unsafe-inline` for Astro's generated component styles and runtime style attributes; scripts do not receive that exception, and `unsafe-eval` is not enabled. Images allow HTTPS origins because published Markdown can contain externally hosted images. `connect-src` remains same-origin. The CSP is tested against production routes in Chromium, Firefox, and WebKit, including the Gold Tracker dashboard page. Any new third-party embed, font, script, or API origin must be reviewed and added deliberately rather than broadening directives to `*`.

Before production rollout, verify the actual response headers on a Cloudflare preview Worker with `curl -sSI https://PREVIEW_HOST/` and representative asset/article routes. Confirm the enforced CSP is present on both HTML and static assets and inspect browser console/CSP violations on the Gold Tracker dashboard page. Confirm that the expected values are returned by the deployed Worker, not merely present in the repository build output. Also verify HSTS is returned only over HTTPS. Static build checks cannot establish deployed response behavior.

## Preview-first release sequence

1. Confirm the candidate commit is on `main` and all CI checks pass.
2. In Cloudflare, confirm the account, `ibnulab-portfolio` Worker, and intended `workers.dev` preview target.
3. Build and deploy a preview only. Never point the preview at the production custom domain.
4. Run the read-only **Preview HTTP smoke test** against the preview URL.
5. Manually inspect Home, Writing, a representative article, About, Contact, and a genuine missing URL in a normal browser.
6. Inspect security headers on the preview homepage and representative routes; confirm the enforced CSP causes no browser violations or cross-origin breakage, including the Looker Studio embed.
7. Record the preview URL, commit SHA, Worker version, test result, and any accepted limitation.
8. Obtain explicit owner approval before running `npx wrangler deploy` against the production Worker.

The repository has no automatic production deployment workflow. CI and release preflight do not deploy, publish, change Cloudflare settings, or alter the production domain.

## Production verification

After an approved production deployment, record the active Worker version and commit. Run the read-only **Production HTTP smoke test** and verify the public routes, 404 status, canonical origin, robots, sitemap, RSS, and search index. Verify the security headers on the homepage, an article, and a static asset. The hosted smoke runner has previously encountered Bot Fight Mode challenges; a challenge is inconclusive and must not be treated as proof of an outage or bypassed by weakening security.

## Recovery

Before deployment, record the last-known-good Worker version. If the new version is defective, use Cloudflare's deployment/version controls to restore that recorded version, or redeploy the recorded last-known-good commit after confirming the target. Then rerun production smoke checks and normal-browser verification. Preserve Git history and published content; never repoint Studio to retired Shirone as an implicit rollback.

Never commit Cloudflare credentials, API tokens, or local `.dev.vars` files.
