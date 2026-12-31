# SEO Strategy — Bending Waters Africa

## 1. Strategic Context

Organic search visibility is a foundational business requirement for the redesign. The Phase 04 SEO audit (`2026-12-29`, documented in `docs/seo/`) confirmed concrete technical root causes behind the existing website's discoverability challenges: missing `/robots.txt` (`404`) and `/sitemap.xml` (`404`), `0/32` meta descriptions/canonicals/JSON-LD, `20/32` duplicate page titles, `22` broken internal `404` URLs, a temporary `307` apex→`www` redirect, uncached dynamic SSR on blog posts, invisible `opacity-0` client-only blog pagination beyond 13 posts, and zero existing real estate marketing content. Every architectural, routing, and content decision must prioritise crawlability, search intent alignment, and measurable organic growth.

See `docs/seo/seo-audit-summary.md` and the full `docs/seo/` suite for technical findings, keyword research (`keyword-research.csv`), competitor intelligence (`competitor-analysis.md`), `/real-estate-marketing` pillar brief (`real-estate-pillar-strategy.md`), content clusters (`content-cluster-strategy.md`), internal linking (`internal-linking-strategy.md`), migration plan (`seo-migration-plan.csv`), Next.js SEO architecture (`nextjs-seo-architecture.md`), CMS requirements (`blog-cms-seo-requirements.md`), and data access blockers (`data-access-requirements.md`).

**Phase 07 Approved SEO & URL Architecture (`2026-12-30`)**: Governed by `docs/architecture/approved-architecture.md`—locks retaining `/blog` (UI label `Insights`) and preserving verified `/work/*` & `/blog/*` URL equity, enforcing a `≥ 3` published-article indexing gate on `/blog/category/[slug]`, replacing `opacity-0` `Load More` with crawlable `/blog/page/[page]`, maintaining strict intent separation across `/real-estate-marketing`, `/services/*`, `/ai`, and `/smb|/startups|/enterprise`, and excluding thin doorway/tag pages. High-risk redirects, canonical host selection, `/blog/undefined` investigation, and full Sanity/GSC verification remain gated in `docs/project-decisions.md` (`DEC-015`–`DEC-019`). Consult `docs/architecture/sitemap.md`, `docs/architecture/page-seo-mapping.csv`, `docs/architecture/internal-linking-map.csv`, `docs/architecture/url-migration-mapping.csv`, and `docs/architecture/real-estate-content-architecture.md`.

## 2. Technical SEO Requirements

All public pages must support:
- **Server-Rendered / Static HTML**: Deliver core headings, body copy, links, and metadata in initial HTML via Next.js App Router Server Components and static prerendering; never require client-side JavaScript to expose critical content.
- **Next.js Metadata API**: Unique, intent-aligned `<title>` tags and meta descriptions on every route via `metadata` or `generateMetadata`.
- **Canonical URLs**: Explicit `alternates.canonical` on every indexable route to prevent duplicate-URL dilution.
- **Semantic Hierarchy**: One `<h1>` per page with logical `<h2>`–`<h4>` structure and proper HTML landmarks.
- **Crawl Infrastructure**: Dynamic XML sitemap (`app/sitemap.ts`), `app/robots.ts`, clean lowercase hyphenated URLs, and proper HTTP `404` (`not-found.tsx`) / `500` error handling.
- **Social & Rich Metadata**: Open Graph (`og:*`) and Twitter/X card metadata plus validated **JSON-LD** structured data where relevant (`Organization`, `WebSite`, `BreadcrumbList`, `Service`, `Article`, `FAQPage` only where genuine FAQ content exists).
- **Media & Performance**: Optimised `next/image` assets with descriptive `alt` text, optimised fonts, mobile-first layout, and target Core Web Vitals (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1).

## 3. Blog SEO Architecture

The rebuilt blog must directly address current ranking and discoverability gaps. Every article schema and page must support:
- Unique, clean, descriptive article slug.
- Dedicated SEO title and meta description.
- Primary target keyword, supporting keywords, and documented search intent.
- Author attribution, publication date, and last-updated date.
- Featured image with descriptive `alt` text.
- Structured categories and purposeful tags (only index taxonomy pages that add genuine value; avoid thin tag archives).
- Canonical URL and explicit indexing controls (`index`/`noindex` where appropriate).
- Related articles and contextual internal links to services, case studies, and pillar pages.
- `Article` / `BlogPosting` JSON-LD structured data.

