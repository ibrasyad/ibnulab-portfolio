# Public content and SEO audit

The generated site is the public contract. This audit runs after `astro build` and checks all generated HTML plus every published search-index entry.

## Automated checks

- Every HTML document has an absolute canonical URL on the production origin, a meta description, Open Graph title/URL, and Twitter card declaration.
- Open Graph URL must match the canonical URL.
- Every published search-index record has title, description, category, URL, publication date, and searchable content.
- Every indexed article route has matching canonical/social URL metadata, a social image with descriptive alternative text, and valid JSON-LD containing Article and BreadcrumbList entities.
- Existing production-output checks continue to verify archive, RSS, sitemap, draft exclusion, taxonomy routes, and case-study evidence.
- `tests/project-evidence.test.mjs` preserves the primary demo/source/data/presentation destinations for five public case studies and guards the wording around modeled outcomes, synthetic records, and collection-time limitations. See the [project evidence register](PROJECT-EVIDENCE-REGISTER.md).

## Human content review

Automated metadata and link-presence checks cannot verify whether a professional claim is accurate or whether an external demo still works. For each featured case study, manually confirm:
- The live demo, source repository, dataset, and presentation links still point to the intended public resource and are accessible without privileged credentials.
- The article accurately distinguishes implemented outcomes from recommendations, projections, or modeled estimates.
- Dataset provenance and synthetic-vs-real data are stated clearly.
- Screenshots and charts are current, legible, and have meaningful alt text.
- No draft, private information, or unapproved contact destination is exposed.

The project evidence register records which repository artifacts were inspected and which third-party destinations still need owner review. A passing static link contract is not an uptime or end-to-end application check.

Do not invent missing project evidence. If a resource is unavailable, keep the claim appropriately scoped and record the limitation instead of fabricating a link.
