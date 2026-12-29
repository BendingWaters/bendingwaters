# Project Context — Bending Waters Africa Website Redesign

## 1. Business Overview

- **Organisation**: Bending Waters Africa
- **Existing Website (Source of Truth)**: `https://bendingwaters.africa/`
- **Project**: Complete website redesign and technical rebuild

Bending Waters Africa's verified website and approved company materials are the sole source of truth for its business units, services, portfolio, case studies, achievements, and testimonials. A dedicated audit of the existing website and business discovery will be carried out in Phase 03 before real copy or service pages are authored. Never invent company facts, statistics, client relationships, or endorsements.

## 2. Project Objective

Build a premium, visually distinctive, interactive, and SEO-driven corporate website that positions Bending Waters Africa as a credible growth partner for businesses across Africa.

The new website must balance:
- Corporate credibility and clear business ecosystem communication.
- Creative digital art direction, editorial typography, and refined GSAP motion design.
- Technical SEO excellence, discoverable blog architecture, and measurable lead generation.
- Strong Core Web Vitals, mobile-first responsiveness, and WCAG 2.2 AA accessibility.

## 3. Target Audiences

- **Primary Corporate Audiences**: Decision-makers, founders, and business leaders seeking a credible growth and marketing partner across Africa *(specific segments and business-unit offerings to be validated during Phase 03 business discovery)*.
- **Strategic Real Estate Marketing Audiences** *(preliminary — must be validated against confirmed service offerings)*:
  - Real estate developers and property development companies.
  - Real estate agencies and property marketing businesses.
  - Property investment companies and real estate entrepreneurs.

## 4. Long-Term Business Goals

1. Strengthen Bending Waters Africa's brand positioning and digital presence.
2. Clearly communicate its business ecosystem, services, and capabilities.
3. Present verified portfolio work, case studies, and business achievements.
4. Deliver a premium, memorable, and responsive digital experience.
5. Improve organic search visibility across priority commercial and informational topics.
6. Resolve existing blog ranking and content discoverability challenges.
7. Build search authority for real estate marketing keywords via a dedicated `/real-estate-marketing` pillar page and supporting content clusters.
8. Generate qualified business enquiries and consultations.
9. Enable comprehensive analytics, SEO performance monitoring, and conversion tracking.

## 5. Verified Technology Stack

Established and verified during Phase 01:

| Layer | Technology | Installed Version | Notes |
| --- | --- | --- | --- |
| Framework | Next.js | `16.5.3` | App Router, root `app/`, Turbopack, `cacheComponents: true`, `partialPrefetching: true` |
| UI Runtime | React / React DOM | `19.3.1` | Server Components by default; Client Components at interactive leaves |
| Language | TypeScript | `5.9.3` | `strict: true`, `@/*` → `./*` alias |
| Styling | Tailwind CSS | `4.3.3` | Loaded via `@tailwindcss/turbopack@4.3.3` in `next.config.ts` (`@import "tailwindcss";`) |
| Animation | GSAP & `@gsap/react` | `3.15.1` / `2.1.2` | Primary motion engine (`useGSAP()`, `ScrollTrigger`) |
| Linting | ESLint & `eslint-config-next` | `10.17.0` / `16.5.3` | Flat config (`eslint.config.mjs`); run via `npm run lint` (`eslint`) |
| Tooling | Node.js / npm / Git | Node `v26.15.1`, npm `11.1.0` | Lockfile: `package-lock.json`; remote: GitHub `origin` |

## 6. Core Requirements

- **Authenticity**: Preserve Bending Waters Africa's real brand identity and factual business record; never copy design references (`https://bendingspoons.com/`, `https://waaw.design/`).
- **Approved Typography**: Integrate **Belleza** (`--font-display`, Regular `400` only), **Montserrat** (`--font-heading`), and **Inter** (`--font-body`) via `next/font/google` during the global design system implementation phase (no local licensed font files required).
- **SEO-First Architecture**: Server-rendered/statically crawlable HTML, Next.js Metadata API, structured data, clean URL structures, blog SEO architecture, and URL migration redirects.
- **Analytics Readiness**: Future integration with GA4, Google Search Console, Google Tag Manager, and Looker Studio with consistent event and conversion tracking.
- **Performance & Accessibility**: Mobile-first design targeting WCAG 2.2 AA, LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1, Lighthouse Performance ≥ 90, and SEO ≥ 95 where practical.

## 7. Project Constraints

1. Preserve the existing root-level `app/` directory; do **not** migrate to a `src/` directory.
2. Do **not** reinstall existing dependencies unnecessarily or replace the approved technology stack.
3. Do **not** add UI frameworks, component libraries, smooth-scrolling libraries, or competing animation libraries without explicit approval.
4. Follow installed package versions and check `node_modules/next/dist/docs/` before writing Next.js code.
5. Never fabricate company data, statistics, testimonials, search volumes, rankings, or analytics IDs/credentials.
6. Build progressively by approved phase; do not implement out-of-scope features prematurely.
