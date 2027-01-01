# Approved Website Architecture — Bending Waters Africa Website Redesign

- **Approval Date**: `2026-12-30` *(Theme & Colour Amendment **`DEC-025`** Applied `2026-12-31`)*
- **Status**: **AUTHORITATIVE & APPROVED BY PROJECT OWNER (AMENDED `2026-12-31`)**
- **Governance Role**: Single authoritative architectural reference governing implementation through production launch. On **`2026-12-31` (`DEC-025`)**, the project owner amended the colour, hero background, navigation theme, and section polarity rules to a **Light-Only Monochromatic Design System** inspired primarily by WAAW Design while preserving all IA, sitemap, 8-section homepage sequence, typography, Tailwind-first, GSAP motion, SEO, and accessibility approvals intact. Historical brand research and `2026-12-30` records remain preserved in `docs/project-decisions.md` and `docs/creative-direction/`.
- **Decision & Blocker Tracking**: All pending confirmations, evidence requests, and launch blockers are tracked in [docs/project-decisions.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/project-decisions.md).

---

## 1. Approved Technical Stack & Hard Constraints

- **Framework & Runtime**: Next.js `16.5.3` App Router (root-level `app/` preserved — **never** introduce `src/`), Turbopack, `cacheComponents: true`, `partialPrefetching: true`, React `19.3.1` (RSC default; narrow `"use client"` leaves), TypeScript `5.9.3` (`strict: true`, `@/*` → `./*`).
- **Styling & Motion**: Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), GSAP `3.15.1`, `@gsap/react` `2.1.2`, `gsap/ScrollTrigger` (`useGSAP({ scope })`, `gsap.matchMedia()`, native CSS for functional micro-interactions). Zero competing UI frameworks, animation libraries, or smooth-scroll hijacking libraries.
- **Performance & Accessibility**: Mobile-first targeting **WCAG 2.2 AA**, `LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`, Lighthouse Performance `≥ 90`, SEO `≥ 95`.

---

## 2. Approved Brand Identity, Colours, Hero Polarity & Typography

### 2.1 Provisional Canonical Brand Naming & Logo Integrity
- **Provisional Canonical Public-Facing Name**: **`Bending Waters Africa`** *(short-form reference: **`Bending Waters`**)*.
- **Logo Artwork**: Preserve the existing approved company logo artwork — **do not redesign**. Clean vector SVG exports (white, black, brand-colour where available, plus favicons) are logged in `DEC-009` as a production launch requirement and do **not** block Phase 08.
- **Business Unit Naming**: Preserve verified names; `BW Marketing Collective` vs. `BW Collective` remains pending final confirmation (`DEC-008`). Never invent or rename units.

### 2.2 Approved Light-Only Monochromatic Website Interface Palette (`DEC-025`, `2026-12-31` — Supersedes `DEC-003`/`DEC-004`)
Use **semantic CSS custom properties / Tailwind v4 `@theme` tokens in `app/globals.css` exclusively** — never scatter hardcoded HEX values across components. All public-facing pages remain permanently light (`color-scheme: only light`), even when the OS prefers dark mode.

| Role | Token Purpose | Approved HEX | WCAG 2.2 AA Verification & Rules |
| --- | --- | :---: | --- |
| **White** | Primary website background, approved Homepage Hero canvas, header & mobile overlay | **`#FFFFFF`** | `#000000`: **`21.00:1` AAA** · `#171717`: **`17.93:1` AAA** · `#525252`: **`7.81:1` AAA** · `#666666`: **`5.74:1` AA**. |
| **Off White** | Supporting section backgrounds (`surface="soft"`), inset panels, subtle surface differentiation | **`#F5F5F5`** | `#000000`: **`19.26:1` AAA** · `#171717`: **`16.44:1` AAA** · `#525252`: **`7.17:1` AAA** · `#666666`: **`5.27:1` AA**. |
| **Light Grey** | Hairline borders, section dividers, subtle decorative elements, disabled borders | **`#E5E5E5`** | Decorative hairlines only (`1.26:1` on `#FFFFFF`). |
| **Medium Grey** | Decorative details (slashes, inactive dots) & inactive states ONLY | **`#A3A3A3`** | **`2.52:1` on `#FFFFFF` — NEVER use for essential text or active labels.** |
| **Dark Grey** | Supporting typography, secondary descriptions, default nav links | **`#525252`** | `7.81:1` on `#FFFFFF` / `7.17:1` on `#F5F5F5` (**PASS AAA**). |
| **Near Black** | Primary body text, long-form prose, selected interface elements | **`#171717`** | `17.93:1` on `#FFFFFF` / `16.44:1` on `#F5F5F5` (**PASS AAA**). |
| **Pure Black** | Primary visual accent, major headings, primary actions (`#FFFFFF` ink), `:focus-visible`, light-surface wordmark | **`#000000`** | `21.00:1` on `#FFFFFF` / `19.26:1` on `#F5F5F5` (**PASS AAA**). |