**Content Quality & Integrity Guardrails**:
- One clear search intent per article — prevent duplicate topics and keyword cannibalisation.
- Write people-first, accurate, original, useful content; never use keyword stuffing or publish thin doorway pages.
- Never fabricate statistics, research claims, business results, or testimonials.

## 4. Content Discoverability & Internal Linking

- Keep important service, pillar, case study, and blog pages reachable within shallow crawl depth from main navigation, hub pages, and footer links.
- Implement a **hub-and-spoke internal linking model**:
  - Pillar pages (such as `/real-estate-marketing`) link to supporting blog cluster articles, relevant case studies, and conversion pathways.
  - Supporting blog articles link back to their parent pillar page, related services, and sibling cluster articles using natural, descriptive anchor text.
  - Case studies link to relevant capabilities and enquiry journeys.

## 5. Real Estate Marketing SEO Priority

Real estate marketing is a core organic growth and lead-generation priority.

- **Proposed Pillar Route**: `/real-estate-marketing`
- **Target Audiences to Validate**: Real estate developers, property development companies, real estate agencies, property marketing businesses, property investment companies, and real estate entrepreneurs.
- **Supporting Ecosystem**: Dedicated pillar landing page + supporting blog content clusters + verified real estate case studies + service links + clear consultation/enquiry CTAs + conversion tracking.

### Preliminary Keyword Targets *(Unvalidated Research Inputs)*

These terms are **preliminary starting points only** — not validated search volumes or ranking guarantees:
- **Primary**: `Real estate marketing agency`, `Real estate marketing agency in Nigeria`, `Real estate marketing company in Lagos`, `Real estate digital marketing agency`, `Real estate marketing in Africa`.
- **Secondary**: `Real estate lead generation in Nigeria`, `Digital marketing for real estate companies`, `Marketing agency for property developers`, `Property marketing services`, `Social media marketing for real estate`, `SEO for real estate companies`, `Real estate advertising agency`, `Real estate branding agency`.
- **Informational (Cluster Topics)**: `Real estate marketing strategies`, `How to generate real estate leads in Nigeria`, `How to market real estate properties`, `Real estate content marketing`, `Real estate marketing automation`, `AI for real estate marketing`.

## 6. Keyword Research & Page Mapping Requirements

Phase 04 completed live SERP intent analysis, 10-competitor benchmarking, preliminary website-wide keyword mapping (`docs/seo/keyword-page-mapping.csv`), and a 6-cluster real estate content plan (`docs/seo/content-cluster-strategy.md`). **Quantitative search volume, keyword difficulty, and CPC metrics remain unavailable** pending authenticated Google Keyword Planner / Ahrefs / Semrush / GSC exports (`docs/seo/data-access-requirements.md`).

Before finalising `/real-estate-marketing` copy or major SEO landing/blog clusters:
1. Validate quantitative demand once Keyword Planner / Ahrefs / GSC exports are supplied.
2. Maintain strict search-intent separation (commercial agency intent on `/real-estate-marketing` vs. informational guides on `/blog/*`) to prevent keyword cannibalisation.
3. Disambiguate Bending Waters Africa explicitly as a B2B marketing & growth partner for property developers/real estate firms (not a land-selling brokerage network).
4. Avoid thin doorway location pages (e.g., Abuja) unless verified local operations and distinctive content exist.
5. Never fabricate search volumes, keyword difficulty scores, or current ranking positions.

## 7. URL Migration Requirements

Before launch cutover from the existing `https://bendingwaters.africa/` site:
- Inventory all existing indexed URLs, blog posts, and pages receiving organic traffic or backlinks.
- Preserve high-value URL slugs where sensible, or map every changed/retired URL to its closest relevant destination via permanent redirects (`301` / `308`) in `next.config.ts`.
- Avoid redirect chains, soft 404s, and orphaned high-authority legacy URLs.

## 8. Search Performance Measurement

Track ongoing organic performance via Google Search Console and GA4 (see `docs/analytics-strategy.md`):
- Search impressions, clicks, click-through rate (CTR), and average positions (including real estate marketing keyword clusters).
- Index coverage, sitemap processing, and crawl health across all pages and blog posts.
- Organic landing page engagement and organic lead conversions.
