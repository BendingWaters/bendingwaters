# Technical SEO Audit — Bending Waters Africa

- **Audit Date**: 2026-12-29
- **Audited Property**: `https://bendingwaters.africa/` → `https://www.bendingwaters.africa/`
- **Audit Method**: Direct HTTP header/redirect tracing, full public HTML/RSC crawl (54 URLs: 32 live `200 OK` + 22 `404` broken linked URLs), stylesheet/asset `HEAD` checks, JS bundle inspection, and Google PageSpeed Insights API probe.
- **Verification Limitations**: Google Search Console (GSC), Chrome DevTools/Lighthouse (Chrome remote debugging inactive), and PageSpeed Insights public API (`429 Quota exceeded` on 2026-12-29) were unavailable. All findings below strictly distinguish **Verified Technical Facts** from **Unavailable Data**.

---

## 1. Crawlability Findings

| Check | Status | Verified Evidence | Severity | Business / SEO Impact | Recommended Solution (Future Build) |
| --- | --- | --- | --- | --- | --- |
| **`/robots.txt`** | **Missing (`404`)** | `GET https://www.bendingwaters.africa/robots.txt` returns HTTP `404` HTML (`15,927` B). | **Critical** | Search engines receive no crawl directives or sitemap pointer; all 7 accessible Nigerian competitors return `200 OK`. | Implement `app/robots.ts` returning valid rules + absolute `Sitemap:` directive. |
| **XML Sitemap (`/sitemap.xml`, `/sitemap_index.xml`)** | **Missing (`404`)** | Both `/sitemap.xml` and `/sitemap_index.xml` return HTTP `404` HTML. | **Critical** | Crawlers cannot discover all pages or blog posts reliably—compounded by JS-gated blog pagination. | Implement dynamic `app/sitemap.ts` covering all indexable static routes, case studies, and published blog posts with accurate `lastModified`. |
| **Broken Internal Links (`404`)** | **22 distinct `404` URLs** | 10 global footer links (`/solutions`, `/recognition`, `/news`, `/resources/*`, `/partnerships`, `/reviews`, `/legal`), homepage `/culture`, blog card `/blog/undefined`, and 10 blog sidebar `/news?tag=...` URLs. | **Critical** | Wastes crawl budget on every page crawl, breaks link equity flow across the blog, and signals poor site quality. | Eliminate every broken route; map valuable legacy paths via permanent redirects (`301`/`308`) after GSC/backlink validation; enforce build-time link checking. |
| **Apex → `www` Temporary Redirect (`307`) & 2-Hop Chain** | **Defect** | `http://bendingwaters.africa/` → `308` → `https://bendingwaters.africa/` → **`307 Temporary Redirect`** → `https://www.bendingwaters.africa/` (`200`). `https://bendingwaters.africa/` → **`307`** → `www`. | **High** | `307` is temporary (not permanent `301`/`308`), weakening canonical host consolidation and link equity transfer; `http://` apex suffers a 2-hop chain. | Configure single-hop permanent `308`/`301` domain canonicalisation at Vercel/DNS edge from both `http://` and non-canonical host directly to the chosen canonical HTTPS origin. |
| **JS-Only Header Dropdown & Invisible Blog Pagination** | **Defect** | Header `Solutions` link is `href="#"` (hiding `/smb`, `/startups`, `/enterprise` from static header `<nav>` HTML); `/blog` exposes only 13 posts in SSR HTML followed by `<button class="opacity-0 ...">Load More</button>`. | **High** | Older blog posts beyond #13 (if present in Sanity) are effectively orphaned from crawlable HTML pagination; top-nav authority isn't passed cleanly to solution pages. | Use crawlable `<Link href="...">` dropdown items in static HTML and implement crawlable paginated `/blog` routes (`/blog/page/2` or full categorized hub + XML sitemap). |
| **Case-Sensitive Blog Slug (`what-is-digital-PR`)** | **Defect** | `/blog/what-is-digital-PR` returns `200`, while lowercase `/blog/what-is-digital-pr` returns `404`. | **Medium** | Breaks natural lowercase links and citations; inconsistent URL conventions. | Enforce lowercase hyphenated slugs in CMS and permanently redirect `/blog/what-is-digital-PR` → `/blog/what-is-digital-pr` (once approved in migration). |
| **Broken External Links** | **0 broken (`200`); 2 dead `#` social links** | Facebook (`200`), Instagram (`200`), YouTube (`200`) resolve; Twitter and LinkedIn footer links are `href="#"`. | **Medium** | Missed entity/social verification signals (`sameAs`). | Replace `#` with verified active social URLs or remove unused icons. |
| **Trailing Slash Consistency** | **Healthy** | `/about/`, `/blog/`, `/work/` all issue clean `308 Permanent Redirect` to non-trailing-slash paths. | **Pass** | Prevents trailing-slash duplicate URLs. | Maintain Next.js default `trailingSlash: false` consistently. |

