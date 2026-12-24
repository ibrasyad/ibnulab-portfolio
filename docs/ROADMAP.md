# Roadmap

This is the active delivery roadmap for the Ibnulab Website Portfolio. It supersedes the original M0–M6 implementation sequence in `IMPLEMENTATION-PLAN.md`. The original implementation has progressed through M19; the final M20–M24 completion sequence is tracked below. M17 is intentionally not reconstructed here without a verified milestone record. **Implementation status and hands-on acceptance status are separate:** merged PRs and green CI do not prove browser, production, or owner verification.

## Current status

| Milestone | Focus | Status |
|---|---|---|
| M8 | Content migration — Shirone → Portfolio | Complete |
| M9 | Content verification — posts, assets, URLs, Studio compatibility | Complete — owner confirmed consolidated browser and Studio checks passed (2026-12-15) |
| M10 | Post-launch review and improvement discovery | Complete — owner accepted the consolidated visual and interaction review (2026-12-15) |
| M11 | High-impact UX and design implementation | Complete — implementation and owner acceptance confirmed (2026-12-15) |
| M12 | Content, case studies, and portfolio refinement | Complete — published-site acceptance and public email, LinkedIn, and GitHub links confirmed |
| M13 | Performance, SEO, and discoverability | SEO/discovery implementation complete; production baseline captured; font-related CLS regression mitigated by PR #181 in preview; production field verification remains outstanding |
| M14 | Responsive visual refinement | Complete — owner confirmed responsive acceptance (2026-12-15) |
| M15 | Article reading experience and content controls | Complete — production-output regression and owner article QA passed (2026-12-15) |
| M16 | Visual identity and media | Core visual identity and media acceptance complete (2026-12-15); dedicated social-preview fallback artwork implemented; HTTP crawler compatibility verified in PR #184; third-party debugger/client rendering remains unverified |
| M18 | Production audit and performance verification | Audit complete; baseline recorded; font-related CLS mitigation merged in PR #181 with repeatable preview evidence; production field verification and Bot Fight Mode runner limitation remain documented |
| M19 | Portfolio quality, positioning, and production-output hardening | Implementation merged through PR #167; main-branch CI passed; manual/live verification remains distinct |
| M20 | Browser quality and release acceptance | Merged as `e26b44b298cf576de5f88a484c26193005c84107`; PR browser workflow #50277323743 passed (six viewports, mobile navigation/search journeys, and axe serious/critical checks); manual Firefox/Safari and assistive-technology review remain outstanding |
| M21 | Performance and optimization | Merged as `1290f290f5aae3660de1d1407035279e5a45d28e`; CI run #50275897266 passed; LCP diagnostics added; PR #181 subsequently reduced preview mobile CLS while preserving approved typefaces |
| M22 | Content, SEO, and completeness | Implementation merged; all five live project destinations owner-confirmed working on 2026-12-24; claim accuracy and external evidence boundaries remain separately tracked |
| M23 | Production reliability and operations | Merged as `97a220371314a9a0527c2a56907dc0353cb09249`; CI run #50276990325 passed; preview/production verification remains outstanding and no deployment is authorized |
| M24 | Final acceptance and project closure | Merged as `7c1c9b8e781a1a1acb9902280ca2a5e8b07babf7`; final acceptance gate is documented, but project closure remains conditional on all hands-on and production evidence |

**Working priority:** M20–M24 implementation is merged, and PR #181 adds evidence-backed font fallback stabilization. The owner confirmed all five live project destinations work on 2026-12-24; see the project evidence register. Remaining acceptance gaps are screen-reader review, manual Safari/Firefox visual review, professional-claim accuracy review, third-party social debugger rendering, and independent production route/security-header verification. The owner confirmed production serves `ea940ec4ce578492188d18157c2255957f359cc9`. The GitHub-hosted production smoke request is blocked by Cloudflare Managed Challenge and remains inconclusive; do not weaken Cloudflare protections or add a bypass. Do not treat preview results as production field data. Public email, LinkedIn, and GitHub destinations were approved and merged in PR #150.

