# Phase 07 Architecture Summary & Validation Report — Bending Waters Africa

- **Phase**: Phase 07 — SEO-Driven Information Architecture and Website Structure
- **Date**: `2026-12-30`
- **Status**: **APPROVED BY PROJECT OWNER (`2026-12-30`) — READY FOR PHASE 08**
- **Authoritative References**: [approved-architecture.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/architecture/approved-architecture.md) & [docs/project-decisions.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/project-decisions.md).
- **Strict Scope Confirmation**: Planning, structural design, validation, approval governance, and documentation only. Zero production routes, CSS design tokens, typography configs, navigation components, pages, GSAP animations, forms, CMS schemas, analytics tags, or redirects were implemented.

---

## 1. Executive Summary

Phase 07 translates Bending Waters Africa's verified business audit (Phase 03), technical SEO & real estate competitor research (Phase 04), visual reference intelligence (Phase 05), and explicitly approved creative direction (Phase 06, `2026-12-30`) into a complete, scalable, SEO-driven website blueprint.

The proposed architecture resolves every structural failure of the existing site—eliminating **22 broken internal `404` links**, purging **NP Digital template copy/logos**, replacing **invisible client-only blog pagination** and **non-crawlable `href="#"` navigation**, fixing **missing crawl infrastructure (`robots.txt`/`sitemap.xml`) and `0/32` meta descriptions/canonicals/JSON-LD**, and establishing a commanding B2B commercial pillar at **`/real-estate-marketing`** backed by a 6-cluster organic content engine—while protecting existing URL equity and preventing thin-page bloat.

---

## 2. Architecture Snapshot

- **Proposed Launch-Critical Footprint (Priority 1)**:
  - **10 Core & Conversion Routes**: `/`, `/about`, `/ecosystem`, `/ai` (`BW Labs`), `/services`, **`/real-estate-marketing`**, `/smb`, `/startups`, `/enterprise`, `/contact`.
  - **11 Portfolio Routes**: `/work` + all **10 verified `/work/[slug]` case studies** (exact URLs preserved).
  - **17+ Editorial Routes**: `/blog` (retained — **not** migrated to `/insights`!), `/blog/page/[page]`, 3 Day-1 indexable categories (`real-estate-marketing`, `digital-marketing`, `branding`), all **12 live + 1 recovered `/blog/[slug]` articles** (fixing `/blog/undefined` and redirecting uppercase `/blog/what-is-digital-PR` → lowercase), plus **5 Launch Wave Real Estate Cluster guides** (Days 1–90).
  - **5 Compliance & System Routes**: `/privacy-policy`, `/terms-of-use`, `/cookie-policy` (replacing broken `404` `/legal`), custom `app/not-found.tsx`, `app/robots.ts`, `app/sitemap.ts`.
- **Important Supporting Routes (Priority 2)**: 4 commercial service pages (`/services/brand-strategy`, `/services/web-development`, `/services/seo-ai-search`, `/services/performance-marketing`), `/careers` *(pending HR confirmation)*, and `/blog/category/seo-and-ai-search` (`noindex` until ≥ 3 posts).
- **Post-Launch & Future Expansion (Priorities 3–4)**: 6 Expansion Wave Real Estate articles, verified Real Estate case studies (`Cluster F`), `/services/content-and-media`, `/authors/[slug]` (once ≥ 2 authors have ≥ 3 posts), conditional standalone `/ecosystem/[slug]` pages (only when Media/Academy/Ventures publish real programmes), and future `/industries/[slug]`.
- **Homepage Narrative Sequence (`homepage-blueprint.md`)**: **Global Header + 8 Focused Narrative Sections + Global Footer** alternating Black, White, Framed Dark, and Soft Neutral polarity (`HP-01` Hero → `HP-02` Thesis & 3-Stage Arc → `HP-03` 5-Unit Ecosystem + `BW Labs` → `HP-04` Core Capabilities & Stages → `HP-05` Selected Work & Verified Proof → `HP-06` Real Estate Marketing Spotlight → `HP-07` Editorial Insights → `HP-08` Closing Conversion Chapter).
- **Navigation Architecture (`navigation-architecture.md`)**: WAAW floating 3-track desktop header (`Services` [crawlable dropdown + Real Estate spotlight] · **`Real Estate`** [direct 1-click!] · `Ecosystem` · `Work` · `Insights` (`/blog`) · `About` + Right Primary CTA `Book a Consultation` → `/contact`), WAAW numbered dark mobile overlay (`01`–`06` + pinned CTA/WhatsApp/Email bar), and clean 5-column Black institutional footer with zero `404` or `#` dead links.
- **Technical Next.js 16 Architecture (`nextjs-route-architecture.md`)**: Preserves root `app/` (no `src/`), leverages Next.js `16.5.3` `cacheComponents: true` + `partialPrefetching: true` (`"use cache"`, `cacheLife`, `cacheTag`), async `params`/`searchParams` with `PageProps`/`LayoutProps`, RSC-by-default with narrow `"use client"` leaves, and `<Suspense>` around `/contact` query pre-selection.