---

## 2. Indexability Findings

| Dimension | Verified Status | Evidence | Indexability Classification |
| --- | --- | --- | --- |
| **Canonical Tags (`<link rel="canonical">`)** | **Missing on 32 / 32 pages** | Zero canonical link tags across all crawled pages. | **Critical Defect** — leaves Google to guess canonicals across `www`/apex and query parameters. |
| **Parameter URL Duplication** | **Vulnerable** | `/?utm_source=audit` and `/blog?page=2` both return `200 OK` with identical HTML to base URLs and **no canonical tag**. | **High Risk** — campaign UTM links or pagination queries can split indexing signals. |
| **Meta Robots & `X-Robots-Tag`** | **Unrestricted (`null`/absent)** | No `noindex` meta tag or `X-Robots-Tag` header detected on any `200 OK` page. | All 32 live `200 OK` pages are **Technically indexable** (not blocked by robots directives). |
| **Actual Indexed vs. Non-Indexed Counts** | **Unknown** | Google Search Console Indexing report / URL Inspection unavailable. *(Per SEO best practice, `site:` queries are NOT used as definitive indexation proof.)* | **Pages with unknown indexing status** — requires GSC Page Indexing export. |
| **404 Status Codes / Soft 404 Check** | **Proper HTTP `404` on tested missing routes** | `/blog/undefined`, `/blog/what-is-digital-pr`, `/news`, `/legal`, and `/nonexistent-seo-audit-check-404` all return genuine HTTP `404`. Note: `/blog/undefined` renders the site's generic homepage `<title>` with empty `<h1>` while returning `404`. | Clean HTTP `404` status (not soft 200), though `/blog/undefined` needs proper recovery + custom `not-found.tsx`. |
| **Blog Caching Headers** | **Uncached Dynamic SSR** | `/blog/[slug]` returns `Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate`. | Hurts crawl speed and TTFB; future blog articles should use static prerendering / ISR (`"use cache"` + `cacheLife` / `cacheTag`). |
| **Duplicate / Template Content** | **Confirmed on `/about`** | `/about` includes NP Digital copy (`Ubersuggest`, `AnswerThePublic`, `+1,000 Employees`), creating thin/duplicate third-party text risk alongside brand trust damage. | **Critical** — must be completely rewritten with verified Bending Waters Africa content. |

---

## 3. Rendering & Crawl Accessibility Findings

- **Positive**: Core text for all 10 core pages, 10 case studies, and 12 accessible blog posts IS present in initial server-rendered HTML via Next.js App Router.
- **Confirmed Rendering Defects**:
  1. **Zero-Value SSR Stat Counters (`/`)**: Animated counters render as `0 + Business Owners`, `+ 0 % Community growth`, `0 Months to result`, and `0 × Client retention` in initial HTML — search crawlers and non-JS agents see literal zeros.
  2. **Invisible Client-Only Blog Pagination (`/blog`)**: Only 13 posts appear in initial SSR HTML; `"Load More"` is an `opacity-0` button requiring client JS execution/scroll intersection.
  3. **Duplicate DOM Content**: Header renders desktop + mobile nav links simultaneously; `/smb`, `/startups`, `/enterprise` duplicate 5 service cards 3× each (`15` `<h3>` tags for 5 services); `/work/*` renders each hero image twice.

---

## 4. On-Page Metadata & Semantic Markup Findings

| Metadata Element | Audit Result (32 Live Pages) | Specific Confirmed Defects | Severity |
| --- | --- | --- | --- |
| **`<title>` Tag** | **20 / 32 duplicated** | All 10 core pages AND all 10 `/work/*` case studies share the exact identical homepage title (`BendingWaters - We build strategic growth infrastructure for real business outcomes`). Only the 12 `/blog/*` posts have unique titles. | **Critical** |
| **`<meta name="description">`** | **0 / 32 present** | Missing on 100% of live pages (including homepage, solution pages, case studies, and all blog posts). Search engines must auto-generate snippets from arbitrary body text. | **Critical** |
| **`<link rel="canonical">`** | **0 / 32 present** | Missing on 100% of live pages. | **Critical** |
| **Open Graph & Twitter Cards** | **Broken on inner pages** | Every single page — including all 12 blog posts and 10 case studies — outputs homepage `og:title`, `og:url="https://www.bendingwaters.africa"`, `twitter:title`, and generic `/opengraph-image` (`1200×630`). | **High** |
| **Heading Hierarchy (`h1`–`h6`)** | **Multiple defects** | `/ai` has **2 `<h1>` tags** (`AI & Technology` + `Intelligence, Simplified.`); `/work/*` skips from `<h1>` directly to `<h4>`; `/smb`, `/startups`, `/enterprise` repeat identical `<h3>` tags 3× in marquees. | **Medium** |
| **Image `alt` Text** | **Multiple defects** | Global header logo has typo `alt="lod"` on all 32 pages; `/images/news_header.png` has wrong `alt="Our Work"` on `/blog`, `/careers`, and `/ai`; `/images/creative.png` has empty `alt=""`; `/work/ardwatter` has trailing space (`alt="Ardwatter "`). | **Medium** |