- **Subordinate Monochromatic WCAG AA Helpers**: `--color-text-muted` (`#666666`, `≥ 4.82:1` AA across all light surfaces), `--color-border-strong` (`#737373`, `≥ 4.35:1` WCAG 1.4.11 UI borders), `--color-action-primary-hover` (`#262626`, `15.13:1` AAA with White text), `--color-soft-border` (`#D4D4D4`), `--color-surface-subtle` (`#EBEBEB`). Functional status indicators remain monochromatic by default.
- **Explicitly Retired UI Colours & Dark Contexts**: **`#FF5722`** (from website UI), **`#FF5500`**, **`#C85C2A`**, default Tailwind `orange-*` (`--color-orange-*: initial;`), dark mode, `prefers-color-scheme: dark`, dark full-width sections, Deep Black `#0A0A0A` hero, and dark navigation overlays. *(Historical `2026-12-30` brand audit records and unmodified company logo files remain preserved.)*

### 2.3 Revised Approved Hero Direction (`DEC-025` & `DEC-027`, `2026-12-31` — Supersedes `DEC-005` & Bending Spoons Hero Composition)
- **Homepage Hero Background**: **Pure White (`#FFFFFF`)** (`DEC-025`).
- **Primary Hero Reference (`DEC-027`)**: **WAAW Design (`https://waaw.design/`)** governs homepage hero visual composition, layout, restrained Belleza typography sizing (`text-hero-editorial`: `36px` mobile → `53–60px` desktop), concise copy, whitespace, slim monochromatic pill CTAs, staggered edge-to-edge verified portfolio showcase strip (`Ama-Zuma Group`, `NIDC Foundation`, `OaksPlace Montessori`, `Exepath` in original full colour), `"bwEditorial"` GSAP motion, and mobile ergonomics — replacing Bending Spoons' hero visual composition while preserving visible SSR `<h1>` & Tile 1 at `opacity: 1`.

### 2.4 Approved Typography (`DEC-006`)
- **`--font-display` — Belleza**: Primary display & heading typography (**Regular `400` ONLY**; set `font-synthesis-weight: none`; never artificially synthesise bold weights).
- **`--font-heading` — Montserrat**: Secondary headings (`<h3>`/`<h4>`), uppercase labels/indices, and selected typographic emphasis (`500`, `600`, `700`).
- **`--font-body` — Inter**: Body copy, navigation, buttons, forms, metadata, and long-form `/blog` prose (`400`, `500`, `600`).
- **Typographic Treatment Reference**: **Bending Spoons** (monumental scale contrast, clean alignment, intentional line breaks, generous whitespace).

### 2.5 Approved Creative Direction Matrix (`DEC-007`, Amended `DEC-025`)
Authoritative source: [approved-creative-direction.md](../creative-direction/approved-creative-direction.md).
- **Bending Waters Africa**: Authentic brand identity, verified business facts, preserved logo artwork.
- **WAAW Design**: Light-only monochromatic visual treatment (`#FFFFFF`–`#000000`), light backgrounds, whitespace, **homepage hero composition/layout/typography sizing/CTAs/media/motion/responsiveness (`DEC-027`)**, layout philosophy, motion personality, signature animation experience, navigation visual concept, portfolio presentation, real estate marketing art direction, blog editorial direction.
- **Bending Spoons**: General photography direction, typographic treatment, graphic language, corporate credibility, and *(supporting recommendation adapted with WAAW layouts)* business ecosystem presentation — all adapted to the approved light-only monochromatic palette *(superseded for homepage hero visual composition under `DEC-027`)*.

---

## 3. Approved Sitemap & URL Architecture (`DEC-001`, `DEC-002`)

### 3.1 Launch-Critical Footprint (Priority 1)
- **Core, Ecosystem & Conversion (10 routes)**:
  - `/` (Homepage) · `/about` (Rewritten corporate page — zero NP Digital remnants) · `/ecosystem` (5-unit flywheel hub) · `/ai` (Rewritten `BW Labs` — retained existing URL) · `/services` (Unified discipline hub replacing `404` `/solutions`) · **`/real-estate-marketing`** (Flagship B2B priority pillar) · `/smb`, `/startups`, `/enterprise` (Retained growth-stage pages linked to verified proof) · `/contact` (Unified contextual enquiry form + direct channels).
- **Portfolio (11 routes)**:
  - `/work` (Alternating WAAW index with non-indexed discipline filter) + all **10 retained verified `/work/[slug]` monographs** (`Ama-Zuma`, `Okpako & Company`, `WaterHouse Analytics`, `StudyBridge Advisory`, `Scott's Legal`, `NIDC Foundation`, `OaksPlace Montessori`, `Exepath`, `TrendsWatch`, `Ardwatter`).
