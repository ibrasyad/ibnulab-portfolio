# Project evidence register

This register inventories the public resources linked from portfolio case studies. It separates **repository/content evidence** from **live external availability**: a URL appearing in source or a README does not prove that a third-party service is currently reachable or that its content is still public.

Last repository audit: 2026-12-24. Owner live-destination confirmation recorded: 2026-12-24.

## Case-study resources

| Case study | Resource | Repository-level evidence | Live destination verified in this audit? |
|---|---|---|---|
| [GroceryLab](/writing/2026-07-09-building-more-realistic-synthetic-datasets-for-data-analytics-practice/) | [Live simulator](https://sim.ibnulab.com/) | The portfolio source links the demo. The source repository README documents the browser app, Rust/Wasm engine, TypeScript fallback, six scenarios, and SQL-ready exports. | Yes — owner confirmed the live simulator works. |
| GroceryLab | [Source repository](https://github.com/ibrasyad/grocerylab-simulator) | Repository exists, is public, uses MIT licensing, and its README identifies v1.0.0. The changelog records v1.0.0 on 2026-11-21. No GitHub Releases entry was returned by the repository Releases endpoint, so describe this as the repository's documented v1.0.0, not a GitHub Release. | Repository and README inspected; owner separately confirmed the live simulator works. No independent build/deployment reproduction performed. |
| [Gold Price Tracker](/writing/2025-11-20-gold-price-tracker/) | [Source repository](https://github.com/ibrasyad/galeri24-mining) | Repository exists and is public. README describes daily Galeri24 collection to Google Sheets. The workflow file schedules `0 5 * * *` UTC, equivalent to 12:00 Jakarta time. The latest five Actions runs are all successful, but their recorded start times fall between 10:27Z and 12:37Z rather than near 05:00Z. This discrepancy needs owner review; successful runs alone do not prove the intended noon-Jakarta collection time. | Repository, workflow, and five successful scheduled runs inspected; owner confirmed the public sheet and dashboard work. The scheduled-run timestamp discrepancy remains a separate operational observation; owner confirmation does not independently establish schedule timing or historical data freshness. |
| Gold Price Tracker | [Public Google Sheets dataset](https://docs.google.com/spreadsheets/d/1BCR_IbhFWSIR1faz9UJXItLHSOicaSWofymvDCSuq_E/edit?usp=sharing) | The same spreadsheet ID appears in the scraper source and README, matching the portfolio article. | Yes — owner confirmed the public sheet works. |
| Gold Price Tracker | [Looker Studio dashboard](https://datastudio.google.com/embed/reporting/a92f4650-168c-431c-ac80-37e4836eb526/page/p_ncx16zw10d) | The article includes the embed and a direct-open link. | Yes — owner confirmed the dashboard works in the intended use. |
| [Customer Growth through Profiling](/writing/2025-10-06-customer-growth-through-profiling/) | [Full analysis presentation](https://docs.google.com/presentation/d/1G_4Q6J5wm3tIFckUGJes5LKb_MupIr_t71eNmy4eQmM/edit?usp=sharing) | The article links to the full presentation and identifies TheLook Ecommerce as the public BigQuery dataset. It explicitly labels the 3.11%, 1.27%, and 0.63% figures as modeled projections, not measured campaign results. | Yes — owner confirmed the presentation works. |
| [Passenger Satisfaction Analysis](/writing/2025-10-06-passenger-satisfaction-analysis/) | [Project presentation](https://www.canva.com/design/DAFBZzawX7Y/q30BuRiVnDIE-Xi0Iu4_cQ/view) | The article links to the presentation and explicitly describes service changes as recommendations, not implemented outcomes. | Yes — owner confirmed the presentation works. |
| [MelonEats Recipe Finder](/writing/2025-10-06-meloneats-recipe-finder/) | [Live Streamlit app](https://meloneats.streamlit.app/) | The article links to the demo and describes its Spoonacular API and Streamlit implementation. | Yes — owner confirmed the live app and workflow work. |

## Historical and non-case-study content

- The Comment System article is a historical learning write-up. Its own update says the site is moving to Astro and that the author may use an existing project such as Twikoo or Giscus. It does not currently expose a separate source repository or standalone demo link. Do not present it as a maintained standalone product without new evidence.
- The RevoU guest-speaker article is an experience write-up, not a software case study; it does not require a demo or source repository.

## What is automated

`tests/project-evidence.test.mjs` protects the primary external destinations from accidental deletion or protocol downgrade. It also preserves important scope statements for modeled outcomes, synthetic data, and the Gold Tracker collection-time caveat.

These are **content-integrity checks**, not uptime checks. They do not request external sites, validate Google/Canva/Streamlit sharing permissions, verify live data freshness, or prove that an application works end-to-end.

## Owner acceptance recorded — 2026-12-24

- [x] Owner confirmed GroceryLab's live simulator works.
- [x] Owner confirmed the Gold Tracker public Sheets dataset and Looker Studio dashboard work.
- [x] Owner confirmed the Customer Growth presentation works.
- [x] Owner confirmed the Passenger Satisfaction presentation works.
- [x] Owner confirmed the MelonEats live app and API-dependent workflow work.

This is owner-reported live-destination acceptance, not an independent uptime probe or third-party permission audit. The owner confirmed the destinations as working; this register does not claim a separately recorded mobile review. The Gold Tracker scheduled-run timestamp discrepancy remains a distinct operational observation and is not cleared by the destination check.

Retain the content-integrity boundaries above. Do not replace inaccessible resources with invented URLs or silently turn modeled recommendations into claims of delivered business impact.
