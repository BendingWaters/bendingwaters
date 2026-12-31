# Launch Scope, Implementation Priorities & Dependency Plan — Bending Waters Africa

- **Phase**: Phase 07 — SEO-Driven Information Architecture and Website Structure
- **Date**: `2026-12-30`
- **Status**: **APPROVED ROLLOUT PLAN (`DEC-001`, `2026-12-30`) — READY FOR PHASE 08** (Master blocker & confirmation register maintained in [docs/project-decisions.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/project-decisions.md)).
- **Strategic Mandate**: Do **not** postpone `/real-estate-marketing` without explicit approval; preserve 100% of verified existing `/work/*` and `/blog/*` URL equity; eliminate all 22 `404` URLs and NP Digital template contamination before production cutover.

---

## 1. Four-Tier Priority Classification (Prompt Section 33)

### Priority 1 — Launch-Critical (Initial Production Release — MVP Launch)
Essential pages, crawl infrastructure, and remediations required for a credible, SEO-sound, conversion-ready launch:
1. **Core Brand, Ecosystem & Conversion Pages (10 routes)**:
   - `/` (`PG-01` Homepage — 8 sections)
   - `/about` (`PG-02` Rewritten — zero NP Digital copy)
   - `/ecosystem` (`PG-03` 5-Unit Flywheel Hub)
   - `/ai` (`PG-04` BW Labs — rewritten retained URL)
   - `/services` (`PG-05` Unified Services Hub — replaces `404` `/solutions`)
   - **`/real-estate-marketing`** (`PG-06` Flagship Commercial Priority Pillar — embedded consultation + WhatsApp + 5 FAQs)
   - `/smb`, `/startups`, `/enterprise` (`PG-07`–`PG-09` Retained Audience Pages — cleaned & linked to proof)
   - `/contact` (`PG-34` Unified Contextual Enquiry Form + Lagos HQ + WhatsApp/Email)
2. **Portfolio & Verified Case Studies (11 routes)**:
   - `/work` (`PG-14` WAAW alternating editorial showcase with non-indexed discipline filters)
   - All **10 verified `/work/[slug]` monographs** (`PG-15`–`PG-24`, retaining exact URLs, fixing `"Scott Digital"` typo & replacing `NIDC`/`Exepath`/`OaksPlace` vertical PNG dumps)
3. **Insights, Blog Migration & Launch Wave Cluster (19–24 routes)**:
   - `/blog` (`PG-25`), `/blog/page/[page]` (`PG-26` crawlable pagination replacing `opacity-0` `Load More`)
   - 3 Day-1 Indexable Categories (`/blog/category/real-estate-marketing` once ≥ 3 launch wave posts ready, `/blog/category/digital-marketing`, `/blog/category/branding`)
   - All **12 live migrated `/blog/[slug]` articles** + **1 recovered `/blog/what-is-organic-social-media-vs-paid-social-media`** (from `/blog/undefined`) + any hidden Sanity posts verified via export
   - **5 Launch Wave Real Estate Cluster Articles** (`PG-32A`–`PG-32E`: *How to Market Real Estate Properties in Nigeria*, *Real Estate Lead Generation in Nigeria*, *Real Estate Sales Funnel*, *SEO & AI Search for Real Estate*, *Marketing to Diaspora Buyers* — target Day 1 to Day 60–90)
4. **Compliance, Crawl Infrastructure & Redirects**:
   - `/privacy-policy` (`PG-36`), `/terms-of-use` (`PG-37`), `/cookie-policy` (`PG-38`) — mandatory before GA4/consent activation and replacing `404` `/legal`
   - Custom `app/not-found.tsx` (`PG-39`), `app/error.tsx`, `app/robots.ts`, `app/sitemap.ts`
   - Approved permanent `301`/`308` redirects (single-hop apex ↔ `www`, `/news → /blog`, `/blog/what-is-digital-PR → lowercase`, `/solutions → /services`, `/legal → /privacy-policy`, etc.)

### Priority 2 — Important Supporting Pages (Fast-Follow Wave — Launch or Days 15–45)
Strengthens commercial discipline SEO, talent credibility, and topical hub coverage:
- **4 Dedicated Service Detail Pages**:
  - `/services/brand-strategy` (`PG-10`)
  - `/services/web-development` (`PG-11`)
  - `/services/seo-ai-search` (`PG-12`)
  - `/services/performance-marketing` (`PG-13`)
- **`/careers`** (`PG-35` — Retained existing route once HR confirms active openings, authentic Nigerian/remote benefits, and Cape Town status; otherwise consolidate culture into `/about` and defer open-roles board)
- **`/blog/category/seo-and-ai-search`** (`PG-30` — Ships with `noindex, follow` at Day 1 [2 posts] and auto-promotes to `index, follow` + `sitemap.xml` once a 3rd SEO/AEO post publishes)

### Priority 3 — Post-Launch Growth Opportunities (Months 3–6)
Compounds topical authority, E-E-A-T, and conversion proof once core platform & analytics baselines are live:
- **6 Expansion Wave Real Estate Cluster Articles** (`PG-33A`–`PG-33F`: Luxury Lagos Branding, Off-Plan Playbook, Google vs. Meta Ads, Social & Video, CRM/WhatsApp Automation, AI in African Real Estate)
- **Verified Real Estate Case Studies (`PG-43`, Cluster F)** at `/work/[real-estate-slug]` immediately upon client clearance
- **`/services/content-and-media`** (`PG-40`) once dedicated video/content showreels & SaaS content-led proof are supplied
- **`/authors/[slug]`** (`PG-42`) once ≥ 2 named Bending Waters contributors each have ≥ 3 published articles + portraits/bios
- **Optional `BW Media` Newsletter Opt-In** once email marketing automation is provisioned

