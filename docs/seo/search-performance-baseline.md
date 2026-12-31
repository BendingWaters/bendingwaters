# Search Performance Baseline — Bending Waters Africa

- **Audit Date**: 2026-12-29
- **Property Audited**: `https://bendingwaters.africa/` → `https://www.bendingwaters.africa/`
- **Baseline Status**: **Partially Established (Public Technical & SERP Signals Only — Historical Performance Metrics Unavailable)**

---

## 1. Data Source Access Status

| Platform / Tool | Access Status | Impact on Baseline |
| --- | --- | --- |
| **Google Search Console (GSC)** | **Unavailable** (no authenticated access or exports) | Cannot verify 28d/90d/6m/12m/16m organic clicks, impressions, CTR, average position, branded vs. non-branded split, device/country breakdown, or confirmed indexed vs. excluded URL counts. |
| **Google Analytics 4 (GA4)** | **Unavailable** (`G-QHYSEQRHC7` script detected in live HTML, but property access unavailable) | Cannot verify organic sessions, landing page traffic, blog engagement, or conversion events. |
| **Google Tag Manager (GTM)** | **Unavailable / Not Detected** (no `GTM-` container initialization detected on live site) | Cannot inspect tag/trigger configurations. |
| **Google Keyword Planner / Google Trends** | **Unavailable** | Cannot report verified monthly search volume or CPC estimates. |
| **Ahrefs / Semrush / Backlink Databases** | **Unavailable** | Cannot verify backlink counts, referring domains, broken backlinks, or competitor traffic estimates. |
| **Bing Webmaster Tools** | **Unavailable** | Cannot verify Bing indexation or crawl telemetry. |
| **Google PageSpeed Insights / CrUX / Lighthouse** | **Unavailable** (PSI public API returned `429 Quota exceeded` on 2026-12-29; Chrome remote debugging inactive) | Cannot report verified Lighthouse scores or CrUX p75 field metrics. |
| **Public HTTP / HTML / Search Index Signals** | **Available & Completed** | Verified 32 live `200 OK` pages, 22 broken `404` URLs, missing `robots.txt`/`sitemap.xml`, metadata gaps, tracking code presence, and live SERP competitor landscape. |

> **Accuracy Principle**: Missing analytics or Search Console access is **never** treated as zero traffic, zero impressions, or zero backlinks. All unavailable metrics below are explicitly marked `Unavailable` until authenticated exports are supplied (see [data-access-requirements.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/data-access-requirements.md)).

---

## 2. Historical Search & Analytics Metrics (Baseline Template — Awaiting Exports)

| Metric Category | Last 28 Days | Last 90 Days | Last 6 Months | Last 12–16 Months | Status |
| --- | --- | --- | --- | --- | --- |
| Organic Clicks (GSC) | Unavailable | Unavailable | Unavailable | Unavailable | Requires GSC Performance export |
| Search Impressions (GSC) | Unavailable | Unavailable | Unavailable | Unavailable | Requires GSC Performance export |
| Average CTR & Position (GSC) | Unavailable | Unavailable | Unavailable | Unavailable | Requires GSC Performance export |
| Branded vs. Non-Branded Split | Unavailable | Unavailable | Unavailable | Unavailable | Requires GSC Query export |
| Confirmed Indexed vs. Excluded Pages | Unavailable | Unavailable | Unavailable | Unavailable | Requires GSC Page Indexing export |
| Organic Sessions & Landing Pages (GA4) | Unavailable | Unavailable | Unavailable | Unavailable | Requires GA4 Traffic Acquisition & Landing Page export |
| Blog Organic Traffic & Engagement | Unavailable | Unavailable | Unavailable | Unavailable | Requires GA4 + GSC filtered by `/blog/` |
| Organic Conversions / Lead Enquiries | Unavailable | Unavailable | Unavailable | Unavailable | Requires GA4 Key Events audit (note: no custom lead events found in live frontend JS) |
| Device & Geographic Breakdown (NG / Lagos / Diaspora) | Unavailable | Unavailable | Unavailable | Unavailable | Requires GSC Country/Device & GA4 Geo exports |

---

## 3. Verified Public Baseline Observations (2026-12-29)

While historical metrics are unavailable, public inspection established clear structural baselines:

1. **Discoverable Public URL Footprint**:
   - **32 technically indexable `200 OK` pages**: 10 core pages, 10 `/work/*` case studies, and 12 accessible `/blog/*` posts.
   - **13 blog articles visible in SSR HTML** (all dated `2026-04-17`, category `Foundations`), of which 12 return `200 OK` and 1 returns `404` (`/blog/undefined`). Any older posts behind the client-side `Load More` button could not be verified.
   - **22 broken linked internal URLs (`404`)** plus missing `/robots.txt` (`404`) and `/sitemap.xml` (`404`).
2. **Real Estate Search Visibility Baseline**:
   - `site:bendingwaters.africa "real estate" OR "property" OR "housing" OR "developer"` returned **no relevant real estate service pages** in public search (matching our crawl finding that zero real estate landing pages, case studies, or blog articles exist on the site).
   - Bending Waters Africa did **not** surface in public search summaries for any Nigerian or Lagos real estate marketing commercial queries (`real estate marketing agency in Nigeria`, `real estate marketing agency in Lagos`, `real estate digital marketing agency Nigeria`, `real estate lead generation in Nigeria`).
3. **Off-Page & Local Search Footprint Baseline**:
   - Non-domain web searches for `"Bending Waters Africa"`, `"bendingwaters.africa"`, `"8 Opebi"`, and `"outreach@bendingwaters.africa"` surfaced almost no third-party citations, agency directories (Clutch, GoodFirms, Sortlist), PR mentions, or verified Google Business Profile citations beyond minimal directory records (`maptons.com`, `himalayas.app`).
   - Verified social profiles resolving with `200 OK`: Facebook (`/bendingwaters`), Instagram (`/bendingwaters/`), YouTube (`/@bendingwaters`). Twitter and LinkedIn links in the footer are dead `#` placeholders.
4. **Existing Analytics Instrumentation Baseline**:
   - **GA4 (`G-QHYSEQRHC7`)** via `@next/third-parties/google` and **Meta Pixel (`1405734561651026`, `PageView` only)** via `next/script` are present in the live site's compiled HTML/JS.
   - **No custom conversion events** (`generate_lead`, `form_submit`, `email_click`, `whatsapp_click`, `cta_click`) were observed in the live homepage or `/contact` JS bundles.
   - **No Google Search Console HTML `<meta name="google-site-verification">` tag** was detected in homepage HTML (verification may still exist via DNS TXT record; requires GSC account check).
5. **Why Baseline Exports Remain Critical Before Launch**:
   - Even with poor technical SEO, individual URLs (e.g., `/blog/what-is-ai-search-optimization`, `/work/*`, or legacy `/news` URLs) may hold search impressions, rankings, or external backlinks that must be protected during migration. Final redirect mappings in [seo-migration-plan.csv](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/seo-migration-plan.csv) remain **Pending approval** until GSC and GA4 exports are reviewed.
