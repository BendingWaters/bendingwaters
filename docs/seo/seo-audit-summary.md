# Phase 04 SEO Audit Summary — Bending Waters Africa

- **Audit Date**: 2026-12-29
- **Audited Property**: `https://bendingwaters.africa/` → `https://www.bendingwaters.africa/`
- **Overall Assessment**: The existing website possesses credible editorial voice and 10 real client case studies, but its organic search performance is severely constrained by **foundational technical SEO omissions, 22 broken internal links, temporary host redirects, uncached blog SSR, invisible JS pagination, zero real estate content, and minimal off-page authority**.

---

## 1. Executive Summary

Every major obstacle behind Bending Waters Africa's reported blog ranking and performance-tracking challenges is now backed by direct technical evidence:
- **Zero crawl infrastructure**: Both `/robots.txt` and `/sitemap.xml` return `404`, while **7 of 7** live Nigerian organic competitors serve both with `200 OK`.
- **Sitewide metadata & schema vacuum**: `0/32` live pages have a `<meta name="description">`, `0/32` have `<link rel="canonical">`, `0/32` have JSON-LD structured data, and `20/32` live pages (all 10 core pages + all 10 case studies) share one identical `<title>`.
- **Broken internal link graph**: `22` distinct internal `404` URLs—including 10 global footer routes, `/blog/undefined`, and all 10 blog sidebar `/news?tag=...` + `/news` breadcrumb links—leak crawl equity on every page.
- **Unfriendly host redirect & caching**: `https://bendingwaters.africa/` uses a **`307 Temporary Redirect`** (not `301`/`308`) to `www`, `http://` apex suffers a 2-hop chain, and blog articles send `Cache-Control: private, no-cache, no-store`.
- **Massive real estate market gap**: Bending Waters Africa has **zero** real estate landing pages or blog articles today, yet live competitor analysis shows Nigerian real estate marketing SERPs are dominated by WordPress agencies with weak technical hygiene, dated presentation, or CSR-only sites—creating a clear opening for an executive, technically clean Next.js pillar at `/real-estate-marketing`.

---

## 2. Summary of Confirmed Issues & Strategic Priorities

### A. Confirmed Critical Technical SEO Issues ([technical-seo-audit.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/technical-seo-audit.md))
1. Missing `/robots.txt` (`404`) and `/sitemap.xml` (`404`).
2. Missing `<meta name="description">`, `<link rel="canonical">`, and JSON-LD on `32/32` live pages.
3. Identical `<title>` on `20/32` pages; broken homepage-default Open Graph tags on all inner pages and blog posts.
4. `22` broken internal `404` URLs + dead `#` links (Header `Solutions`, Twitter, LinkedIn, SMB registration link).
5. `307 Temporary Redirect` on apex → `www` + 2-hop `http://` chain; query parameter URLs (`?utm_source=...`, `?page=2`) resolve `200` without canonicals.
6. Heavy performance risks: `51.9 MB` of homepage MP4 videos duplicated 4× (17 `<video>` tags), `5–11 MB` source PNGs (with bottom-of-page career photos preloaded in `<head>`), `12` preloaded font files across `5` families, and uncached dynamic SSR on blog posts.

### B. Blog Performance & Discoverability Findings ([blog-seo-audit.csv](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/blog-seo-audit.csv))
- **13 SSR-visible articles** (12 `200 OK` + 1 broken `/blog/undefined` `404`), all dated `2026-04-17`, all in one `Foundations` category, all `"What Is..."` top-of-funnel explainers.
- **Confirmed causes of weak discoverability**: Missing sitemap, invisible `opacity-0` JS `Load More` button hiding any articles past #13, zero meta descriptions/canonicals/JSON-LD, broken `/news` breadcrumb & 10 `/news?tag=` links on every post, uppercase `/blog/what-is-digital-PR` (lowercase returns `404`), zero author attribution (weak E-E-A-T), hardcoded self-linking `"More Stories"`, and zero contextual CTAs or links to service pages.
- **Classification**: `9` Optimise, `2` Expand (`what-is-a-mood-board`, `what-is-a-sales-funnel`), `1` Redirect candidate (`what-is-digital-PR` → lowercase), `1` Requires review (`/blog/undefined` recovery).

