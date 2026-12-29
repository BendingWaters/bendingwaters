# SEO Strategy — Bending Waters Africa

## 1. Strategic Context

Organic search visibility is a foundational business requirement for the redesign. The existing website reportedly faces blog ranking and discoverability challenges alongside insufficient search performance tracking. Every architectural, routing, and content decision must prioritise crawlability, search intent alignment, and measurable organic growth.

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

Before building `/real-estate-marketing` or major SEO landing/blog clusters:
1. Conduct proper keyword research for Nigerian and broader African search markets.
2. Analyse search intent (commercial, transactional, informational) for each candidate keyword.
3. Audit competing websites and SERP formats.
4. Identify content gaps and differentiation opportunities grounded in Bending Waters Africa's real strengths.
5. Produce an approved **keyword-to-page mapping** that assigns a single primary intent per URL to prevent cannibalisation.
6. Never fabricate search volumes, keyword difficulty scores, or current ranking positions.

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
