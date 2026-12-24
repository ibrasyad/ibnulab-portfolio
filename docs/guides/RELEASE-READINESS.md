# Release readiness and deployment

**Status:** M9–M16 owner-accepted implementation and M20–M24 closeout implementation are recorded in the [active roadmap](../ROADMAP.md). PR #181 adds metric-adjusted local fallbacks while retaining the approved Lora, Playfair Display, Dancing Script, and `display=swap` behavior. Its commit-matched preview passed CI, delayed-font browser acceptance, Chromium/Firefox/WebKit checks, actual preview HTTP/security smoke, and 30 Lighthouse audits. PR #184 adds commit-matched HTTP checks using Facebook, X, LinkedIn, and Slack crawler user agents; PR #186 adds static project-evidence and claim-boundary contracts. On 2026-12-24 the owner confirmed all five live project destinations work; the register records this as owner-reported acceptance, separate from automated content-integrity tests. Remaining gates include screen-reader review, manual Safari/Firefox visual review, professional-claim review, third-party social debugger/rendering review, and independent production route/security-header verification. The owner confirmed the production Worker serves `ea940ec4ce578492188d18157c2255957f359cc9`. The GitHub-hosted production smoke test received Cloudflare `403` with `cf-mitigated=challenge`; this is inconclusive and is not treated as a site failure. This guide remains the operational reference; it is not the active milestone roadmap.

