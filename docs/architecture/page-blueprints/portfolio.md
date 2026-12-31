# Page Blueprint — Portfolio / Selected Work Index (`/work`)

- **Page ID**: `PG-14` | **Proposed URL**: `/work` | **Existing URL**: `https://www.bendingwaters.africa/work` (`200 OK` — Retained & Redesigned)
- **Priority**: **Priority 1 — Launch-Critical** | **Indexing**: `index, follow` | **Status**: Proposed — Awaiting Approval
- **Approved Creative Reference**: **WAAW Design** (large-format alternating editorial monograph spreads, generous negative space, crisp neutral studio mats, velvety hover/focus zoom) rendered strictly in **Orange (`#FF5722` / `#C43C0E`), Black (`#000000`/`#141414`), and White (`#FFFFFF`/`#F5F5F5`)**.

---

## 1. Purpose, Audience & SEO Profile
- **Primary Purpose**: Present all 10 verified Nigerian and Pan-African client engagements as undeniable commercial proof—elevating Bending Waters Africa's craft perception well above local agency templates and bridging evaluators directly into `/work/[slug]` and `/contact`.
- **Target Audience**: B2B buyers, corporate executives, SMB owners, startup founders, property developers inspecting visual taste and technical calibre.
- **Primary Keyword**: `Bending Waters Africa portfolio and case studies`
- **Secondary Keywords**: `branding and web design case studies Nigeria`, `digital agency work Lagos`
- **Proposed SEO Title**: `Selected Work & Case Studies | Bending Waters Africa` *(52 chars)*
- **Proposed Meta Description**: `Explore verified brand strategy, Next.js web development, and SEO case studies built by Bending Waters Africa for leading Nigerian and African organisations.` *(157 chars)*
- **Structured Data**: `BreadcrumbList` (`Home / Work`) + `CollectionPage`.

---

## 2. Portfolio Filtering Evaluation (Prompt Section 18)
- **Question**: Is filtering justified by 10 verified projects?
- **Answer**: **Yes — lightweight, non-indexed discipline filtering is justified**, provided taxonomy is normalised cleanly (fixing the live site's inconsistent `seo`, `branding`, `Web Development & Digital Infrastructure` casing) and **zero thin filter archive URLs are indexed**:
  - **`All (10)`** — Default full SSR render (all 10 `<Link>` cards crawlable in initial HTML!).
  - **`Brand & Identity (5)`** — Ama-Zuma Group, WaterHouse Analytics, TrendsWatch, OaksPlace Montessori, NIDC Foundation.
  - **`Web & Digital Platforms (9)`** — Okpako & Company, Ama-Zuma Group, WaterHouse Analytics, StudyBridge Advisory, NIDC Foundation, OaksPlace Montessori, Exepath, TrendsWatch, Ardwatter.
  - **`SEO & Growth (1)`** — Scott's Legal *(kept clean as a concise pill tab; automatically grows as SEO/Real Estate growth cases are added)*.
  - **`Real Estate` Filter Tab**: **Strictly hidden at launch** until ≥ 1 verified real estate case study (`Cluster F`) is cleared by leadership—never ship an empty filter tab!
- **SEO Rule**: Filtering runs cleanly in client UI state (or URL query canonicalised strictly to `/work` with no indexable `/work/filter/*` thin pages).

---

## 3. Section Architecture & Verified Project Order

| # | Section | Surface | Layout & Content Specification |
| :---: | --- | --- | --- |
| **01** | **Editorial Portfolio Masthead** | Crisp White (`#FFFFFF`) | Breadcrumb `Home / Work` · `Montserrat 600` kicker (`SELECTED WORK · 10 VERIFIED PROJECTS`) · Monumental Black `Belleza` `<h1>` (*Selected work built for enduring African brands.*) · Concise `Inter` deck · Hairline-divided discipline filter bar. |
| **02** | **Alternating WAAW Editorial Showcase Grid** | White (`#FFFFFF`) with `#F5F5F5` / `#141414` studio mats | Alternates visual scale intentionally so the page never becomes a monotonous 2-column grid:<br>• **Spread 1 (Full-width `16:9` Flagship)**: `Ama-Zuma Group` (Oil & Gas · Brand Refresh & Web)<br>• **Spread 2 (Asymmetric `1.3fr : 1fr`)**: `Okpako & Company` (Forensic Accounting · Web) + `WaterHouse Analytics` (Energy Data · Brand & Web)<br>• **Spread 3 (Asymmetric `1fr : 1.3fr`)**: `Scott's Legal` (Legal · SEO) + `StudyBridge Advisory` (Education Advisory · Web)<br>• **Spread 4 (Full-width `16:9` Platform)**: `NIDC Foundation` (Nonprofit · Next.js Digital Platform)<br>• **Spread 5 (Asymmetric `1.3fr : 1fr`)**: `OaksPlace Montessori` (Education · Brand, Social & Web) + `Exepath` (Consulting · Strategic Landing Page)<br>• **Spread 6 (Balanced `1fr : 1fr`)**: `TrendsWatch` (Market Intelligence · Brand & Web) + `Ardwatter` (Creative Agency · Cross-Border Web) |
| **03** | **Real Estate Marketing Sector Bridge** | Framed Dark (`#0A0A0A`) Inset | Crisp editorial bridge: *"Building in Real Estate or Property Development?"* explaining Bending Waters' dedicated B2B vertical practice → **`/real-estate-marketing`** *(without fabricating real estate portfolio claims)*. |
| **04** | **Closing Project Enquiry Band** | Stark Black (`#000000`) | Monumental `Belleza` `<h2>` (*Have a brand, website, or growth challenge in mind?*) · Primary Orange CTA (`Start a Project` → `/contact`) · Secondary `Explore Services →` (`/services`). |

---

## 4. Launch Asset Blockers (From Phase 03/06 Audits)
- **Mandatory before launch**: Art-direct and replace the 3 broken full-page vertical PNG scroll dumps (`NIDC Foundation` `2880×20178`, `Exepath` `2880×24682`, `OaksPlace Montessori` `2880×11268`) with crisp `16:9`/`4:3` studio frames (`< 180 KB` AVIF/WebP); optimise `Ama-Zuma` (`5026×3565`); fix `Ardwatter ` trailing-space alt text; remove all suspected NP Digital partner logos.