### C. Keyword, Real Estate & Competitor Opportunities ([keyword-research.csv](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/keyword-research.csv), [real-estate-pillar-strategy.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/real-estate-pillar-strategy.md), [competitor-analysis.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/competitor-analysis.md))
- **Primary Strategic Targets for `/real-estate-marketing`**: `real estate marketing agency in Nigeria`, `real estate marketing agency in Lagos`, `real estate marketing company in Nigeria/Lagos`, `real estate digital marketing agency`, `marketing agency for property developers`.
- **Competitor Landscape (10 verified domains audited)**: Direct rivals (`Socialander`, `RAJ Consulting`, `Realinkr`, `Edensdigital`, `Oxgital`, `Shield Agency`, `Ziza Digital`, `Buildafrique`, `Machete Creative` / `Property Studios`) almost universally offer WhatsApp (`8/9`) and `robots.txt` + `sitemap.xml` (`7/7` live NG rivals), yet suffer from sloppy technical SEO, thin CSR pages, generic WordPress aesthetics, or lack of luxury developer positioning.
- **Clear Strategic Moat**: Position `/real-estate-marketing` unambiguously as a **B2B growth, branding, web, SEO/AEO, and AI/data partner for property developers and real estate firms** (distinguishing clearly from Nigerian land-selling MLM networks), supported by **6 topical clusters** (Lead Generation, Real Estate Digital Marketing, Property Branding, Technology & AI, Market Intelligence/Diaspora, and future Verified Case Studies).

### D. Migration Risks ([seo-migration-plan.csv](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/seo-migration-plan.csv))
- Preserve all `10` `/work/*` case study URLs and `12` live `/blog/*` URLs (with `301`/`308` redirect for `/blog/what-is-digital-PR` → lowercase and recovery of `/blog/undefined`).
- Convert apex `307` → single-hop permanent `301`/`308`; evaluate permanent redirects for `/news → /blog`, `/solutions`, `/culture`, `/legal` once GSC indexing & backlinks are confirmed. Never redirect unrelated dead resource URLs blindly to the homepage.

### E. Analytics & Tracking Requirements ([analytics-measurement-plan.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/analytics-measurement-plan.md))
- GA4 (`G-QHYSEQRHC7`) and Meta Pixel (`1405734561651026`, PageView only) scripts exist in live code, but **zero custom conversion events** (`generate_lead`, `form_submit`, `whatsapp_click`, `email_click`, `article_engagement`) were found in frontend bundles and property receipt cannot be verified without account access.
- Future build specifies clean, non-PII, deduplicated instrumentation for 11 GA4 events plus a dedicated **Real Estate Marketing Looker Studio + CRM Dashboard** separating raw CTA/WhatsApp clicks from true qualified leads.

---

## 3. Unavailable Data & Outstanding Blockers ([data-access-requirements.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/data-access-requirements.md))

- **Unavailable Authenticated Tools**: Google Search Console, GA4 (`G-QHYSEQRHC7`), Google Keyword Planner, Ahrefs/Semrush, Bing Webmaster Tools, Google Business Profile insights, and Sanity CMS full published post list.
- **Unavailable Performance Lab Tools**: Google PageSpeed Insights public API returned `429 Quota exceeded` on 2026-12-29, and Chrome remote debugging was inactive.
- **Key Decisions Needed Before Implementation**:
  1. Supply GSC (16m) + GA4 (12m) + Sanity full post list + Keyword Planner/Ahrefs exports to lock final redirect mappings and validate search volume/KD.
  2. Confirm single canonical host (`https://www.bendingwaters.africa` vs. `https://bendingwaters.africa`).
  3. Confirm real estate client proof/visuals, author profiles, WhatsApp Business link, phone number, and removal of NP Digital template content.

---

## 4. Implications for Subsequent Phases

- **Phase 05 — Design Reference Research**: Design system and visual storytelling (Bending Spoons + WAAW Design + Belleza/Montserrat/Inter) must visually differentiate Bending Waters Africa above generic WordPress Nigerian agency rivals while protecting LCP/CLS and crawlable semantic HTML.
- **Phase 07 — SEO-Driven Information Architecture**: Finalise route map resolving `/services` vs. `/solutions`, `/ai` vs. `/labs`, `/real-estate-marketing` prominence, `/blog` category structure & pagination, and legal routes (`/privacy-policy`, `/terms-of-use`, `/cookie-policy`).
