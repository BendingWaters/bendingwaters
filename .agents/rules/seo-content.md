---
trigger: model_decision
description: "Apply when authoring or reviewing page copy, Next.js metadata, canonical URLs, JSON-LD structured data, sitemap/robots, redirects, blog architecture, internal links, or real estate marketing SEO content."
---

# SEO & Content Integrity Rules

Apply these standards alongside `docs/seo-strategy.md` and `docs/project-context.md` for all content, metadata, routing, blog, and SEO work.

## Factual & Brand Accuracy

- Treat Bending Waters Africa's verified website (`https://bendingwaters.africa/`) and approved company materials as the sole factual source of truth.
- Never fabricate company services, business units, statistics, achievements, client relationships, case studies, testimonials, keyword search volumes, or ranking positions.
- When required factual information is unavailable, insert a clearly marked placeholder or request stakeholder clarification.

## Technical & On-Page SEO

- Ensure all important public copy, headings, and internal links render in initial server HTML—never gate core content behind client-side JavaScript.
- Provide unique, intent-aligned `title`, `description`, `alternates.canonical`, and Open Graph metadata on every indexable route via the Next.js Metadata API.
- Maintain a single `<h1>` per page followed by a clean, non-skipping heading hierarchy (`<h2>` → `<h3>` → `<h4>`).
- Add accurate JSON-LD structured data (`Organization`, `WebSite`, `BreadcrumbList`, `Service`, `Article`) matching visible on-page content only.
- Use clean, lowercase, hyphenated URLs, descriptive image `alt` text, XML sitemap (`app/sitemap.ts`), `app/robots.ts`, and permanent redirects for migrated legacy URLs.

## Blog & Real Estate Marketing SEO

- Support complete blog SEO metadata: unique slug, SEO title, meta description, target & supporting keywords, documented search intent, author, publish/updated dates, featured image + alt text, category, canonical URL, related articles, contextual internal links, `Article` JSON-LD, and indexing controls.
- Enforce one primary search intent per URL to prevent duplicate articles and keyword cannibalisation; never use keyword stuffing or thin doorway pages.
- Follow the approved Phase 07 URL and intent architecture (`docs/architecture/approved-architecture.md`): retain `/blog` URLs (public UI label `Insights`), maintain strict search-intent separation across Services (`/services`, `/services/[slug]`, `/ai`), Growth Stages (`/smb`, `/startups`, `/enterprise`), and the dedicated `/real-estate-marketing` pillar, and hold high-risk redirects/irreversible migration decisions pending GSC/Sanity verification (`docs/project-decisions.md`).
- For `/real-estate-marketing` and its supporting blog clusters: preserve the approved pillar/cluster IA while keeping quantitative search volumes marked unavailable until Keyword Planner/Ahrefs/GSC exports arrive, and never present cross-sector case studies as real estate projects.
- Build contextual hub-and-spoke internal links connecting pillar pages, services, case studies, and blog clusters with descriptive anchor text.
