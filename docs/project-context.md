# Project Context — Bending Waters Africa Website Redesign

## 1. Business Overview

- **Organisation**: **Bending Waters Africa** *(Provisional canonical public-facing name approved `2026-12-30`; short-form reference **`Bending Waters`**; `BW Marketing Collective` vs. `BW Collective` remains pending confirmation — see `docs/project-decisions.md`)*
- **Existing Website (Source of Truth)**: `https://bendingwaters.africa/` → redirects to `https://www.bendingwaters.africa/` *(currently Next.js App Router + Sanity CMS on Vercel)*
- **Headquarters (Verified)**: House Suite 100, Rear Car Park Wing, 8 Opebi Rd, Adebola, Ikeja 100281, Lagos, Nigeria
- **Direct Contact (Verified)**: `outreach@bendingwaters.africa` | Active social profiles linked: Facebook, Instagram, YouTube *(Twitter & LinkedIn currently `#` placeholders)*
- **Project**: Complete website redesign and technical rebuild

Bending Waters Africa positions itself as a **strategic growth infrastructure** partner built around a **five-unit flywheel ecosystem** (*BW Marketing Collective / BW Collective, BW Media, BW Labs, BW Academy, BW Ventures*) and a *"Raising zebras — resilient, profitable, community-rooted"* philosophy structured around three growth stages (*The Foundation → The Process → The Flight*).

