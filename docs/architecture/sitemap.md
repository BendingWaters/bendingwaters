# Proposed Website Sitemap — Bending Waters Africa

- **Phase**: Phase 07 — SEO-Driven Information Architecture and Website Structure
- **Date**: `2026-12-30`
- **Status**: **APPROVED SITEMAP (`DEC-001`, `DEC-002`, `2026-12-30`)** — Authoritative summary in [approved-architecture.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/architecture/approved-architecture.md). *(High-risk redirects, canonical host, and final article count beyond confirmed inventory remain gated pending GSC/Sanity evidence per [docs/project-decisions.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/project-decisions.md).)*
- **Canonical Origin**: `https://www.bendingwaters.africa` *(Pending confirmation of `www` vs. apex; live site currently serves `www`)*

---

## 1. Visual Sitemap Hierarchy

```mermaid
flowchart TD
    Home["/ — Homepage [P1 · Index]"]

    Home --> About["/about — About Us [P1 · Index]"]
    Home --> Ecosystem["/ecosystem — Business Ecosystem [P1 · Index]"]
    Home --> Services["/services — Services Hub [P1 · Index]"]
    Home --> RE["/real-estate-marketing — Real Estate Pillar [P1 · Index]"]
    Home --> Work["/work — Selected Work [P1 · Index]"]
    Home --> Blog["/blog — Insights & Blog [P1 · Index]"]
    Home --> Contact["/contact — Contact & Enquiries [P1 · Index]"]
    Home --> Legal["Governance & Utility"]

    About --> Careers["/careers — Careers [P2 · Index · HR Confirm]"]

    Ecosystem --> AI["/ai — BW Labs: AI & Data [P1 · Index]"]
    Ecosystem -.-> UnitFuture["/ecosystem/[slug] — Standalone Units [P3/P4 · Conditional]"]

    Services --> SMB["/smb — For SMBs [P1 · Index]"]
    Services --> Startups["/startups — For Startups [P1 · Index]"]
    Services --> Enterprise["/enterprise — For Enterprises [P1 · Index]"]
    Services --> SBrand["/services/brand-strategy [P2 · Index]"]
    Services --> SWeb["/services/web-development [P2 · Index]"]
    Services --> SSEO["/services/seo-ai-search [P2 · Index]"]
    Services --> SPerf["/services/performance-marketing [P2 · Index]"]
    Services -.-> SContent["/services/content-and-media [P3 · Future]"]

    RE -.-> REBlog["Real Estate Blog Clusters A-E\n(/blog/* — 5 P1 + 6 P2)"]
    RE -.-> REWork["Future RE Case Studies\n(/work/[re-slug] — P3 Conditional)"]

    Work --> WorkSlug["/work/[slug] — 10 Verified Case Studies [P1 · Index]"]

    Blog --> BlogCat["/blog/category/[slug] — 3-4 Categories [P1/P2 · Threshold >=3]"]
    Blog --> BlogPage["/blog/page/[page] — Pagination [P1 · Index · Excl. Sitemap]"]
    Blog --> BlogOld["/blog/[slug] — 12 Live + 1 Recovered Articles [P1 · Index]"]
    Blog --> BlogNew["/blog/[slug] — 5 P1 + 6 P2 RE Cluster Guides"]
    Blog -.-> Authors["/authors/[slug] — Author Profiles [P3 · Conditional]"]

    Legal --> Privacy["/privacy-policy [P1 · Index]"]
    Legal --> Terms["/terms-of-use [P1 · Index]"]
    Legal --> Cookies["/cookie-policy [P1 · Index]"]
    Legal --> NotFound["Custom 404 (not-found.tsx) [P1 · Noindex]"]
    Legal --> Crawl["/robots.txt & /sitemap.xml [P1 · System]"]
```

---

## 2. Complete Hierarchical Page Tree

