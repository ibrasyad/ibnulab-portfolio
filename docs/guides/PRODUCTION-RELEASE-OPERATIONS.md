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

The release preflight verifies the generated public routes and discovery files, checks every published search-index entry has a generated route represented in RSS and sitemap, confirms the custom 404 is noindex, and validates the Worker name/assets/404 configuration. It does not authenticate to Cloudflare or deploy anything.

## Preview-first release sequence

1. Confirm the candidate commit is on `main` and all CI checks pass.
2. In Cloudflare, confirm the account, `ibnulab-portfolio` Worker, and intended `workers.dev` preview target.
3. Build and deploy a preview only. Never point the preview at the production custom domain.
4. Run the read-only **Preview HTTP smoke test** against the preview URL.
5. Manually inspect Home, Writing, a representative article, About, Contact, and a genuine missing URL in a normal browser.
6. Record the preview URL, commit SHA, Worker version, test result, and any accepted limitation.
7. Obtain explicit owner approval before running `npx wrangler deploy` against the production Worker.

The repository has no automatic production deployment workflow. CI and release preflight do not deploy, publish, change Cloudflare settings, or alter the production domain.

## Production verification

After an approved production deployment, record the active Worker version and commit. Run the read-only **Production HTTP smoke test** and verify the public routes, 404 status, canonical origin, robots, sitemap, RSS, and search index. The hosted smoke runner has previously encountered Bot Fight Mode challenges; a challenge is inconclusive and must not be treated as proof of an outage or bypassed by weakening security.

## Recovery

Before deployment, record the last-known-good Worker version. If the new version is defective, use Cloudflare's deployment/version controls to restore that recorded version, or redeploy the recorded last-known-good commit after confirming the target. Then rerun production smoke checks and normal-browser verification. Preserve Git history and published content; never repoint Studio to retired Shirone as an implicit rollback.

Never commit Cloudflare credentials, API tokens, or local `.dev.vars` files.