**Verified Phase 03 Audit Findings & Conflicts Requiring Approval** *(audit completed 2026-12-29; full reports in `docs/audit/`)*:
- **Verified Delivery Proof**: 10 substantive client case studies exist on `/work/*` (Okpako & Company, Scott's Legal, Ardwatter, StudyBridge Advisory, TrendsWatch, WaterHouse Analytics, Ama-Zuma Group, NIDC Foundation, Exepath, OaksPlace Montessori) alongside 12 accessible educational blog articles on `/blog/*` (plus 1 broken `/blog/undefined` card).
- **Critical Source-of-Truth Conflict**: The existing live site contains suspected third-party NP Digital template content on `/about` (`Ubersuggest`, `AnswerThePublic`, `+1,000 Employees`, `+500 Clients`, `28 Countries`), unverified global client logos on `/` (`RefiJet`, `ZAGG`, `Adobe`, `Claire's`, `UTI`, `SoFi`, `CNN`), and conflicting internal statistics (`3+` vs `Five` units, `EST. 2026` vs `6+ Years`, `24hrs` vs `1–2 business days`). **None of these unverified claims or logos may be carried into the redesign until confirmed or replaced by company leadership.**
- **Real Estate Marketing Baseline Conflict / Gap**: While `/real-estate-marketing` is an approved strategic priority, the existing website contains **zero** real estate service pages, case studies, testimonials, or dedicated blog posts (only one passing mention inside `/blog/what-is-a-mood-board`). Verified real estate proof points and visual assets must be requested from leadership before drafting vertical-specific claims.
- **Phase 04 SEO & Competitor Audit Findings** *(completed 2026-12-29; full deliverables in `docs/seo/`)*: Confirmed missing `/robots.txt` & `/sitemap.xml` (`404`), `0/32` meta descriptions/canonicals/JSON-LD, `20/32` duplicate titles, `307` temporary apex redirect, uncached dynamic blog SSR, zero custom conversion events in frontend bundles despite GA4/Meta Pixel presence, and `8/9` live organic competitors offering WhatsApp enquiries alongside weak WordPress/CSR execution. Authenticated GSC, GA4, Sanity full post count, and Keyword Planner/Ahrefs exports remain required before finalising redirects and volume forecasts (`docs/seo/data-access-requirements.md`).
- **Phase 06 Approved Creative Direction (Superseded Colour/Theme Rules Updated `2026-12-31` under `DEC-025`)**: Originally locked Orange/Black/White (`#FF5722`, `#000000`, `#0A0A0A` Hero, `#FFFFFF`) on `2026-12-30` (`docs/creative-direction/approved-creative-direction.md`). **Amended `2026-12-31` (`DEC-025`)**: Project owner approved a **Light-Only Monochromatic Design System** inspired primarily by WAAW Design (`#FFFFFF` White primary background & Hero, `#F5F5F5` Off White, `#E5E5E5` Light Grey, `#A3A3A3` Medium Grey decorative/inactive, `#525252` Dark Grey, `#171717` Near Black, `#000000` Pure Black primary visual accent; retiring `#FF5722` UI accents, Deep Black hero, dark sections, dark navigation overlays, and theme switching while preserving original corporate brand history/logo artwork and fixed **Belleza / Montserrat / Inter** typography).
- **Phase 07 Approved Information Architecture & Website Structure** *(approved `2026-12-30`, amended `2026-12-31` for light-only monochromatic surfaces; authoritative spec in `docs/architecture/approved-architecture.md`; pending confirmations & launch blockers logged in `docs/project-decisions.md`)*: Locks the approved sitemap (`sitemap.md`), preserved 8-section homepage sequence (`homepage-blueprint.md`, now light-only White/Off-White with `#FFFFFF` Hero), WAAW light-only navigation hierarchy (`navigation-architecture.md`), retained `/blog` canonical URLs with `Insights` editorial label, `/ecosystem` + rewritten `/ai` strategy, strict Services × Stage × `/real-estate-marketing` separation, internal linking architecture, Next.js 16 App Router architecture preserving root `app/`, and permanent exclusion of all NP Digital third-party template remnants (`DEC-010`).
- **Phase 08 Implemented Global Design System & Typography Foundation** *(implemented `2026-12-30`, amended `2026-12-31` for Light-Only Monochromatic `DEC-025`; authoritative spec in `docs/design-system/`)*: Implements self-hosted `next/font/google` (`Belleza 400`, `Montserrat` variable, `Inter` variable) in `lib/fonts.ts`, single-source light-only Tailwind CSS v4 `@theme` / `[data-surface="light | soft"]` tokens in `app/globals.css` (`color-scheme: only light`, default Tailwind `orange-*` disabled, `#FF5722` retired from UI, monochromatic status tokens), `.editorial-prose` reading typography, 11 RSC layout/typography/UI/media primitives (`components/{layout,typography,ui,media}/`), and dev-only `/design-system` preview (`404` + `noindex` in production). All future phases MUST build upon these tokens and primitives.
- **Phase 09 Implemented GSAP Motion Design System & Animation Architecture** *(implemented `2026-12-30`, updated `2026-12-31` for monochromatic visual tokens; authoritative spec in `docs/motion-system/`)*: Implements modular client-only GSAP `3.15.1` + `@gsap/react` `2.1.2` entrypoints (`lib/motion/{gsap,scroll-trigger,split-text}.ts` with `CustomEase` `"bwEditorial"` matching CSS `--ease-editorial`), centralised tokens/easings/presets (`lib/motion/{tokens,easings,presets,types}.ts`), six lifecycle hooks (`hooks/motion/`), ten composable wrappers (`components/motion/`, including pure-RSC `StaggerItem`), three isolated monochromatic prototypes (reversible navigation overlay + 2 signature concepts), and dev-only `/motion-playground` (`404` + `noindex` in production).
- **Phase 10 Implemented Production Global Header & Navigation System** *(implemented `2026-12-30`, amended `2026-12-31` to light-only monochromatic composition; authoritative spec in `docs/navigation/`)*: Implements the light-only WAAW-inspired persistent global header (`components/navigation/site-header.tsx` + pure-RSC `<Suspense>` fallback `site-header-fallback.tsx` in root `app/layout.tsx`), single-source typed navigation configuration (`data/navigation.ts`, `types/navigation.ts`), verified light-background company wordmark (`public/logo_black.png` provisionally pending official SVGs under `DEC-009`), inline crawlable 3-zone light `Services` descriptor panel spotlighting `/real-estate-marketing`, full-screen white numbered mobile/tablet overlay (`01`–`06`) with CLS-free scroll locking (`hooks/use-scroll-lock.ts`) and lean core GSAP timelines (`hooks/motion/use-navigation-motion.ts`, zero `ScrollTrigger`/`SplitText`), and dev-preview isolation (`/design-system`, `/motion-playground`).
- **Phase 11 Implemented & Redesigned Production Homepage Hero (`DEC-027`, `2026-12-31`)** *(authoritative spec in `docs/homepage/`)*: Following project owner visual review, **WAAW Design** (`https://waaw.design/`) replaced Bending Spoons as the primary creative reference for the Homepage Hero (`HP-01`) without altering unrelated Bending Spoons approvals. `app/page.tsx` mounts the pure-RSC centered editorial hero (`components/sections/home-hero.tsx`) with calibrated Belleza `<h1>` typography (`text-hero-editorial`: `36px` mobile → `53–60px` desktop), concise Inter supporting copy (`16px–18px`), slim monochromatic pill CTAs (`ButtonLink shape="pill"`), zero horizontal/vertical separators, and an edge-to-edge staggered horizontal showcase (`components/sections/home-hero-work-strip.tsx`) of four verified Bending Waters Africa client projects in authentic full colour (`Ama-Zuma Group`, `NIDC Foundation`, `OaksPlace Montessori`, `Exepath`) paired with LCP-safe GSAP choreography (`hooks/motion/use-hero-motion.ts`). Real Estate Marketing stays 1-click discoverable in global navigation and retains its dedicated future `HP-06` homepage spotlight and `/real-estate-marketing` SEO pillar strategy.
- **Phase 12 Completed Homepage Visual Review, Creative Refinement & Quality Benchmark (`2026-12-31`)** *(authoritative spec in `docs/homepage/refinement/`)*: Verified the project-owner-approved hero and global navigation via headless Chromium before-and-after captures (`1920px`–`320px` + mobile landscape + 200% zoom) alongside live WAAW Design captures and an independent read-only audit. Resolved all 4 High, 5 Medium, and 6 Low findings (`R1`–`R8`) and established [docs/homepage/refinement/homepage-quality-benchmark.md](homepage/refinement/homepage-quality-benchmark.md) as the mandatory visual and engineering benchmark.
- **Phase 13 Implemented Remaining Production Homepage Sections (`HP-02`–`HP-08`, `2027-01-01`)** *(authoritative spec in `docs/homepage/sections/`)*: Preserved approved `HP-01` Hero and `GL-HEADER` completely intact while completing all 7 remaining sections of the approved eight-section homepage sequence in pure RSC (`components/sections/home/`, `data/home-sections.ts`, `types/home.ts`): `HP-02` Brand Thesis & Three-Stage Arc (`4:8` split + framed `#F5F5F5` track), `HP-03` Five-Unit Ecosystem (framed `#F5F5F5` inset `5:7` flagship signature showcase with `<2 KB` flywheel conduit SVG, valid HTML5 `<h3>`/`<button>`, keyboard Arrow/Tab support, and mobile CSS disclosures), `HP-04` Core Capabilities hairline ledger (`01`–`05`, `1.5px` geometric icons) + distinct 3-stage track (`/smb`, `/startups`, `/enterprise`) + custom-brief banner, `HP-05` Selected Work alternating full-colour monographs (`Ama-Zuma`, `OaksPlace`, `Exepath`, `NIDC`) + 4-row verified archive ledger (`Okpako`, `WaterHouse`, `StudyBridge`, `Scott's Legal`), `HP-06` framed `#F5F5F5` inset Real Estate Marketing vertical spotlight with B2B disambiguation & transparent cross-sector proof, `HP-07` `1.3:1` Editorial Insights spread (`Insights` → `/blog`, 4 verified `2026-04-17` articles), and `HP-08` centered framed `#F5F5F5` inset closing conversion chapter with verified email/HQ only. Hardened Phase 09 `once: true` `ScrollTrigger` + `matchMedia` resize lifecycle across `hooks/motion/use-{reveal,stagger-reveal,image-reveal,text-reveal}.ts`, resolved all 17 independent read-only audit findings, verified `0px` overflow across 11 viewports (`1920px`–`320px` + landscape + 200% zoom), `0` console/page errors, `CLS 0.000`, and left `GL-FOOTER` cleanly documented as a pending global component (`DEC-020`/`DEC-021`).
- **No Fabrication Rule**: Never invent company facts, statistics, client relationships, or endorsements.

## 2. Project Objective

Build a premium, visually distinctive, interactive, and SEO-driven corporate website that positions Bending Waters Africa as a credible growth partner for businesses across Africa.

The new website must balance:
- Corporate credibility and clear business ecosystem communication.
- Creative digital art direction, editorial typography, and refined GSAP motion design.
- Technical SEO excellence, discoverable blog architecture, and measurable lead generation.
- Strong Core Web Vitals, mobile-first responsiveness, and WCAG 2.2 AA accessibility.

## 3. Target Audiences

- **Verified Existing Audience Tiers** *(from live `/smb`, `/startups`, `/enterprise`, `/about`)*:
  - **SMBs (`/smb`)**: African small and medium business owners needing practical branding, digital marketing, websites/stores, content production, and SME business registration support.
  - **Startups (`/startups`)**: Traction-stage startups seeking GTM strategy, launch campaigns, performance marketing, growth funnels, founder storytelling, and AI-assisted insights.
  - **Enterprise Teams (`/enterprise`)**: Larger organisations needing strategic consulting, brand governance, data/AI systems, media operations, and performance reporting.
  - **Niche Communities Referenced on `/`**: Fashion, Lifestyle, Founders, Startups, and Tech (Fintech, Agritech, Healthtech).
- **Strategic Real Estate Marketing Audiences** *(unvalidated hypotheses — confirmed absent from existing site during Phase 03; requires company validation against actual offering)*:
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

- **Authenticity**: Preserve Bending Waters Africa's real brand identity and factual business record; never copy design references (Primary creative/visual/motion reference: `https://waaw.design/`; Secondary corporate/IA reference: `https://bendingspoons.com/`).
- **Implemented Typography**: **Belleza** (`--font-display`, Regular `400` only), **Montserrat** (`--font-heading`, variable), and **Inter** (`--font-body`, variable) are integrated via `next/font/google` in `lib/fonts.ts` and mapped via `@theme inline` in `app/globals.css` (`docs/design-system/typography-system.md`).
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