- **Editorial Insights (Retained `/blog` URL + `Insights` UI Label)**:
  - `/blog` · `/blog/page/[page]` (crawlable pagination replacing `opacity-0` `Load More`) · `/blog/category/real-estate-marketing`, `/blog/category/digital-marketing`, `/blog/category/branding` (`≥ 3`-post automated indexing gate) · **12 live + 1 recovered `/blog/[slug]` articles** (+ any additional verified posts from Sanity export) · **5 Launch Wave Real Estate Cluster guides** (Days 1–90).
- **Compliance & Crawl System (5 routes)**:
  - `/privacy-policy`, `/terms-of-use`, `/cookie-policy` (replacing broken `404` `/legal`) · `app/not-found.tsx` (custom 404, `noindex`) · `app/robots.ts` · `app/sitemap.ts`.

### 3.2 Supporting & Deferred Expansion Tiers (Priorities 2–4)
- **Priority 2**: 4 specialist commercial pages (`/services/brand-strategy`, `/services/web-development`, `/services/seo-ai-search`, `/services/performance-marketing`), `/careers` *(pending HR confirmation)*, and `/blog/category/seo-and-ai-search` (`noindex` until ≥ 3 posts).
- **Priority 3–4 (Deferred until verified content gates met)**: 6 Expansion Wave Real Estate articles, verified Real Estate case studies (`/work/[real-estate-slug]`), `/services/content-and-media`, `/authors/[slug]` (≥ 2 named authors with ≥ 3 posts each), conditional standalone `/ecosystem/[slug]` pages (`BW Media`, `BW Academy`, `BW Ventures`), and future `/industries/[slug]`.

### 3.3 Strict Intent Separation & URL Equity Rules
- **Services (`/services`, `/services/[slug]`, `/ai`)** = Discipline intent (*what we build*).
- **Stages (`/smb`, `/startups`, `/enterprise`)** = Company-size intent (*who you are*).
- **Real Estate (`/real-estate-marketing`)** = Sole commercial B2B real estate agency pillar (*vertical hire intent*).
- **Blog (`/blog/[slug]`)** = Informational & tactical playbooks (*never cannibalising commercial agency intent*).
- **High-Risk Migrations Held Pending Evidence**: Do not implement redirects or irreversible URL changes until GSC, GA4, Sanity full export, `/blog/undefined` investigation, and canonical host confirmation (`DEC-015`–`DEC-019`) are complete and approved.

---

## 4. Approved Eight-Section Homepage Sequence

Preserved verbatim from [homepage-blueprint.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/architecture/homepage-blueprint.md) — **do not generate an alternative homepage structure unless a significant architectural defect is discovered**:

| Order | Section ID | Section Name | Light-Only Surface (`DEC-025` Amended `2026-12-31`) | Assigned Creative Reference |
| :---: | :---: | --- | --- | --- |
| — | `GL-HEADER` | Global Header & Navigation | Light-Only White (`#FFFFFF`) / Transparent over White | WAAW Design |
| **1** | `HP-01` | **Hero: Creative Positioning & Verified Work Preview** | **Pure White (`#FFFFFF`)** *(supersedes `#0A0A0A`)* | **WAAW Design** *(Composition, Sizing, CTAs, Work Strip, Motion — `DEC-027`)* |
| **2** | `HP-02` | **Brand Thesis, Manifesto & Three-Stage Growth Arc** | Pure White (`#FFFFFF`) + Off White (`#F5F5F5`) inset | Bending Spoons (Type/Credibility) + WAAW (Layout) |
| **3** | `HP-03` | **The Five-Unit Growth Ecosystem *(Including `BW Labs`)*** | Framed Off-White Inset (`#F5F5F5` + `#E5E5E5` border) | Bending Spoons Clarity + WAAW Layout & **Signature Motion** |
| **4** | `HP-04` | **Core Capabilities & Buyer Growth Stages** | Pure White (`#FFFFFF`) + Off-White (`#F5F5F5`) brief strip | WAAW (Hairline Ledger) + Bending Spoons (Icons) |
| **5** | `HP-05` | **Selected Work & Verified Delivery Proof** | White (`#FFFFFF`) / Off White (`#F5F5F5`) + Light Muted (`#EBEBEB`) mats | WAAW (Alternating Monographs) + Bending Spoons (Framing) |
| **6** | `HP-06` | **Strategic Priority Spotlight: Real Estate Marketing** | Framed Off-White Inset (`#F5F5F5`) with `#000000` rule/CTA | WAAW (Editorial Luxury Inset) |
| **7** | `HP-07` | **Editorial Insights & Playbooks** | Pure White (`#FFFFFF`) | WAAW (`1.3:1` Magazine Spread) |
| **8** | `HP-08` | **Final Conversion Chapter** | Off White (`#F5F5F5`) or Pure White (`#FFFFFF`) with `#E5E5E5` rule | Bending Spoons + WAAW |
| — | `GL-FOOTER` | Global Institutional Footer | Pure White (`#FFFFFF`) / Off White (`#F5F5F5`) with `#E5E5E5` top rule | Bending Spoons + WAAW |

