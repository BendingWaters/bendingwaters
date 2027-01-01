# Homepage Hero Content, Portfolio & SEO Architecture — Phase 11

- **Route**: `/` (`app/page.tsx` → `components/sections/home-hero.tsx`)
- **Content Source**: `data/home-hero.ts` & `types/home.ts`
- **Governing SEO Specs**: [page-seo-mapping.csv](../architecture/page-seo-mapping.csv), [nextjs-seo-architecture.md](../seo/nextjs-seo-architecture.md), [business-discovery.md](../audit/business-discovery.md)

---

## 1. Final Proposed Hero Copy *(Grounded in Verified Positioning — Pending Sign-Off)*

| Slot | Previous Copy (v1 — Superseded) | Revised WAAW-Led Copy (v2) | Rationale |
| --- | --- | --- | --- |
| **Primary `<h1>`** | *"We build strategic growth infrastructure for real business outcomes."* (9 words, 68 chars) | **`We build brands and grow businesses.`** *(6 words, 36 chars)* | Natural, high-clarity B2B positioning wrapping into **2 balanced lines** across every breakpoint (`360px–1920px`), avoiding dense corporate jargon while remaining a meaningful semantic `<h1>`. |
| **Supporting Copy** | 30-word list spanning founders, corporates, property developers, brand, web, paid media, SEO, and data intelligence. | **`Bending Waters Africa unites strategy, brand identity, digital platforms, marketing, and technology to turn attention into lasting commercial growth across Africa.`** *(22 words)* | Establishes entity name (`Bending Waters Africa`), verified core disciplines, commercial outcome (*"turn attention into lasting commercial growth"*, adapted from verified `/about` copy), and African geographic focus in one calm sentence. |
| **Primary CTA** | `Book a Growth Consultation` → `/contact` | **`Book a consultation`** → `/contact` | Concise natural sentence-case pill aligned with global header & `conversion-architecture.md`. |
| **Secondary CTA** | `Explore Selected Work` → `/work` | **`Explore our work`** → `/work` | Inviting, human studio phrasing matching WAAW editorial poise. |

---

## 2. Verified Client Portfolio Showcase (Authentic Full Colour)

All 4 showcase items are **100% authentic, verified Bending Waters Africa client deliverables** sourced directly from Bending Waters Africa's live `/work` portfolio (`docs/audit/url-inventory.csv`), retaining their **genuine original colours** (zero forced grayscale, zero fabricated projects, zero NP Digital remnants under `DEC-010`):

| Order | Client | Discipline | Crawlable Route | Local Optimized Asset (`1500×1000`, `3:2`) |
| :---: | --- | --- | --- | --- |
| **01** *(LCP Preload)* | **Ama-Zuma Group** | Brand Refresh & Web | `/work/ama-zuma-oil-and-gas-brand-refresh-and-website-development` | `public/images/work/ama-zuma-hero.webp` (`142.6 KB`) |
| **02** | **NIDC Foundation** | Digital Platform | `/work/nidc-foundation-digital-platform` | `public/images/work/nidc-foundation-hero.webp` (`90.5 KB`) |
| **03** | **OaksPlace Montessori** | Brand & Digital | `/work/oaksplace-montessori-brand-digital-experience` | `public/images/work/oaksplace-montessori-hero.webp` (`82.6 KB`) |
| **04** | **Exepath** | Strategic Web | `/work/exepath-strategic-landing-page` | `public/images/work/exepath-hero.webp` (`69.1 KB`) |

*Asset note*: Each WebP was visually inspected after cropping (`1500×1000`, `3:2`) to remove full-page vertical scroll dump bloat (`2880×11k–24k px`) and browser extension edge artifacts on `NIDC`, `OaksPlace`, and `Exepath`. Full multi-frame studio mockups for case study detail pages remain tracked under `DEC-013`.

---

## 3. Relocation of Removed Hero Elements & Real Estate Marketing Continuity

Relocating competing elements out of `HP-01` **does not** remove them from the website or weaken SEO:
- **Real Estate Marketing (`/real-estate-marketing`)**: Preserved unchanged in top-level desktop navigation (`Real Estate`, 1-click), desktop `Services` dropdown Priority Vertical spotlight card, mobile sheet (`02 Real Estate Marketing` + `Real Estate Marketing Guides` under `Insights`), dedicated SEO pillar/cluster strategy, and its approved dedicated homepage chapter **`HP-06` (Strategic Priority Spotlight: Real Estate Marketing)** in [homepage-blueprint.md](../architecture/homepage-blueprint.md). *(Recorded for project owner confirmation in final report.)*
- **Ikeja Lagos HQ, Five-Unit Operating Model & Verified Delivery Proof**: Preserved in their designated approved sections (`HP-02`, `HP-03`, `HP-05`, and `GL-FOOTER`).

---

## 4. Technical SEO & Metadata Integrity

- **Metadata API (`app/page.tsx`)**: Exports unique `title.absolute` (`"Bending Waters Africa | Strategic Growth & Marketing Agency"`, 59 chars), unique commercial `description` (151 chars covering brand strategy, conversion websites, real estate marketing, SEO, and BW Labs across Africa), `openGraph`, and `twitter` metadata.
- **Deferred Pre-Launch SEO Locks**: `metadataBase`, `alternates.canonical`, `Organization`/`WebSite` JSON-LD, and bespoke `1200×630` OG card remain intentionally deferred pending canonical host confirmation (`DEC-018`) and OG asset delivery.
- **SSR Crawlability**: 100% of hero copy, single `<h1>`, and all 7 `<main>` internal `<Link>` anchors (`/contact`, `/work`, 4 `/work/[slug]` projects, and footer `/work`) render in initial server HTML with zero JS gating.