---

## 3. Six-Pillar Architecture Validation Checklist (Prompt Section 34)

| Validation Pillar | Verification Outcome | Identified Weaknesses / Residual Risks & Mitigations |
| --- | :---: | --- |
| **1. Business Requirements** | **Pass (with Pre-Launch Confirmations)** | Accurate 5-unit model, verified 10 case studies, clear Services × Stage × Vertical structure, dual Form + WhatsApp lead generation. *Risk*: Missing real estate client proof, NP Digital copy purge sign-off, and unconfirmed `BW Labs`/`SME Registration`/`Careers` details. *Mitigation*: Built-in zero-fabrication fallback states documented in every blueprint and CSV. |
| **2. Creative Requirements** | **Pass** | Strictly honours `2026-12-30` Approved Creative Direction Matrix: Bending Spoons (Hero visual, Typography treatment in `Belleza`/`Montserrat`/`Inter`, Photography, Graphics, Credibility, Ecosystem clarity) + WAAW Design (Layout asymmetry, Framed contrast panels, Motion, Signature animation, Navigation, Portfolio, Real Estate, Blog) strictly in **Orange (`#FF5722` baseline), Black, and White**. *Risk*: Canonical Orange `#FF5722` vs `#FF5500` & Hero Black vs White polarity still open. *Mitigation*: Flagged as Phase 08 Day-1 lock items. |
| **3. SEO Requirements** | **Pass (with Data Access Dependency)** | 100% SSR crawlable links/pagination/headings, unique search intent per URL (zero cannibalisation between `/real-estate-marketing`, `/services/*`, `/smb|/startups|/enterprise`, `/blog/*`), `/blog` URL retention, `< 3`-post category `noindex` gate, `robots.ts`, `sitemap.ts`, structured data matching visible text. *Risk*: Unavailable GSC, GA4, Keyword Planner/Ahrefs, and full Sanity post list could hide older posts or backlinked legacy `404`s. *Mitigation*: All migration redirects remain flagged `Pending approval` until Sanity & GSC exports arrive. |
| **4. Technical Requirements** | **Pass** | Root `app/` preserved, verified Next.js `16.5.3` `cacheComponents` + `"use cache"` + `<Activity>` route-reset discipline, narrow Client leaves, CMS-agnostic `lib/content/` boundary, clean reusable component boundaries without premature abstraction. |
| **5. Accessibility Requirements (WCAG 2.2 AA)** | **Pass** | Sequential `H1 → H4` (single visible SSR `<h1>` at `opacity: 1`), `SkipLink`, semantic landmarks, `6.64:1` Black-on-Orange primary CTAs, `5.25:1` `#C43C0E` small orange links on White, visible form `<label>`s & `aria-live`, keyboard focus trap/restoration on mobile overlay, full `prefers-reduced-motion` parity, zero content stripped on mobile. |
| **6. Performance Requirements (CWV)** | **Pass** | Eliminates 51.9 MB duplicated homepage MP4 videos, 6–11 MB uncompressed PNGs, misplaced footer preloads, 12 font preloads across 5 families, and uncached `no-cache` blog SSR; targets `LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`, Lighthouse Performance `≥ 90`, SEO `≥ 95`. |

---