---

## 5. Structured Data (JSON-LD) Audit

- **Existing Structured Data**: **0 / 32 live pages** contain `<script type="application/ld+json">` markup. By contrast, **6 of 7** accessible Nigerian competitors (`Realinkr`, `Oxgital`, `Edensdigital`, `Shield Agency`, `Ziza Digital`, `Socialander`) ship JSON-LD structured data (`Organization`, `WebSite`, `BreadcrumbList`, `Article`, `FAQPage`).
- **Recommended Verified Schema Roadmap for Redesign** *(only matching visible, verified page content; never fabricating ratings, reviews, or awards)*:
  - `Organization` (homepage / global — verified Lagos address, `outreach@bendingwaters.africa`, verified social `sameAs` URLs, logo).
  - `WebSite` (homepage — canonical URL and publisher reference).
  - `BreadcrumbList` (all inner pages: services, `/real-estate-marketing`, `/work/*`, `/blog/*`).
  - `Service` (service pages and `/real-estate-marketing` — verified offerings & service area).
  - `Article` / `BlogPosting` + `Person` (all `/blog/*` posts — headline, description, image, `datePublished`, `dateModified`, real verified author `Person` once confirmed).
  - `FAQPage` (only on pages with genuine visible FAQ accordions, such as `/real-estate-marketing` once approved; note structured data does not guarantee rich snippets).
  - `VideoObject` (only if verified bespoke company videos are retained on public pages).

---

## 6. Performance & Core Web Vitals Assessment

### Laboratory & Field Measurement Availability
- **Google PageSpeed Insights API**: Checked on 2026-12-29 for both `mobile` and `desktop` — returned **HTTP `429 Quota exceeded`** (public unauthenticated quota exhausted).
- **Lighthouse / Chrome DevTools**: **Unavailable** (Chrome remote debugging inactive).
- **CrUX Field Data / GSC Core Web Vitals Report (75th percentile)**: **Unavailable** (requires GSC access or PSI API key).
- **No performance scores have been fabricated.**

### Confirmed On-Page Performance Bottlenecks (Observed Directly in Live HTML & Asset Headers)
1. **51.9 MB of Homepage Video Embedded 17 Times**: Four raw MP4 files (`helping-builders.mp4` 14.9 MB, `helping-builders-2.mp4` 13.2 MB, `helping-builders-3.mp4` 12.8 MB, `helping-builders-4.mp4` 10.3 MB) are each rendered 4× in the homepage DOM without `poster` attributes, plus `videeo.mp4` (702 KB). Severe LCP, bandwidth, and mobile battery/data penalty.
2. **Oversized Uncompressed Source PNGs & Misplaced Preloads**:
   - `career-1..8.png` range from **5.42 MB to 10.94 MB each** (~66 MB total), and `career-1..4.png` are preloaded via `<link rel="preload" as="image">` in `<head>` even though the Careers section sits near the bottom of the page—competing directly with above-the-fold LCP assets.
   - `creative.png` (**9.37 MB**), `news_header.png` (**6.04 MB**), `client-1..3.png` (**3.07–5.98 MB** each), and Sanity portfolio PNGs up to `2880×24682` px.
3. **Excessive Font Preloading (12 Files, 5 Families)**: Preloads 12 font assets (`bierika.otf`, `Poppins`, `Jost`, `Sora`, `Playfair Display`) in `<head>`. Redesigning onto the approved 3-font `next/font/google` stack (**Belleza 400**, **Montserrat**, **Inter**) removes ~70%+ of font overhead.
4. **Uncached Dynamic SSR on Blog Articles**: `Cache-Control: private, no-cache, no-store` increases TTFB on every article load.
5. **20 Client JS Chunks + Third-Party Trackers**: Homepage and `/contact` load 20 Next.js JS chunks plus GA4 (`gtag/js`) and Meta Pixel (`fbevents.js`).
6. **Target Redesign Benchmarks**: **LCP ≤ 2.5s**, **INP ≤ 200ms**, **CLS ≤ 0.1** (evaluated at 75th percentile field CrUX once live traffic matures, plus Lighthouse Performance ≥ 90 and SEO ≥ 95 in lab testing).