## M8 — Content migration

**Status: Complete.** PR #10 delivered the migration; PR #11 was a merged lightbox caption/thumbnail follow-up.

## M9 — Content verification

**Status: Complete (owner acceptance recorded 2026-12-15).** The owner confirmed the consolidated browser and Studio checklist passed. Automated coverage protects the migrated content/discovery contract, production routes/assets, archive/search/RSS/sitemap consistency, MDX output, legacy redirect configuration, and Studio adapter/schema behavior. The owner previously confirmed that the live sitemap is valid XML and includes all 12 published article URLs; the owner now confirms the consolidated archive/search/RSS, MDX detail-route, and legacy-redirect browser checks passed.

The production smoke workflow has previously been challenged by Cloudflare's original Bot Fight Mode with Managed Challenge. Treat a blocked runner as inconclusive; do not weaken protection or add a secret-header bypass. The owner confirms hands-on Studio verification passed, including independent Featured/Pinned load-edit-save-reload and Media/Publishing workflows. The owner previously identified `testing-new-post` as an intentional public testbench, then later cleaned up published-post statuses. Treat the current publication state as owner-controlled and authoritative: do not assume that testbench remains public, republish it, or otherwise change publishing status without approval. `Project` is the canonical category; legacy `Projects` is consolidated into it. M9 exit criteria are recorded as owner-verified complete.

**Outcome:** Verify migrated posts and metadata, media and alt text, URLs and discovery, Studio authoring/publishing compatibility, and regression behavior.

**Exit criteria:** Migrated posts render correctly; referenced assets resolve; legacy URLs and discovery surfaces behave correctly; representative Studio publishing succeeds; automated and browser regression checks pass.

## M10 — Post-launch review and improvement discovery

**Status: Complete (owner acceptance recorded 2026-12-15).** The owner confirmed the consolidated visual and interaction review passed. The source-level comparison and prioritized backlog are recorded in [M10-POST-LAUNCH-AUDIT.md](M10-POST-LAUNCH-AUDIT.md). M11–M15 implementation has since been delivered. The owner confirms the consolidated accepted-reference visual and interaction review passed. Later implementation does not waive M9/M10 checks.

**Exit criteria:** A reviewed, prioritized backlog with clear rationale and documented disposition of outstanding acceptance checks.

## M11 — High-impact UX and design implementation

**Implementation complete** across merged PRs #79–#97. Work includes homepage Featured/Recent ordering, header settings and mobile-menu modes, search states, accepted text-only wordmark, homepage composition, taxonomy pagination, combined archive filters, and responsive/accessibility refinements. Regression tests run in standard CI.

**Acceptance complete (2026-12-15):** The owner confirmed the consolidated visual and interaction checklist passed. Do not reopen implementation without new evidence.

## M12 — Content, case studies, and portfolio refinement