### Priority 4 — Future Expansion (Months 6–12+ — Conditional on Business Proof & Approval)
- **Standalone Business Unit Pages (`/ecosystem/[slug]`, `PG-41`)** for `BW Media`, `BW Academy`, `BW Ventures`, and `BW Marketing Collective` — unlocked strictly when active podcasts/newsletters, live Academy courses/webinars, or Ventures criteria/portfolios exist.
- **Additional Industry Vertical Pages (`/industries/[slug]`, `PG-44`)** (e.g., Energy/Infrastructure, Professional Services, Education, SaaS) — unlocked strictly after formal keyword validation and ≥ 2 verified sector case studies.
- **Verified Interactive Tools** (only if company actually invests in building tools replacing retired `404` calculators).

---

## 2. Critical Blockers & Dependencies Matrix

### A. Phase 08 Implementation Blockers — **NONE (All Resolved `2026-12-30`)**
1. **Canonical Brand Colours — RESOLVED (`DEC-003`)**: Locked at **`#FF5722`** (Primary Orange), **`#000000`** (Pure Black), **`#0A0A0A`** (Deep Black), **`#FFFFFF`** (Pure White); retired `#FF5500`, `#C85C2A`, and uncontrolled Tailwind orange drift.
2. **Hero Background Polarity — RESOLVED (`DEC-005`)**: Locked at **Deep Black (`#0A0A0A`)** (retaining `#000000`).
3. **Provisional Brand Name — RESOLVED (`DEC-008`)**: **`Bending Waters Africa`** (`Bending Waters` short-form) approved provisionally; preserve existing logo artwork.
4. **Vector SVG Logos (`DEC-009`)**: Explicitly confirmed **non-blocking** for Phase 08 foundational design system implementation (remains a **Production Launch Blocker**).

### B. Production Launch Blockers (Non-Blocking for Phase 08–09 Engineering — Tracked in `docs/project-decisions.md`)
1. **Vector Logo Pack & Brand Guide (`DEC-009`)**: Original white, black, and brand-colour SVG logos + favicons + brand guide (if available).
2. **NP Digital Exclusion Verification (`DEC-010`)**: Approved permanently — verify zero remnants (`Ubersuggest`, `AnswerThePublic`, `+1,000 Employees`, `28 Countries`, `RefiJet`–`CNN`, `videeo.mp4`) enter replacement code; audit `career-1..8.png` and `helping-builders*.mp4`.
3. **Verified Company Facts (`DEC-011`, `DEC-012`)**: Official founding year, employee count, geographic presence, verified metrics, Mission/Vision/Values, leadership bios, and author bios (never ship dev placeholders as production facts).
4. **Approved Legal Policy Copy (`DEC-021`)**: NDPA/GDPR-compliant **Privacy Policy**, **Terms of Use / Terms and Conditions**, and **Cookie Policy** (mandatory before live launch and GA4/consent activation).
5. **Sanity CMS Full Export & `/blog/undefined` Investigation (`DEC-017`)**: Verify complete article count beyond confirmed inventory and investigate root cause/destination of `/blog/undefined` before creating any redirect.
6. **GSC (16m) & GA4 (12m) Exports, Canonical Host & Final Redirects (`DEC-015`, `DEC-018`, `DEC-019`)**: Determine canonical host from verified SEO equity and approve final permanent redirects prior to cutover.
7. **3 Broken Portfolio Mockups & Scott's Legal Copy Fix (`DEC-013`)**: Replace vertical PNG scroll dumps (`NIDC`, `Exepath`, `OaksPlace`) and remove `3×` `"Scott Digital"` typos.
8. **Real Estate Proof, Scope & Architectural Visuals (`DEC-014`)**: Confirm verified RE clients/cases (or approve labelled cross-sector proof fallback), Lagos/Abuja/Pan-Africa coverage, industry conversion needs, and `6–8` approved architectural visuals.
9. **Operational Channels & Scope Confirmations (`DEC-020`, `DEC-022`)**: Official **WhatsApp Business link**, unified response SLA, official contact info, active LinkedIn & X URLs, `AudienceGPT`/`FinAd Studio` status, `SME Business Registration` status, and `/careers` HR confirmation.

---

## 3. Recommended Phase Execution Sequence (Post-Phase 07 Approval)
- **Phase 08 — Global Design System & Typography Implementation**: Implement `next/font/google` (`Belleza 400`, `Montserrat`, `Inter`), Tailwind v4 `@theme` tokens (Orange/Black/White + AA functional neutrals), `PageContainer`, `SectionHeader`, `ButtonLink`, and core layout primitives (`SiteHeader`, `MobileNavSheet`, `SiteFooter`, `Breadcrumbs`).
- **Phase 09 — Reusable GSAP Motion System**: Implement `RevealBlock`, `CurtainMedia`, `HairlineDraw`, `EcosystemFlywheelShowcase`, and `IconHoverChoreography` with strict `useGSAP({ scope })`, `gsap.matchMedia()`, reduced-motion parity, and CWV verification.
- **Phase 10+ — Core Pages, `/real-estate-marketing`, Portfolio, Blog/CMS Integration, SEO Metadata/Sitemap/Redirects, Conversion Forms, Analytics & Pre-Launch QA**.