### Tier 0 — Root & System Crawl Infrastructure
- **`/`** — Homepage *(P1 · Existing Redesigned · `index, follow` · In Sitemap)*
- **`/robots.txt`** — Dynamic Robots Config via `app/robots.ts` *(P1 · New System · Crawlers)*
- **`/sitemap.xml`** — Dynamic XML Sitemap via `app/sitemap.ts` *(P1 · New System · Crawlers)*
- **Custom 404 (`app/not-found.tsx`)** — Branded HTTP 404 Recovery Page *(P1 · Utility · `noindex, follow` · Excluded from Sitemap)*

### Tier 1 — Core Company & Business Ecosystem Pages
- **`/about`** — About Bending Waters Africa *(P1 · Existing Rewritten · `index, follow` · In Sitemap)* — Consolidates Company Story, Zebra Philosophy, 3-Stage Framework, Leadership, Lagos HQ, and Corporate Credibility.
  - **`/careers`** — Careers & Culture *(P2 · Existing — Pending HR Confirmation · `index, follow` if active · Consolidates broken `/culture`)*
- **`/ecosystem`** — The Five-Unit Growth Ecosystem *(P1 · New Strategic Page · `index, follow` · In Sitemap)* — Houses parent flywheel overview + anchored deep-dives (`#bw-marketing-collective`, `#bw-media`, `#bw-labs`, `#bw-academy`, `#bw-ventures`).
  - **`/ai`** — BW Labs: AI, Data & Growth Intelligence *(P1 · Existing Rewritten · `index, follow` · In Sitemap)* — Preserves live `/ai` route equity while anchoring it cleanly inside `BW Labs`.
  - **`/ecosystem/[slug]`** *(Future Conditional — P3/P4)* — Reusable dynamic route for standalone unit pages (`bw-marketing-collective`, `bw-media`, `bw-academy`, `bw-ventures`) activated **only** when verified standalone programmes/portfolios justify dedicated URLs.

### Tier 2 — Services & Growth-Stage Solutions
- **`/services`** — Services & Capabilities Hub *(P1 · New Strategic Page — replaces `404` `/solutions` · `index, follow` · In Sitemap)*
  - **By Business Stage (Retained Existing Live Routes — P1)**:
    - **`/smb`** — Growth Solutions for SMBs *(P1 · Existing Redesigned · `index, follow`)*
    - **`/startups`** — Growth Solutions for Startups *(P1 · Existing Redesigned · `index, follow`)*
    - **`/enterprise`** — Growth Solutions for Enterprises *(P1 · Existing Redesigned · `index, follow`)*
  - **By Core Service Discipline (Important Supporting Commercial Pages — P2)**:
    - **`/services/brand-strategy`** — Brand Strategy & Identity Design *(P2 · New Strategic · `index, follow`)*
    - **`/services/web-development`** — Websites, Landing Pages & Digital Platforms *(P2 · New Strategic · `index, follow`)*
    - **`/services/seo-ai-search`** — SEO & AI Search Optimization (AEO/GEO) *(P2 · New Strategic · `index, follow`)*
    - **`/services/performance-marketing`** — Digital & Performance Marketing & Funnels *(P2 · New Strategic · `index, follow`)*
  - **Future Service Expansion (P3)**:
    - **`/services/content-and-media`** — Content Strategy & Production *(P3 · Deferred until content/video proof is supplied)*

### Tier 3 — Priority Industry Vertical
- **`/real-estate-marketing`** — Real Estate Marketing Agency Pillar Page *(P1 · New Strategic Priority · `index, follow` · In Sitemap)* — Sole commercial landing page targeting Nigeria, Lagos, and African real estate marketing agency & developer queries.
  - **`/industries/[slug]`** *(Future Expansion — P4)* — Strictly deferred; zero additional industry pages created at launch.

