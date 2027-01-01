# Homepage SEO, Internal Linking & Conversion Architecture — Phase 13

- **Route**: `/` (`app/page.tsx`, static prerendered HTML via Next.js `16.5.3` App Router)
- **Governing Specs**: [approved-architecture.md](../../architecture/approved-architecture.md) · [internal-linking-map.csv](../../architecture/internal-linking-map.csv) · [conversion-architecture.md](../../architecture/conversion-architecture.md) · [real-estate-pillar-strategy.md](../../seo/real-estate-pillar-strategy.md)

---

## 1. Semantic Heading Hierarchy (Verified in Production DOM)

Production DOM verification (`verification-report.json`) confirmed **`h1Count: 1`**, **`headingCount: 36`**, **`headingSkips: 0`**, and **`invalidHeadingInButton: 0`**, with every heading rendered in initial server HTML (`opacity: 1`, `visibility: visible`):

- **`<h1>`** (`HP-01`, `56.32px` Belleza): *We build brands and grow businesses.*
- **`<h2>` (`HP-02`)**: *Raising zebras, not unicorns.* → **`<h3>` (3)**: `The Foundation`, `The Process`, `The Flight`
- **`<h2>` (`HP-03`)**: *Five units. One compounding growth flywheel.* → **`<h3>` (5)**: `BW Marketing Collective`, `BW Media`, `BW Labs`, `BW Academy`, `BW Ventures`
- **`<h2>` (`HP-04`)**: *Core capabilities. Engineered to turn attention into revenue.* → **`<h3>` (9)**: 5 Core Disciplines + 3 Growth Stage Tracks + Custom Brief Heading
- **`<h2>` (`HP-05`)**: *Selected work. Real platforms and brands built for African organisations.* → **`<h3>` (4)**: `Ama-Zuma Group`, `OaksPlace Montessori`, `Exepath`, `NIDC Foundation`
- **`<h2>` (`HP-06`)**: *Real estate marketing engineered for qualified property demand.* → **`<h3>` (3)**: 3 Real Estate Capability Pillars
- **`<h2>` (`HP-07`)**: *Insights and playbooks. Practical frameworks grounded in African markets.* → **`<h3>` (4)**: 4 Verified Published Articles (`2026-04-17`)
- **`<h2>` (`HP-08`)**: *Ready to build growth infrastructure that endures?*

---

## 2. Internal Link Equity Distribution (`53` Crawlable `<main>` Links, `32` Unique Destinations, `0` `#` Links)

All approved Phase 07 priority destinations are reachable in **1 click** from `/` in static SSR HTML:

| Destination Group | Crawlable Destinations Exposed on `/` | Status (`DEC-024`) |
| --- | --- | --- |
| **Conversion** | `/contact`, `/contact?service=real-estate-marketing`, `mailto:outreach@bendingwaters.africa` | Planned P1 (`/contact`); Email live |
| **Real Estate Priority Pillar** | `/real-estate-marketing` (`HP-06` primary pill, `HP-08` secondary pill, plus Header 1-click & Services spotlight), `/blog/category/real-estate-marketing` (`HP-07` cluster bridge) | Planned P1 |
| **Company & Ecosystem** | `/about` (`HP-02`), `/ecosystem`, `/ecosystem#bw-academy`, `/ecosystem#bw-ventures`, `/ai` (`HP-03`, `HP-04`) | Planned P1 |
| **Services & Growth Stages** | `/services` (`HP-03`, `HP-04`), `/services/brand-strategy`, `/services/web-development`, `/services/seo-ai-search`, `/services/performance-marketing`, `/smb`, `/startups`, `/enterprise` (`HP-04`) | P1 hubs + P2 discipline details |
| **Verified Portfolio (`/work`)** | `/work` (`HP-01`, `HP-05`) + **8 verified `/work/[slug]` monographs**: `ama-zuma`, `nidc-foundation`, `oaksplace-montessori`, `exepath`, `forensic-accounting-website-development` (Okpako & Company), `waterhouse-analytics`, `studybridge-advisory`, `scotts-legal` | Planned P1 |
| **Editorial Insights (`/blog`)** | `/blog` (`HP-03`, `HP-07`, public UI label strictly **`Insights`** per `DEC-002`) + **4 verified `/blog/[slug]` articles**: `what-is-ai-search-optimization`, `what-is-cro`, `what-is-a-sales-funnel`, `what-is-performance-marketing` | Planned P1 |

*Important Disclosure*: Destination internal routes listed above are planned Phase 07 routes scheduled for upcoming build phases and are **not** yet implemented during Phase 13 (navigating to them locally returns Next.js `404` until their build phases execute, tracked under `DEC-024`).

---

## 3. Metadata, Canonicals & Pre-Launch SEO Locks

- **Active Metadata (`app/page.tsx`)**: Preserves Phase 11/12 unique `title.absolute` (`59` chars), commercial `description` (`151` chars), Open Graph (`en_NG`), and Twitter card metadata without altering canonical or redirect configurations.
- **Deferred Pre-Launch Locks (Untouched in Phase 13)**: `metadataBase`, `alternates.canonical`, `Organization` + `WebSite` JSON-LD, bespoke `1200×630` OG image, `app/robots.ts`, `app/sitemap.ts`, and `next.config.ts` redirects remain properly gated on `DEC-015`, `DEC-017`, `DEC-018`, and `DEC-019`.

---

## 4. Conversion Architecture & Analytics Readiness (Zero Production Scripts Installed)

Consistent with Phase 04/07 analytics governance (`docs/analytics-strategy.md`, `conversion-architecture.md`):
- **Zero production GA4, GTM, or Meta Pixel scripts** were installed and zero tracking IDs were invented during Phase 13.
- **Zero PII** is attached to any DOM attribute or query string.
- **Instrumentation-Ready Non-PII Data Attributes**: Every homepage conversion, service, portfolio, and insights link carries deterministic `data-cta-location`, `data-analytics-event` (`cta_click`, `case_study_view`, `article_engagement`, `email_click`), and `data-service-category` (`general`, `brand_strategy`, `web_development`, `seo_ai_search`, `performance_marketing`, `ai_labs`, `smb`, `startups`, `enterprise`, `real_estate_marketing`) hooks ready for clean future GTM/analytics wiring without markup rewrites.
- **Pending Conversion Channels (`DEC-020`)**: Verified WhatsApp Business CTA (`whatsapp_click`), official telephone (`phone_click`), and unified response SLA remain intentionally omitted from `HP-08` until confirmed by operations.
