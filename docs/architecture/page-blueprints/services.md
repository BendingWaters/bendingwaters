# Page Blueprint — Services & Capabilities Hub (`/services`)

- **Page ID**: `PG-05` | **Proposed URL**: `/services` | **Legacy Broken URL**: `/solutions` (`404` → permanent `301`/`308` redirect candidate to `/services`)
- **Priority**: **Priority 1 — Launch-Critical** | **Indexing**: `index, follow` | **Status**: Proposed — Awaiting Approval
- **Structural Decision (Section 15)**: Unifies Bending Waters Africa's fragmented service listings (previously scattered inconsistently across `/`, `/smb`, `/startups`, `/enterprise`, `/ai`, and `/contact`) into one authoritative **discipline-led hub**, clearly separated from **stage-led pages** (`/smb`, `/startups`, `/enterprise`) and the **Real Estate vertical** (`/real-estate-marketing`) to prevent keyword cannibalisation.

---

## 1. Purpose, Audience & SEO Profile
- **Primary Purpose**: Allow prospective B2B buyers and marketing managers to browse Bending Waters Africa's verified service disciplines, understand methodology and deliverables, view matched proof, and route cleanly into specialist service detail pages, stage pages, or consultations.
- **Target Audience**: Marketing managers, founders, SMB owners, corporate buyers comparing full-service vs. specialist agency capabilities.
- **Primary Keyword**: `digital marketing and branding services in Nigeria`
- **Secondary Keywords**: `web development agency Lagos`, `performance marketing Nigeria`, `SEO services Nigeria`
- **Search Intent**: Commercial investigation.
- **Proposed SEO Title**: `Digital Marketing, Brand & Web Services | Bending Waters Africa` *(63 chars — or `Brand, Web & Digital Marketing Services | Bending Waters` 56 chars)*
- **Proposed Meta Description**: `Explore Bending Waters Africa's verified growth services: brand strategy, Next.js web development, SEO & AI search, performance marketing, and BW Labs.` *(151 chars)*
- **Structured Data**: `BreadcrumbList` (`Home / Services`) + `Service` catalog reference linked to `Organization`.

---

## 2. Service Grouping & Standalone Justification Matrix (Section 15)

| Service Discipline | Standalone Detail Page? | Proposed Route | Priority | Rationale & Proof Basis |
| --- | :---: | --- | :---: | --- |
| **Brand Strategy & Identity Design** | **Yes** | `/services/brand-strategy` | **P2** | 5 verified branding case studies (`Ama-Zuma`, `WaterHouse`, `TrendsWatch`, `OaksPlace`, `NIDC`) + clear commercial search intent. |
| **Websites, Landing Pages & Digital Platforms** | **Yes** | `/services/web-development` | **P2** | Strongest verified proof on site (**9 of 10** case studies!) + high commercial demand across Nigeria/Africa. |
| **SEO & AI Search Optimization (AEO/GEO)** | **Yes** | `/services/seo-ai-search` | **P2** | Verified `Scott's Legal` SEO case study + flagship `what-is-ai-search-optimization` post + distinct AEO/GEO differentiator. |
| **Performance Marketing & Growth Funnels** | **Yes** | `/services/performance-marketing` | **P2** | Core acquisition offering across 4 existing pages + strong CRO/Funnel/Performance blog support *(transparent proof handling until paid KPIs clear)*. |
| **Data, AI & Audience Intelligence** | **Owned by `/ai` (BW Labs)** | `/ai` | **P1** | Prevents duplicating `/ai` and `/services/ai`; keeps `BW Labs` authoritative. |
| **Real Estate Marketing (Industry Vertical)** | **Owned by Pillar Page** | `/real-estate-marketing` | **P1** | Dedicated commercial vertical pillar; spotlighted prominently on `/services`. |
| **Content Strategy, Photo/Video & Social** | **Grouped on `/services` at launch** | `/services/content-and-media` *(P3)* | **P3** | Promoted to standalone page once dedicated showreels/content case studies are supplied. |
| **Consulting, GTM & Strategy** | **Grouped across `/services`, `/startups`, `/enterprise`** | N/A (avoid overlap) | — | Prevents intent overlap with Brand Strategy & stage pages. |
| **SME Business Registration** | **Housed inside `/smb` only** | `/smb` | **P1** | Pending confirmation whether CAC registration remains active; avoids thin standalone page. |
| **Unconfirmed Homepage Chips** *(App Store Opt., Influencer Marketing, Digital PR)* | **Excluded until confirmed** | None | — | Zero supporting copy or proof on existing site. |

---

## 3. Section Architecture & Heading Hierarchy

| # | Section | Surface | Proposed Heading | Content, Proof & Conversion Mapping |
| :---: | --- | --- | --- | --- |
| **01** | **Services Hero** | Black (`#000000`) | `<h1>` *Integrated marketing, brand, and digital services built for measurable growth.* *[Draft Copy]* | Clear positioning as the execution capabilities of `BW Marketing Collective` + `BW Labs`; Primary CTA `Book a Consultation` (`/contact`) + Secondary `Explore Real Estate Marketing` (`/real-estate-marketing`). |
| **02** | **Core Service Disciplines Ledger (`01`–`05`)** | White (`#FFFFFF`) | `<h2>` *Core capabilities across the growth lifecycle.* + `<h3>` `01`–`05` | WAAW numbered hairline rows (zero boxed card walls!) detailing scope, ideal buyer problem, verified example project, and direct link to `/services/[slug]` (or `/ai` for #05; anchored on `/services` if P2 detail pages ship in Wave 2). Includes grouped note for Content & Production (`BW Media` synergy). |
| **03** | **Priority Vertical Spotlight — Real Estate Marketing** | Black (`#000000`) Inset | `<h2>` *Specialist growth infrastructure for real estate developers and agencies.* | Dedicated high-contrast commercial callout routing real estate buyers directly to **`/real-estate-marketing`** (`Explore Real Estate Marketing →`). |
| **04** | **Solutions by Business Stage** | Soft Neutral (`#F5F5F5`) Inset | `<h2>` *Structured around your stage of business.* + `<h3>` `For SMBs` · `For Startups` · `For Enterprises` | Clean 3-column hairline grid explaining *how* capabilities combine differently by company size, linking cleanly to retained live routes **`/smb`**, **`/startups`**, and **`/enterprise`**. |
| **05** | **How We Work (3-Stage Delivery Model)** | White (`#FFFFFF`) | `<h2>` *A disciplined process built for accountability.* | Adapts Bending Waters' verified `01 The Foundation → 02 The Process → 03 The Flight` model into clear client onboarding, execution, and optimisation milestones. |
| **06** | **Selected Proof Across Disciplines** | Soft Neutral (`#F5F5F5`) | `<h2>` *Verified client work across strategy, brand, web, and search.* | 3-up WAAW preview pairing `Ama-Zuma Group` (Brand + Web), `Okpako & Company` (Conversion Web), and `Scott's Legal` (SEO) → links to `/work/[slug]` & `/work`. |
| **07** | **Custom Brief & Consultation CTA** | Black (`#000000`) | `<h2>` *Not sure which combination fits your business?* | Primary CTA: `Book a Growth Consultation` (`/contact`) · Secondary: `Chat on WhatsApp` · `outreach@bendingwaters.africa`. |