### Tier 4 — Portfolio & Verified Case Studies
- **`/work`** — Selected Work & Portfolio Index *(P1 · Existing Redesigned · `index, follow` · In Sitemap)* — Includes non-indexed UI discipline filtering (`All`, `Brand & Identity`, `Web & Digital`, `SEO & Growth`).
  - **10 Verified Launch-Critical Case Studies (P1 · Retained URLs · `index, follow` · In Sitemap)**:
    1. `/work/ama-zuma-oil-and-gas-brand-refresh-and-website-development` — Ama-Zuma Group
    2. `/work/forensic-accounting-website-development` — Okpako & Company
    3. `/work/waterhouse-analytics-brand-development-and-website-design` — WaterHouse Analytics
    4. `/work/studybridge-advisory-study-abroad-website-development` — StudyBridge Advisory
    5. `/work/scotts-legal` — Scott's Legal *(mandatory copy fix removing `"Scott Digital"`)*
    6. `/work/nidc-foundation-digital-platform` — NIDC Foundation *(requires new mockup replacing `2880×20178` PNG)*
    7. `/work/oaksplace-montessori-brand-digital-experience` — OaksPlace Montessori *(requires new mockup replacing `2880×11268` PNG)*
    8. `/work/exepath-strategic-landing-page` — Exepath *(requires new mockup replacing `2880×24682` PNG)*
    9. `/work/trendswatch-brand-development-and-website-design` — TrendsWatch
    10. `/work/ardwatter` — Ardwatter
  - **`/work/[real-estate-slug]`** *(P3 · Blocked until verified real estate case studies are approved by company)*

### Tier 5 — Editorial Insights & Blog Growth Engine
- **`/blog`** — Insights & Playbooks Hub *(P1 · Existing Redesigned — replaces `404` `/news` · `index, follow` · In Sitemap)*
  - **Pagination Utility**:
    - **`/blog/page/[page]`** — Crawlable Paginated Archive (`page ≥ 2`) *(P1 · New Utility · `index, follow` with self-canonical · Excluded from Sitemap)*
  - **Curated Topical Categories (Indexable ONLY when ≥ 3 published articles exist)**:
    - **`/blog/category/real-estate-marketing`** — Real Estate Marketing *(P1 · `index, follow` once Launch Wave ≥ 3 posts live · In Sitemap)*
    - **`/blog/category/digital-marketing`** — Digital Marketing & Growth *(P1 · `index, follow` — 7–8 launch posts · In Sitemap)*
    - **`/blog/category/branding`** — Brand Strategy & Identity *(P1 · `index, follow` — 3 launch posts · In Sitemap)*
    - **`/blog/category/seo-and-ai-search`** — SEO & AI Search *(P2 · `noindex, follow` at launch [2 posts], auto-promotes to `index, follow` + Sitemap once ≥ 3 posts exist)*
  - **Existing Migrated Articles (P1 · Retained URLs · `index, follow` · In Sitemap)**:
    1. `/blog/what-is-ai-search-optimization`
    2. `/blog/what-is-a-content-calendar`
    3. `/blog/what-is-digital-pr` *(301/308 redirect from legacy uppercase `/blog/what-is-digital-PR`)*
    4. `/blog/what-is-performance-marketing`
    5. `/blog/what-is-a-mood-board`
    6. `/blog/what-is-a-tagline`
    7. `/blog/what-is-a-marketing-strategy`
    8. `/blog/what-is-a-brand-story`
    9. `/blog/what-is-a-target-audience`
    10. `/blog/what-is-cro`
    11. `/blog/what-is-a-sales-funnel`
    12. `/blog/what-is-email-marketing`
    13. `/blog/what-is-organic-social-media-vs-paid-social-media` *(Recovered from broken `/blog/undefined` pending Sanity export)*
    *(Plus any additional valid posts verified via pending Sanity CMS full export)*
  - **Planned Real Estate Cluster Articles — Launch Wave (P1/P2 — Days 1–90 · `index, follow` · In Sitemap)**:
    1. `/blog/how-to-market-real-estate-properties-in-nigeria`
    2. `/blog/real-estate-lead-generation-nigeria`
    3. `/blog/how-to-build-a-real-estate-sales-funnel`
    4. `/blog/seo-for-real-estate-companies-nigeria`
    5. `/blog/marketing-nigerian-real-estate-to-diaspora-buyers`
  - **Planned Real Estate Cluster Articles — Expansion Wave (P3 — Months 4–6 · `index, follow` · In Sitemap)**:
    6. `/blog/luxury-real-estate-marketing-lagos-nigeria`
    7. `/blog/off-plan-property-development-marketing-nigeria`
    8. `/blog/google-ads-and-meta-ads-for-real-estate-nigeria`
    9. `/blog/social-media-marketing-for-real-estate-nigeria`
    10. `/blog/real-estate-marketing-automation-crm-whatsapp`
    11. `/blog/ai-in-real-estate-marketing-africa`
  - **Author Profiles (P3 · Future Conditional)**:
    - **`/authors/[slug]`** — Activated only once ≥ 2 named Bending Waters authors each have ≥ 3 published articles.