## 4. Resolved Phase 08 Locks & Remaining Production-Launch Decisions (`docs/project-decisions.md`)

### Resolved & Approved (`2026-12-30` — Unblocks Phase 08 Completely)
1. **Approved Phase 07 Architecture (`DEC-001`, `DEC-002`)**: Sitemap, 8-section homepage sequence, WAAW navigation hierarchy, `/blog` URL retention (`Insights` label), `/ecosystem` + rewritten `/ai`, Services × Stage × Real Estate separation, `/real-estate-marketing` pillar, internal linking, Next.js App Router, and root `app/` preservation.
2. **Approved Foundational Colour Palette (`DEC-003`)**: Primary Brand Orange **`#FF5722`**, Pure Black **`#000000`**, Deep Black **`#0A0A0A`**, Pure White **`#FFFFFF`**. Retired `#FF5500`, `#C85C2A`, and uncontrolled Tailwind orange utility drift. Supporting neutrals (`#F5F5F5`, `#1A1A1A`, `#737373`) validated against WCAG 2.2 AA in Phase 08 (`DEC-004`).
3. **Approved Hero Background (`DEC-005`)**: **Deep Black (`#0A0A0A`)** (retaining `#000000` as additional brand colour) combining Bending Spoons visual/type/photo/graphic craft + WAAW motion + Belleza/Montserrat/Inter.
4. **Provisional Brand Name & Template Exclusion (`DEC-008`, `DEC-010`)**: **`Bending Waters Africa`** (`Bending Waters` short-form) approved provisionally; existing logo artwork preserved; all confirmed NP Digital third-party remnants permanently excluded.

### Remaining Operational, Content & Migration Confirmations (Non-Blocking for Phase 08 — Tracked in `docs/project-decisions.md`)
5. **Brand Assets & Naming (`DEC-008`, `DEC-009`)**: Original white/black/brand-colour SVG logos, favicons, brand guide (if available), and `BW Marketing Collective` vs. `BW Collective` confirmation.
6. **Verified Company Content (`DEC-011`–`DEC-013`)**: Founding year, headcount, geographic footprint, audited metrics, Mission/Vision/Values, leadership/author bios, authentic team photos, client logos/testimonials/KPIs, `"Scott Digital"` fix, and 3 replacement portfolio mockups (`NIDC`, `Exepath`, `OaksPlace`).
7. **SEO Data & Migration (`DEC-015`–`DEC-019`)**: GSC (16m), GA4 (12m), Keyword Planner/Ahrefs, complete Sanity CMS export, `/blog/undefined` investigation, canonical host confirmation, and final high-risk redirect approval.
8. **Real Estate & Operational Confirmations (`DEC-014`, `DEC-020`–`DEC-022`)**: Real estate client proof/scope (Lagos/Abuja/Pan-Africa) & architectural imagery, official WhatsApp Business link, unified response SLA, LinkedIn/X URLs, `AudienceGPT`/`FinAd Studio`/`SME Registration`/`Careers` HR status, and approved Privacy, Terms, and Cookie policies.

---

## 5. Recommendations for Phase 08 — Global Design System and Typography Implementation
Once Phase 07 architecture and Group A confirmations are explicitly approved:
1. Configure `next/font/google` in `app/layout.tsx` loading **Belleza (`400` only, `font-synthesis-weight: none`)**, **Montserrat (`500`, `600`, `700`)**, and **Inter (`400`, `500`, `600`)** bound to `--font-display`, `--font-heading`, and `--font-body`.
2. Define exact Tailwind CSS v4 `@theme` design tokens in `app/globals.css` (confirmed Orange/Black/White + WCAG AA subordinate neutrals, fluid `rem`-inclusive typography ramp, container widths, spacing scale, crisp radii, and `:focus-visible` tokens).
3. Implement foundational core UI & layout primitives (`BrandWordmark`, `PageContainer`, `SectionHeader`, `ButtonLink`, `SiteHeader`, `MobileNavSheet`, `SiteFooter`, `Breadcrumbs`) and verify across `360px`, `390px`, `768px`, `1280×720`, and `1440px+` viewports via lint, typecheck, build, and browser inspection before entering Phase 09 (GSAP Motion System).