**Status: Complete for delivered content and owner-verified published-site acceptance (2026-12-15).** Studio/portfolio workflow improvements have been delivered, including shared Media Library upload/reuse and safe deletion (PR #100), plus subsequent Studio/Portfolio workflow and editorial refinements. The delivered content scope and published-site acceptance have been confirmed by the owner:
- Adapt the legacy About biography into the accepted first-person, conversational structure, preserving only verified experience and outcomes.
- Refine Contact copy and add only explicitly approved public contact/profile links. No backend form is required.
- Move the legacy Gold Price Tracker Looker Studio dashboard experience into its related article, with an accessible title, direct-open link, responsive presentation, and graceful fallback. Do not recreate a standalone dashboard route.
- Refine priority case studies and supporting media, context, outcomes, and links.

**Delivered:** PR #130 adapts the About biography from the legacy source, refines Contact copy, and embeds the existing Looker Studio dashboard in the Gold Price Tracker article with a responsive frame and direct-open fallback. PR #132 clarifies the public TheLook Ecommerce dataset context, labels GMV uplift as modeled projections, and refines the Passenger Satisfaction case-study description and cover alt text. Genuine `updatedAt` dates were added to the edited articles.

**Owner-approved public contact destinations:** Email, LinkedIn, and GitHub were approved by the owner and published in PR #150.

Do not invent personal facts or publish unapproved contact details.

**Exit criteria:** Priority content and case studies are complete, accurate, coherent, and verified in the published site.

## M13 — Performance, SEO, and discoverability

**SEO/discovery implementation complete** in merged PRs #121–#122. Changes include newest-first RSS independent of archive pinning, sitemap coverage for taxonomy and paginated archive routes, corrected archive canonicals, canonical plus `noindex,follow` on 404, and article social metadata using cover images/alt text with a configurable fallback. Automated production-output checks cover these contracts.

**Performance measurement now has a production baseline:** the M18 audit records the latest production run and its mobile homepage render-delay issue. The baseline is evidence for prioritizing future work, not justification for speculative changes. See the M18 section below. A dedicated 1200×630 editorial social-preview fallback is implemented; external crawler compatibility remains unverified.

**Exit criteria:** SEO/discovery contracts are verified; performance baseline and justified changes are documented; no regressions are introduced.

## M14 — Responsive visual refinement

**Implementation complete.** PR #123 refines homepage responsive composition, including mobile hero treatment and Recent Writing layout. PR #124 refines archive filters and article reading rhythm. CI passed and PR previews were reported deployed.

**Acceptance complete (2026-12-15):** The owner confirmed the consolidated responsive checklist passed.

## M15 — Article reading experience and content controls

**Implementation complete.** PR #125 adds optional per-post `toc` behavior: `true` forces a TOC when eligible headings exist, `false` suppresses it, and omission preserves the automatic threshold. PR #126 emits Schema.org `dateModified` only for genuinely updated posts. Both PRs passed CI and their Cloudflare previews were confirmed deployed; post-merge main CI and Workers Build passed. PR #147 adds production-output regression assertions for the exact `datePublished`/`dateModified` values on a genuinely updated post and confirms `dateModified` is omitted for a post without `updatedAt`.

**Acceptance complete (2026-12-15):** The owner confirmed the article reading-controls checklist passed; PR #147 also protects the structured-data behavior in CI.

## M16 — Visual identity and media

**Core implementation and owner acceptance complete (2026-12-15).** The dedicated homepage hero artwork is merged, deployed, and visually accepted by the owner. Its full-width background treatment fades naturally into the paper-toned hero area. The text-only lowercase `ibnulab.` wordmark and typographic `i` favicon are implemented. The five shared palette tokens now match the accepted reference (PR #143), and the repository asset inventory is reconciled. Responsive/media acceptance is confirmed by the owner. A dedicated site-wide social-preview fallback artwork is implemented and deployed. PR #184's automated Facebook, X, LinkedIn, and Slack crawler-user-agent HTTP smoke passes; actual third-party debugger/client rendering remains unverified. The touch icon is deferred; the current favicon is intentionally a lightweight SVG browser icon.

**Scope and deliverables:**
- Audit existing post covers, project screenshots, illustrations, and reusable media; record gaps, quality, usage, and ownership/approval needs.
- Homepage hero: complete. Retain the dedicated editorial workspace artwork; it is a full-section background with right-side visual weight and a natural fade toward the headline. Do not replace it with a post cover or generic stock image.
- Preserve the accepted lowercase text-only `ibnulab.` Playfair Display header wordmark. Explore refinements only if they retain this direction; do not introduce a standalone symbol without owner approval.
- Favicon: complete using the approved typography-derived `i` mark. Touch icon: deferred; add a dedicated raster touch icon only if it materially improves cross-device presentation.
- Add a dedicated site-wide social-preview fallback while retaining per-article cover images and existing metadata behavior; verify social crawler rendering in preview.
- Improve consistency of article covers and case-study/project media; prioritize authentic project screenshots and explanatory visuals over decoration.
- Consider an About portrait/illustration only if the owner supplies or approves the source; never invent a personal likeness.
- Ensure responsive crops, optimized formats/sizes, meaningful alt text, accessible contrast, and reusable Media Library organization.

**Acceptance criteria:** The owner-approved hero and wordmark remain consistent with the reference; shared palette tokens match the documented values; favicon is implemented and touch icon is explicitly deferred; social fallback is implemented and external crawler rendering is checked in preview; key content images are coherent and correctly rendered across breakpoints; no duplicate or unapproved personal imagery is introduced.

**Dependencies and boundaries:** M10's accepted visual reference remains the design authority. The existing text-only wordmark and dedicated homepage hero are accepted; do not replace them with generic logo artwork or post imagery. The dedicated site-wide social preview fallback is implemented; retain per-article cover precedence and verify preview crawler rendering.

## M18 — Production audit and performance verification

**Status: Audit complete; follow-ups explicitly deferred.** The production Lighthouse baseline was captured in the [M18 baseline workflow](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/49736869193). Median-of-up-to-three-run scores were desktop 99–100 across the five sampled pages and mobile 87 on the homepage, 97–99 on the other four pages. The mobile homepage LCP was 2,972 ms; CLS was 0. The hero image is already high-priority/eager and approximately 81 KB. The measured deterioration was predominantly render delay rather than image transfer; Cloudflare JavaScript Detection was observed during runs and is a possible confounder, not a proven cause.

No speculative hero or Cloudflare-security changes were made in the original M18 audit. The preview comparison for the mobile compositing experiment was inconclusive because results regressed broadly across unrelated pages and preview font delivery differs from production; PR #162 was closed without merging. A later, separately measured font fallback fix was merged in PR #181; it retains the existing web-font families and `display=swap` behavior. Its 30-audit preview batch reduced mobile homepage CLS from 0.218 to 0.010 and About CLS from 0.254 to 0.001. These are lab results, not post-deployment field measurements.

The production smoke workflow has received Cloudflare Bot Fight Mode Managed Challenges from GitHub-hosted runners. The user chose to defer solving that runner limitation. Treat blocked runner results as inconclusive; do not weaken Cloudflare protection or introduce a bypass without explicit approval.

**Exit outcome:** A reproducible production baseline and known limitations are documented. Further optimization requires repeatable evidence and a scoped proposal.

## M19 — Portfolio quality, positioning, and production-output hardening

**Implementation merged through PRs #163–#167.** These changes sharpen the portfolio's data-analyst/technology-educator positioning, improve project evidence and links, update article structured data and taxonomy descriptions, strengthen accessibility and homepage contact conversion, and extend generated-output regression checks.

- [PR #163](https://github.com/ibrasyad/ibnulab-portfolio/pull/163): clearer professional positioning and stronger case studies.
- [PR #164](https://github.com/ibrasyad/ibnulab-portfolio/pull/164): GroceryLab v1.0.0 case study with live app/source links, Gold Tracker source link, About project examples, and font-loading regression protection.
- [PR #165](https://github.com/ibrasyad/ibnulab-portfolio/pull/165): Article/BreadcrumbList JSON-LD graph, author identity links, dynamic category/tag descriptions, and project cross-links.
- [PR #166](https://github.com/ibrasyad/ibnulab-portfolio/pull/166): WCAG AA sage text contrast, secondary homepage contact CTA, 44px target assertions, and mobile-navigation keyboard regressions.
- [PR #167](https://github.com/ibrasyad/ibnulab-portfolio/pull/167): generated HTML language/main/heading/unique-ID checks, local responsive-image asset integrity checks, and a fix for already-encoded media paths.

PR #167 merged to main as commit `44a06acbf1a4da6410dad3059d3db037fe6b5efb`. Post-merge CI [run #50243259723](https://github.com/ibrasyad/ibnulab-portfolio/actions/runs/50243259723) completed successfully. This establishes automated source/build/production-output checks only; it does not prove that a Cloudflare deployment occurred or replace live browser and assistive-technology review.

**Remaining verification:** confirm the deployed site reflects the merged commit; perform recorded responsive/cross-browser and keyboard/screen-reader review; verify social crawler rendering; and retain the known Bot Fight Mode runner limitation. Do not deploy to production without explicit approval.

## Working rules

- Distinguish implementation completion from hands-on acceptance.
- Keep implementation status and owner acceptance evidence distinct; record acceptance only when the owner confirms the relevant checks.
- Do not treat a follow-up fix as completion of another milestone's deliverable.
- Do not change published content, production settings, or Cloudflare security without explicit approval.
- Prefer evidence from source, CI, deployed previews, and real publishing/browser workflows.
- Keep PR scope focused and state whether it changes implementation, documentation, or acceptance status.

## M20 — Browser quality and release acceptance

**Merged implementation:** [PR #170](https://github.com/ibrasyad/ibnulab-portfolio/pull/170), commit `e26b44b298cf576de5f88a484c26193005c84107`. Its Chromium workflow for Home, Writing, About, and Contact across 320, 375, 390, 768, 1024, and 1440 CSS-pixel viewports; checks the primary landmark, H1, horizontal overflow, mobile navigation Escape/focus return, search results/focus return, and axe-core WCAG 2.1 A/AA serious/critical findings.

**Acceptance still required:** Green browser workflow; fix any confirmed defects; hands-on Firefox and Safari/WebKit review; screen-reader, reduced-motion, and 200% zoom checks; visual review at the documented viewport set. Automated Chromium/axe coverage is not a WCAG conformance claim.

## M21 — Performance and optimization

**Implementation PR:** [#171](https://github.com/ibrasyad/ibnulab-portfolio/pull/171). Extends the Lighthouse summary with LCP phase/candidate-element diagnostics and makes an empty report set fail. No rendering, typography, hero, or Cloudflare-security change is justified without repeatable evidence.

**Acceptance still required:** Green unit/CI checks; run comparable repeated measurements against a verified target; confirm no challenge/interstitial responses; inspect LCP element and phase data; implement only a demonstrated bottleneck fix; record field data separately from lab results. The existing mobile homepage render-delay issue remains open until repeatably diagnosed.

## M22 — Content, SEO, and completeness

**Implementation PR:** [#172](https://github.com/ibrasyad/ibnulab-portfolio/pull/172). Adds generated-output contracts for canonical/social metadata and each published search-index/article record, plus a human project-evidence checklist. Follow-up [PR #186](https://github.com/ibrasyad/ibnulab-portfolio/pull/186) adds static project resource and claim-boundary tests plus a maintained evidence register; external resource access and owner claim review remain manual.

**Acceptance update (2026-12-24):** The owner confirmed all five live project destinations work; see the project evidence register. Professional claim accuracy and modeled/proposed outcome wording remain a separate content review. Automated metadata validity does not establish claim accuracy.

## M23 — Production reliability and operations

**Implementation PR:** [#173](https://github.com/ibrasyad/ibnulab-portfolio/pull/173). Adds a release-candidate preflight for Worker configuration and generated public outputs, runs it in CI, and documents preview-first deployment and rollback.

**Acceptance still required:** Preview deployment and actual preview HTTP/security smoke have been verified by commit-matched browser acceptance. Record the currently active production Worker version and recovery target, verify the production target and domain in Cloudflare, and obtain explicit approval before any production deployment. Production deployment remains a separate explicit approval.

## M24 — Final acceptance and project closure

**Merged documentation:** [PR #174](https://github.com/ibrasyad/ibnulab-portfolio/pull/174), commit `7c1c9b8e781a1a1acb9902280ca2a5e8b07babf7`. It reconciles the roadmap, implementation plan, and release guide with one final acceptance matrix.

**Definition of done:** All M20–M23 automated checks pass; responsive/cross-browser automation and owner-confirmed keyboard/reduced-motion/zoom checks are recorded; screen-reader review and remaining manual/content checks are recorded; preview behavior and security headers are verified; production deployment is explicitly approved and verified; production commit and Worker version are recorded; rollback is understood; remaining limitations are explicitly accepted. A green build or merged PR alone is not completion.