---

## 5. Approved Navigation Hierarchy (`navigation-architecture.md`, Amended `2026-12-31`)

- **Desktop Floating 3-Track Header (`1fr auto 1fr` at `xl`, flex at `1024px–1279px`)**:
  - **Left**: Verified Black Wordmark → `/` (`public/logo_black.png` provisionally under `DEC-009`, accessible label fixing `alt="lod"`).
  - **Centre (6 100% SSR Crawlable `<Link>` Items)**: **`Services`** (`/services` + WAAW light descriptor dropdown exposing Core Capabilities, Stages `/smb`/`/startups`/`/enterprise`, `/ai`, and Off-White Real Estate Spotlight) · **`Real Estate`** (`/real-estate-marketing` — direct 1-click) · **`Ecosystem`** (`/ecosystem`) · **`Work`** (`/work`) · **`Insights`** (`/blog`) · **`About`** (`/about`).
  - **Right**: Monochromatic Primary CTA **`Book a Consultation`** (`/contact` — Pure Black `#000000` fill, Pure White `#FFFFFF` text `21:1` AAA).
- **Mobile Navigation (`< 1024px`)**: Compact sticky white bar opening WAAW-inspired **numbered light editorial sheet (`#FFFFFF`, `01`–`06`)** with Black Belleza labels, subtle `#E5E5E5` dividers, CSS expandable groups, and pinned Off-White bottom bar (`Book a Consultation`, verified WhatsApp once confirmed, `outreach@bendingwaters.africa`).
- **Footer**: Light-only institutional 5-column directory (`#FFFFFF` / `#F5F5F5` + `#E5E5E5` dividers) + clickable 5-unit strip + verified Ikeja HQ & active socials + live `/privacy-policy`, `/terms-of-use`, `/cookie-policy` (zero `404` or `#` dead links).

---

## 6. Outstanding Decisions & Implementation Dependencies

Full register: [docs/project-decisions.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/project-decisions.md).
- **Zero Phase 08 Blockers**: Missing vector logo SVGs, company facts, GSC/GA4/Sanity exports, real estate proof/imagery, WhatsApp/SLA, and legal policies do **not** block Phase 08 design system & typography implementation.
- **Production Launch Blockers (Tracked for Phases 10–12)**: Vector SVG logos (`DEC-009`), verified company facts (`DEC-011`), 3 replacement portfolio mockups & Scott's Legal fix (`DEC-013`), Real Estate geographic scope & architectural visuals (`DEC-014`), GSC/GA4/Sanity exports & `/blog/undefined` investigation (`DEC-015`, `DEC-017`), canonical host & final redirects (`DEC-018`, `DEC-019`), unified SLA/WhatsApp/form routing (`DEC-020`), and approved Privacy/Terms/Cookie policies (`DEC-021`).
- **Permanent Exclusions (`DEC-010`)**: All third-party NP Digital template remnants (`Ubersuggest`, `AnswerThePublic`, `RefiJet`–`CNN` logos, `+1,000 employees`, `28 countries`, unverified stats/testimonials, template videos / `videeo.mp4`) are strictly excluded from the replacement site.

---

## 7. Current Implementation & Phase 11 Readiness Confirmation (`2026-12-31`)

Phases 08, 09, and 10 have been implemented and amended to the **Light-Only Monochromatic Design System (`DEC-025`, `2026-12-31`)** using:
- Next.js `16.5.3` App Router (root `app/`), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.3`, GSAP `3.15.1`, `@gsap/react` `2.1.2`, `ScrollTrigger`.
- `next/font/google`: **Belleza (`400`)**, **Montserrat** (variable), **Inter** (variable).
- Light-only monochromatic semantic palette (`app/globals.css`, `color-scheme: only light`): White `#FFFFFF`, Off White `#F5F5F5`, Light Grey `#E5E5E5`, Medium Grey `#A3A3A3` (decorative/inactive only), Dark Grey `#525252`, Near Black `#171717`, Pure Black `#000000`, plus WCAG AA helpers (`#666666`, `#737373`, `#262626`, `#D4D4D4`, `#EBEBEB`).
- WAAW Design light-only layout philosophy & navigation, Bending Spoons typographic/photographic/hero visual composition adapted to Pure White (`#FFFFFF`), and this approved architecture.
