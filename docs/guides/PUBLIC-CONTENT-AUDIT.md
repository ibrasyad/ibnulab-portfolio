# Public content and SEO audit

The generated site is the public contract. This audit runs after `astro build` and checks all generated HTML plus every published search-index entry.

## Automated checks

- Every HTML document has an absolute canonical URL on the production origin, a meta description, Open Graph title/URL, and Twitter card declaration.
- Open Graph URL must match the canonical URL.
- Every published search-index record has title, description, category, URL, publication date, and searchable content.
- Every indexed article route has matching canonical/social URL metadata, a social image with descriptive alternative text, and valid JSON-LD containing Article and BreadcrumbList entities.
- Existing production-output checks continue to verify archive, RSS, sitemap, draft exclusion, taxonomy routes, and case-study evidence.

## Human content review

Automated metadata checks cannot verify whether a professional claim is accurate or whether an external demo still works. For each featured case study, manually confirm:
- The live demo, source repository, dataset, and presentation links still point to the intended public resource.
- The article accurately distinguishes implemented outcomes from recommendations, projections, or modeled estimates.
- Dataset provenance and synthetic-vs-real data are stated clearly.
- Screenshots and charts are current, legible, and have meaningful alt text.
- No draft, private information, or unapproved contact destination is exposed.

Do not invent missing project evidence. If a resource is unavailable, keep the claim appropriately scoped and record the limitation instead of fabricating a link.
