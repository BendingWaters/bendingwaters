# SEO & Analytics Data Access Requirements

- **Audit Date**: 2026-12-29
- **Purpose**: Document unavailable authenticated SEO/analytics accounts, exact read-only permissions or CSV exports needed to complete historical baseline validation before finalising URL migration redirects and launch forecasting, and current audit limitations.
- **Security Policy**: Never share passwords or private API secrets in chat or repository files. Provide **read-only CSV/PDF exports** or grant **Viewer / Read-Only** user access through official platform admin consoles when ready.

---

## 1. Missing Account Access & Required Read-Only Exports

| Platform | Priority | What Is Currently Unavailable | Required Permission or Export | Time Windows Needed |
| --- | --- | --- | --- | --- |
| **Google Search Console (GSC)** (`bendingwaters.africa` & `www.bendingwaters.africa`) | **P0 — Critical** | Confirmed indexed vs. excluded URLs, crawl errors, queries, clicks, impressions, CTR, positions, device/country splits, Core Web Vitals field reports, external links report. | Read-only export (CSV/Sheets) of: (1) Performance by Query, Page, Country, Device; (2) Page Indexing (Indexed & Not Indexed reasons); (3) Links (Top Linked Pages & Top Linking Sites); (4) Core Web Vitals report. | Last 28d, 90d, 6m, 12m, and 16m (max available). |
| **Google Analytics 4 (GA4)** *(Property matching observed `G-QHYSEQRHC7`)* | **P0 — Critical** | Organic sessions, landing page traffic, blog readership, user engagement, key events/conversions, geographic breakdown (Nigeria/Lagos vs. UK/US/Canada diaspora). | Read-only CSV export of: (1) Traffic Acquisition (Organic Search); (2) Landing Pages (filtered by Organic Search); (3) Pages and Screens (filtered by `/blog/` and `/work/`); (4) Events & Key Events configuration list. | Last 28d, 90d, 6m, 12m. |
| **Sanity CMS Read-Only Content Inventory** *(Project `i41qhcmr` observed on live site)* | **P0 — Critical** | Confirmation of total published blog articles beyond the 13 SSR-visible posts gated behind `Load More`, plus recovery of the missing slug for `"What Is Organic Social Media vs. Paid Social Media?"` (`/blog/undefined`). | Read-only export of all published `post` and `work`/`project` documents (`title`, `slug`, `publishedAt`, `_updatedAt`, `author`, `categories`, `tags`). | Current full snapshot. |
| **Google Keyword Planner / Ahrefs / Semrush** | **P1 — High** | Verified monthly search volumes, keyword difficulty (KD), CPC benchmarks for Nigeria/Lagos/Africa real estate & agency keywords, and third-party referring domain / backlink audits (site + competitors). | CSV export for the researched keyword list in `docs/seo/keyword-research.csv` (filtered to Nigeria, Lagos, and Africa) + Backlink & Referring Domains export for `bendingwaters.africa` and top 5 competitors (`realinkr.com`, `therajconsulting.com`, `socialander.com`, `oxgital.com`, `edensdigital.agency`). | Latest 12-month monthly averages. |
| **Google Business Profile (GBP)** | **P1 — High** | Verification of whether a claimed GBP exists for `8 Opebi Rd, Adebola, Ikeja, Lagos`, current primary/secondary categories, NAP details, reviews, and Map Pack impressions. | Confirmation of listing existence/URL and read-only Insights summary (if active). | Last 6 months. |
| **Google PageSpeed Insights / Lighthouse (Lab + CrUX)** | **P2 — Medium** | Verified mobile & desktop Lighthouse scores and field CrUX LCP/INP/CLS (public PSI API returned `429 Quota exceeded` on 2026-12-29; Chrome remote debugging inactive). | Enable Chrome remote debugging locally (`chrome://inspect/#remote-debugging`) or export manual PageSpeed Insights reports for `/`, `/blog`, `/blog/what-is-ai-search-optimization`, and `/work`. | Single pre-redesign snapshot. |
| **Google Tag Manager (GTM)** | **P2 — Medium** | Confirmation of whether an existing GTM container exists (none detected in live HTML/JS). | Confirm if a GTM account/container already exists or will be newly provisioned during analytics implementation. | Current state. |
| **Bing Webmaster Tools** | **P3 — Low** | Bing/Copilot crawl & indexation baseline. | Confirm whether verified; optional CSV export if active. | Last 6 months. |

---

## 2. Decisions Impacted by Unavailable Data

1. **Final URL Redirect Map (`docs/seo/seo-migration-plan.csv`)**: Cannot confirm whether broken legacy paths (`/news`, `/solutions`, `/culture`, `/legal`, `/resources/*`) or `/blog/what-is-digital-PR` currently hold external backlinks or Google index entries. All redirects remain **Pending approval** until GSC Indexing + Links data are reviewed.
2. **Complete Blog Migration Scope**: Because `/sitemap.xml` returns `404` and `/blog` hides articles past #13 behind a client-side `Load More` button, any older Sanity articles beyond the 13 audited cannot be verified without a CMS export or GSC Indexed Pages list.
3. **Quantitative Keyword Forecasting**: Keyword prioritisation in Phase 04 is legitimately grounded in commercial intent, SERP structure, competitor gaps, and business alignment, but **monthly search volume, KD, and CPC remain `Unavailable`** until Keyword Planner/Ahrefs/Semrush exports are provided.
4. **Pre-Redesign CWV Benchmark**: Live LCP/INP/CLS numerical deltas cannot be measured until Lighthouse/PSI or GSC CWV exports are captured.