**Current production:** [ibnulab.com](https://ibnulab.com/) is served by the `ibnulab-portfolio` Worker from the `ibrasyad/ibnulab-portfolio` repository. Shirone is retired. Ibnulab Studio is optional and publishes content to Portfolio; it is not part of the website's runtime or build.

## Automated production checks

Run from the repository root with the pinned Node.js and npm versions:

```sh
npm ci
npm test
npm run build
npm run test:production
npm run verify:release
```

- `npm test` covers content utilities, schema validation, Studio integration, and source-level security-header policy contracts.
- `npm run build` generates the static site in `dist/`.
- `npm run test:production` inspects the generated files, including the copied Cloudflare `_headers` policy. It checks required routes and discovery files, representative post routes, canonical/social/structured metadata, and draft exclusion from search, RSS, sitemap, and generated public text.

The CI workflow runs these commands in this order. The release preflight verifies Worker configuration, required public outputs, search-index/RSS/sitemap route consistency, and the required built security headers; it does not deploy. The production-output test must run after the build; it is intentionally not part of the source-only `npm test` command.

## HTTP security headers

Cloudflare Workers Static Assets reads the `public/_headers` file from the generated asset directory. The current policy applies to all static routes and includes HSTS (one year, without `includeSubDomains`), MIME-sniffing protection, clickjacking protection, a restrictive Permissions-Policy, Referrer-Policy, Cross-Origin-Opener-Policy, and legacy cross-domain policy denial.

The Content-Security-Policy is enforced through `public/_headers`. It restricts scripts to same-origin (`script-src 'self'`, with inline script attributes denied), allows the required Google Fonts stylesheet/font origins, permits the documented Looker Studio frame origins, and blocks plugins/objects. `style-src 'unsafe-inline'` remains because the current Astro output uses inline styles; this is not an inline-script exception. `upgrade-insecure-requests` is enabled. The policy is covered by source/build tests and actual commit-matched Cloudflare preview response checks. Do not broaden directives without a demonstrated resource requirement. Production response headers have not yet been independently verified after an approved production rollout.

## Cloudflare Workers deployment

The application is statically generated. `wrangler.jsonc` points the Worker static-assets binding at `./dist` and configures missing paths to use the generated `404.html` page.

For an authenticated deployment environment:

```sh
npm ci
npm run build
npx wrangler deploy
```

Wrangler authentication must be configured in the environment before deployment. The Worker name is `ibnulab-portfolio`. Confirm the account, Worker, custom-domain/route, and deployment target before running a production deployment. Do not add deployment credentials to the repository.

A preview deployment should be verified first. The deployment check should cover:
- Homepage, Writing archive, a representative post, About, and Contact.
- A genuinely missing URL returns HTTP 404 while showing the custom 404 page.
- `/robots.txt`, `/sitemap.xml`, `/rss.xml`, and `/search-index.json` return successful responses with appropriate content.
- Canonical URLs point to the intended production origin, not a preview hostname.
- Draft and future-dated posts are absent from all public discovery outputs.
- Security headers, including the enforced CSP, are present on the homepage, representative HTML routes, and static assets with the intended values in commit-matched preview verification.

The GitHub CI workflow intentionally does not deploy. Deployment remains an explicit operation so a branch build cannot unexpectedly replace a live Worker or custom domain.

### Run the deployed-preview smoke test

After the preview Worker is deployed, open **Actions → Preview HTTP smoke test → Run workflow** in GitHub. Keep the default `workers.dev` preview URL (or enter another Cloudflare preview URL) and start the workflow. It performs read-only GET requests; it does not deploy, publish, or change Worker settings.

The check verifies the main public routes, representative writing posts, discovery endpoints, production canonical origin, draft exclusion from discovery output, and the HTTP 404 response for a missing route. The browser-acceptance workflow (including merged PR #184) requests representative pages and their social images using Facebook, X, LinkedIn, and Slack crawler user agents; it verifies Open Graph/Twitter metadata, canonical production URLs, image response status, and image content type. This automated HTTP compatibility check passed on the merged main commit. It does not prove that Facebook, X, LinkedIn, or Slack's own sharing debugger or client renders the card correctly. This is an HTTP compatibility smoke test, not proof that a third-party sharing debugger or live platform preview renders the card correctly. The production-output CI suite additionally verifies every published post appears in the generated archive pages, search index, RSS, and sitemap.

### Run the production smoke test

After an approved production deployment—or when investigating a live discrepancy—open **Actions → Production HTTP smoke test → Run workflow** in GitHub. This workflow targets only `https://ibnulab.com` and performs read-only GET requests. It does not deploy or modify Cloudflare settings.

The check compares the live search index with every Writing archive page, verifies every indexed post route, checks RSS and sitemap membership, and confirms the published MDX note is present. It also checks the production canonical origin and a genuine HTTP 404. A previous M9 discrepancy should not be treated as current without fresh evidence. Cloudflare Bot Fight Mode has challenged GitHub-hosted smoke-test requests; the user elected to defer resolving this runner limitation. Treat a challenge or runner/network failure as inconclusive, not as proof that the Worker is unavailable or that public visitors are challenged. Verify in a normal browser when needed. The preview workflow only accepts HTTPS `workers.dev` hosts to prevent accidentally targeting the production domain.

## Current audit evidence and known limitations

- Main-branch CI for PR #167 passed: [workflow run #50243259723](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/50243259723). It includes build and generated-output assertions for document language, a single main landmark, headings, unique IDs, and local responsive-image asset references.
- The M18 production Lighthouse baseline is [workflow run #49736869193](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/49736869193). Its font-related CLS regression was subsequently addressed in PR #181 with metric-adjusted local fallbacks. The 30-audit preview batch recorded mobile CLS medians of 0.010 on the homepage and 0.001 on About, down from 0.218 and 0.254. These are preview Lighthouse lab results, not CrUX field data; production field performance has not yet been measured after rollout.
- The M18 preview compositing experiment was closed without merging because its Lighthouse comparison was inconclusive. The later, separate font-fallback change in PR #181 passed repeatable preview and delayed-font acceptance and is now merged.
- GitHub Actions CI intentionally does not deploy. A successful CI run does not establish that the latest commit is serving on `ibnulab.com`.
- Cloudflare Bot Fight Mode has challenged hosted smoke-test requests. Do not change Cloudflare security settings or add a bypass as part of routine verification.

## Browser and accessibility review

Automated build tests cannot establish real browser accessibility or responsive quality. Before release, test the preview at approximately 320–375 px (small mobile), 390–430 px (large mobile), 768 px (tablet), 1024 px (small desktop), and 1440 px (wide desktop).

Check:
- Header, mobile navigation, search dialog, archive filters, pagination, article TOC, forms/links, and footer.
- Keyboard-only operation, visible focus, logical focus order, Escape behavior, and focus return after closing overlays.
- Screen-reader landmarks, headings, link names, form labels, active navigation state, and search result announcements.
- Reduced-motion preference and browser zoom up to 200%.
- No horizontal overflow, clipped content, broken media, or overlap at the tested widths.
- Current stable Chromium, Firefox, and Safari/WebKit where available.

Record the browser/device, viewport, result, and any issue. Do not treat source inspection or CI success as a substitute for this manual review.

## Production change and recovery

Portfolio is already the production website. There is no parallel Shirone run, no Shirone publishing destination, and no domain cutover remaining in this project.

Before a production deployment:
1. Confirm the intended commit is on `main` and its GitHub CI run passed.
2. Confirm the Worker/account and production domain target in Cloudflare. Record the currently active Worker deployment/version so recovery has a known target.
3. Deploy and smoke-test a preview Worker first. Preview verification must not change the production domain.
4. Obtain explicit approval before deploying to the production Worker.
5. After deployment, verify the homepage, Writing archive, representative posts, About, Contact, 404 status, canonical origin, search index, RSS, sitemap, robots, security headers, and legacy redirects.
6. Record the deployed commit/version and the verification result.

The repository's GitHub CI workflow intentionally does not deploy. Production deployment is an explicit operation; a successful GitHub build does not mean the live site has changed.

If a production deployment needs to be rolled back:
- Use the Cloudflare dashboard's available deployment/version rollback controls to restore the recorded last-known-good Worker version, or rebuild and deploy the recorded last-known-good Portfolio commit.
- Verify the production routes and discovery outputs after recovery.
- Do not repoint Studio to Shirone or restore the retired Shirone Worker as an implicit rollback step.
- Preserve Git history and content; rollback must not delete repositories or published source files.

Never place Cloudflare credentials or API tokens in the repository.

## Release sign-off

Retain the following evidence for future production deployment and recovery reviews:
- [ ] CI source tests and production-output checks pass on the release candidate.
- [ ] Responsive and cross-browser review is recorded.
- [ ] Keyboard and screen-reader review is recorded.
- [ ] Cloudflare preview deployment and HTTP smoke checks pass.
- [ ] Security headers are verified on actual preview Worker responses.
- [ ] Canonical origin, sitemap, RSS, robots, and 404 status are verified on the deployed Worker.
- [ ] Setup, configuration, authoring, deployment, upgrade, and recovery documentation is current.
- [ ] The production Worker deployment/version and target commit are recorded.
- [ ] Rollback path is documented and understood.
- [ ] The user explicitly approves any production deployment.

No production deployment is authorized by this checklist alone.