### Tier 6 — Conversion & Legal Governance Pages
- **`/contact`** — Contact & Project Enquiries *(P1 · Existing Redesigned · `index, follow` · In Sitemap)* — Supports non-indexed pre-selection parameters (`?service=...`, `?enquiry=...`) canonicalised cleanly to `/contact`.
- **`/privacy-policy`** — Privacy Policy *(P1 · New Compliance Page — replaces `404` `/legal` · `index, follow` · In Sitemap)*
- **`/terms-of-use`** — Terms of Use *(P1 · New Compliance Page · `index, follow` · In Sitemap)*
- **`/cookie-policy`** — Cookie Policy *(P1 · New Compliance Page · `index, follow` · In Sitemap)*

---

## 3. Explicitly Excluded / Rejected Candidate Routes (Anti-Bloat Governance)

| Rejected Candidate Route | Reason for Exclusion | Alternative Handling |
| --- | --- | --- |
| `/blog/tag/[slug]` & `/news?tag=...` | Caused 10 broken `404` thin tag links on every live blog post; tag archives dilute crawl budget and create thin duplicate content. | Tags used strictly as internal CMS metadata for dynamic related-article matching; never exposed as indexable archives. |
| `/story`, `/mission`, `/culture`, `/recognition` | Insufficient verified standalone content to justify 4 separate thin pages (`/culture` and `/recognition` are currently `404`). | Consolidated cleanly into `/about` and `/careers` (with permanent redirect candidate `/culture → /careers`). |
| `/resources/product-scorecard`, `profit-margin-calculator`, `tax-calculator`, `webinars` | All 4 return `404` today; suspected leftover template links with zero verified working tools or webinar schedules. | Removed from navigation & footer; check GSC/backlinks before deciding `404/410` vs. future Academy mapping. |
| `/partnerships`, `/reviews` | Both return `404` today; zero verified testimonials exist yet. | Partnership enquiries handled via `/ecosystem#bw-ventures` + `/contact?enquiry=partnership`; testimonials integrated into `/work` & `/real-estate-marketing` once cleared. |
| `/real-estate-marketing-abuja` (Doorway City Pages) | Zero verified Abuja office or distinct Abuja proof; violates people-first doorway page rules. | Cover Lagos, Abuja & Nigeria naturally inside `/real-estate-marketing`. |

---

## 4. Indexing & Sitemap Inclusion Rules Summary

| Route Category | Meta Robots Directive | Included in `app/sitemap.ts`? | Canonical Strategy |
| --- | --- | :---: | --- |
| Core pages, `/ecosystem`, `/ai`, `/services`, P2 services, `/smb`, `/startups`, `/enterprise`, `/real-estate-marketing`, `/work`, `/work/[slug]`, `/blog`, `/blog/[slug]`, `/contact`, `/careers` (if active), legal pages | `index, follow` | **Yes** | Self-referencing clean absolute HTTPS URL (strips `?utm_*`, `?service=*`) |
| Curated `/blog/category/[slug]` with **≥ 3** published posts | `index, follow` | **Yes** | Self-referencing clean absolute HTTPS URL |
| `/blog/category/[slug]` with **< 3** published posts (e.g., `seo-and-ai-search` at Day 1) | `noindex, follow` | **No** | Self-referencing clean absolute HTTPS URL |
| `/blog/page/[page]` (`page ≥ 2`) | `index, follow` *(crawlable archive)* | **No** | Self-referencing `/blog/page/[page]` (`page=1` redirects `308` to `/blog`) |
| Draft previews, custom `not-found.tsx` (`404`), `/api/*`, utility error routes | `noindex, nofollow` | **No** | N/A |
