# Release readiness and deployment

**Status:** M9 content verification is in progress. This guide remains the operational reference for deployed-preview, browser/accessibility, and release checks; it is not the active milestone roadmap.

## Automated production checks

Run from the repository root with the pinned Node.js and npm versions:

```sh
npm ci
npm test
npm run build
npm run test:production
```

- `npm test` covers content utilities, schema validation, and the Studio adapter.
- `npm run build` generates the static site in `dist/`.
- `npm run test:production` inspects the generated files. It checks required routes and discovery files, representative post routes, canonical/social/structured metadata, and draft exclusion from search, RSS, sitemap, and generated public text.

The CI workflow runs these commands in this order. The production-output test must run after the build; it is intentionally not part of the source-only `npm test` command.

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

The GitHub CI workflow intentionally does not deploy. Deployment remains an explicit operation so a branch build cannot unexpectedly replace a live Worker or custom domain.

### Run the deployed-preview smoke test

After the preview Worker is deployed, open **Actions → Preview HTTP smoke test → Run workflow** in GitHub. Keep the default `workers.dev` preview URL (or enter another Cloudflare preview URL) and start the workflow. It performs read-only GET requests; it does not deploy, publish, or change Worker settings.

The check verifies the main public routes, representative writing posts, discovery endpoints, production canonical origin, draft exclusion from discovery output, and the HTTP 404 response for a missing route. It only accepts HTTPS `workers.dev` hosts to prevent accidentally targeting the production domain. If Cloudflare's bot protection blocks GitHub-hosted runners, treat that as an inconclusive automated check and complete the HTTP checks in a normal browser instead; a runner failure is not proof that the Worker is unavailable.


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

## Migration and rollback

The existing Shirone site and Studio publishing destination remain authoritative during the parallel run. Do not change Studio's publishing target as part of a preview deployment.

Before cutover:
1. Record the currently live Shirone URL, its deployment/repository/branch, and the current Studio publishing configuration.
2. Deploy the portfolio to a separate preview Worker or hostname.
3. Publish representative content through the portfolio workflow and verify the generated output.
4. Compare key routes and content on the old and new sites; check redirects or URL differences.
5. Confirm the rollback operator and procedure. Keep the Shirone repository, deployment, and Studio destination unchanged until the new site is accepted.
6. Only after explicit approval, change the publishing destination and production routing/domain.
7. Verify the production domain and publishing workflow immediately after cutover.

Rollback means restoring the previous production routing/deployment and returning Studio to its recorded Shirone destination. Preserve the portfolio repository and preview deployment; rollback must not delete content or repositories.

## Release sign-off

Retain the following evidence for future deployment or cutover reviews:
- [ ] CI source tests and production-output checks pass on the release candidate.
- [ ] Responsive and cross-browser review is recorded.
- [ ] Keyboard and screen-reader review is recorded.
- [ ] Cloudflare preview deployment and HTTP smoke checks pass.
- [ ] Canonical origin, sitemap, RSS, robots, and 404 status are verified on the deployed Worker.
- [ ] Setup, configuration, authoring, deployment, upgrade, and recovery documentation is current.
- [ ] Parallel-run comparison is complete.
- [ ] Rollback path is documented and understood.
- [ ] User explicitly approves any production cutover.

No production cutover is authorized by this checklist alone.
