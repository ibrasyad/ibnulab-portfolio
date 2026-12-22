# Release readiness and deployment

**Status:** M9 content verification and M10 hands-on acceptance were recorded complete by the owner on 2026-12-15. Implementation has since progressed through M24. PRs #170–#174 are merged; the automated Chromium acceptance workflow passed, while hands-on cross-browser, assistive-technology, preview, and production checks remain outstanding; see the [active roadmap](../ROADMAP.md) for milestone-by-milestone status. M19's latest main-branch CI passed, but CI is not a deployment and does not substitute for live browser, responsive, accessibility, or social-crawler verification. This guide is the operational reference for preview, production deployment, browser/accessibility, and recovery checks; it is not the active milestone roadmap.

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

CSP is deliberately not enforced yet: the site has inline scripts/styles, Google Fonts, Cloudflare font delivery, and third-party embeds. A CSP must be designed from an explicit resource inventory and tested in a preview before enforcement. Build tests prove the policy is packaged, not that Cloudflare is serving it; inspect actual preview response headers before production rollout.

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
- Security headers are present on the homepage, representative HTML routes, and static assets with the intended values; no unvalidated CSP is enforced.

The GitHub CI workflow intentionally does not deploy. Deployment remains an explicit operation so a branch build cannot unexpectedly replace a live Worker or custom domain.

### Run the deployed-preview smoke test

After the preview Worker is deployed, open **Actions → Preview HTTP smoke test → Run workflow** in GitHub. Keep the default `workers.dev` preview URL (or enter another Cloudflare preview URL) and start the workflow. It performs read-only GET requests; it does not deploy, publish, or change Worker settings.

The check verifies the main public routes, representative writing posts, discovery endpoints, production canonical origin, draft exclusion from discovery output, and the HTTP 404 response for a missing route. The production-output CI suite additionally verifies every published post appears in the generated archive pages, search index, RSS, and sitemap.

### Run the production smoke test

After an approved production deployment—or when investigating a live discrepancy—open **Actions → Production HTTP smoke test → Run workflow** in GitHub. This workflow targets only `https://ibnulab.com` and performs read-only GET requests. It does not deploy or modify Cloudflare settings.

The check compares the live search index with every Writing archive page, verifies every indexed post route, checks RSS and sitemap membership, and confirms the published MDX note is present. It also checks the production canonical origin and a genuine HTTP 404. A previous M9 discrepancy should not be treated as current without fresh evidence. Cloudflare Bot Fight Mode has challenged GitHub-hosted smoke-test requests; the user elected to defer resolving this runner limitation. Treat a challenge or runner/network failure as inconclusive, not as proof that the Worker is unavailable or that public visitors are challenged. Verify in a normal browser when needed. The preview workflow only accepts HTTPS `workers.dev` hosts to prevent accidentally targeting the production domain.

## Current audit evidence and known limitations

- Main-branch CI for PR #167 passed: [workflow run #50243259723](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/50243259723). It includes build and generated-output assertions for document language, a single main landmark, headings, unique IDs, and local responsive-image asset references.
- The M18 production Lighthouse baseline is [workflow run #49736869193](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/49736869193). Desktop scores were 99–100 across the sampled pages; mobile homepage scored 87, while the other sampled mobile pages scored 97–99. The mobile homepage render-delay regression remains a measured follow-up, not a license for speculative changes.
- The M18 preview compositing experiment was closed without merging because its Lighthouse comparison was inconclusive.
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
