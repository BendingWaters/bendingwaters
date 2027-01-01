# Homepage Content & Asset Verification — Phase 13

- **Authoritative Data Sources**: `data/home-hero.ts` (`HP-01`, preserved intact) · `data/home-sections.ts` (`HP-02`–`HP-08`) · `types/home.ts`
- **Audit Baseline**: [business-discovery.md](../../audit/business-discovery.md) · [content-audit.md](../../audit/content-audit.md) · [blog-inventory.csv](../../audit/blog-inventory.csv) · [brand-asset-inventory.md](../../audit/brand-asset-inventory.md) · [project-decisions.md](../../project-decisions.md)

---

## 1. Verified Company Content Used Across `HP-02`–`HP-08`

| Section | Content Verified From Live Site / Audit Docs | Zero-Fabrication Safeguards Enforced |
| --- | --- | --- |
| **`HP-02` Brand Thesis** | Verified *"Raising zebras, not unicorns."* & *"Bending what's possible, without breaking what matters."* ethos; `/about` core positioning; verified Three-Stage Evolution Model (`01 The Foundation`, `02 The Process`, `03 The Flight`); verified `Ikeja, Lagos` HQ & `Africa & EMEA` market reference. | Omitted all conflicting stats (`6+ Years` vs `EST. 2026`, `5` vs `28` countries, `50+` vs `+1,000` staff) and permanently excluded NP Digital logos (`RefiJet`–`CNN`, `DEC-010`). Partner logo bar omitted cleanly until verified client logos clear (`DEC-013`). |
| **`HP-03` Ecosystem** | All 5 verified business units (`BW Marketing Collective`, `BW Media`, `BW Labs`, `BW Academy`, `BW Ventures`), active YouTube (`@bendingwaters`), and flywheel model. | Explicitly distinguished active execution/practice units from ecosystem units (`BW Academy`, `BW Ventures`); avoided claiming `AudienceGPT` or `FinAd Studio` as live commercial SaaS products (`DEC-022`); avoided claiming unverified active real estate client delivery (`DEC-014`). |
| **`HP-04` Capabilities & Stages** | Consolidated 5 core disciplines (Brand Strategy, Websites & Digital Platforms, SEO & AI Search, Performance Marketing & Funnels, Data/AI Intelligence via `BW Labs`) separated cleanly from verified audience pages (`/smb`, `/startups`, `/enterprise`). | Excluded unconfirmed homepage selector chips (`App Store Optimisation`, `Influencer Marketing`) and unconfirmed `SME Business Registration` claims (`DEC-022`). |
| **`HP-05` Selected Work** | 8 verified Nigerian/African client case studies from `/work/*`: **Ama-Zuma Group**, **OaksPlace Montessori**, **Exepath**, **NIDC Foundation** (featured visual spreads) plus **Okpako & Company** (`Est. 1992`), **WaterHouse Analytics**, **StudyBridge Advisory**, and **Scott's Legal** (hairline archive ledger, fixing legacy `"Scott Digital"` typo). | Zero fabricated campaign KPIs, zero `0` SSR counters, zero fabricated testimonials (`DEC-013`). Generic stock photos observed on live Sanity records for Okpako/WaterHouse/StudyBridge/Scott's Legal were intentionally **rejected** rather than misrepresenting stock imagery as completed project work. |
| **`HP-06` Real Estate Marketing** | Grounded strictly in verified transferable capabilities (brand positioning, conversion websites, SEO/AEO, paid acquisition, CRO, enquiry funnels) and explicit B2B disambiguation (marketing partner, not a brokerage). | Zero fabricated real estate clients, results, or testimonials (`DEC-014`). Transferable Nigerian B2B analogues (**Ama-Zuma Group** and **Okpako & Company**) are transparently labelled with their actual sectors (energy and financial advisory). |
| **`HP-07` Insights** | 4 verified live articles from `docs/audit/blog-inventory.csv` with exact verified URLs, titles, `2026-04-17` publication dates, and word-count-derived reading times (`What Is AI Search Optimization?`, `What Is Conversion Rate Optimization (CRO)?`, `What Is a Sales Funnel?`, `What Is Performance Marketing?`). | Zero invented article URLs (unpublished Launch Wave real estate post URLs are NOT fabricated; instead links cleanly to `/blog/category/real-estate-marketing`), zero fabricated individual author names (`DEC-012`), and zero broken `/blog/undefined` links (`DEC-017`). |
| **`HP-08` Closing CTA** | Verified direct email `outreach@bendingwaters.africa`, verified `Ikeja, Lagos · Nigeria` HQ, and approved `/contact` & `/real-estate-marketing` routes. | Omitted unverified WhatsApp Business link, telephone number, and conflicting response SLA (`24hrs` vs `1–2 business days`, `DEC-020`). |

---

## 2. Media Assets Inventory & Authenticity Decisions

### Active Verified Assets Rendered on `/`
| Asset Path | Usage | Authenticity & Optimization Status |
| --- | --- | --- |
| `public/logo_black.png` | `GL-HEADER` wordmark | Provisional authentic transparent raster (`1735×599`); official vector SVG tracked under `DEC-009`. |
| `public/images/work/ama-zuma-hero.webp` (`146 KB`) | `HP-01` Tile 1 (LCP preload) & `HP-05` Lead Spread (`lazy`) | Authentic verified Bending Waters Group brand refresh photography (`1500×1000`, full colour). |
| `public/images/work/nidc-foundation-hero.webp` (`91 KB`) | `HP-01` Tile 2 & `HP-05` Reversed Feature (`lazy`) | Authentic verified Bending Waters digital platform deliverable (`1500×1000`, full colour). |
| `public/images/work/oaksplace-montessori-hero.webp` (`88 KB`) | `HP-01` Tile 3 & `HP-05` Left Pair (`lazy`) | Authentic verified Bending Waters brand & landing page deliverable (`1500×1000`, full colour). |
| `public/images/work/exepath-hero.webp` (`71 KB`) | `HP-01` Tile 4 & `HP-05` Right Pair (`lazy`) | Authentic verified Bending Waters strategic landing page deliverable (`1500×1000`, full colour). |
| Inline Monochromatic SVGs (`< 3 KB` total) | `HP-03` Flywheel Conduit · `HP-04` 5 Capability Icons · `HP-06` Architectural Elevation Schematic · `HP-07` AEO/GEO Editorial Diagram | Bespoke original monochromatic vector art adhering strictly to `DEC-025` and `DEC-026`. |

### Rejected Legacy Assets (Preserving Art Direction & Factual Honesty)
- **Live Sanity Portfolio Stock Photos (`okpako.png`, `waterhouse.png`, `scotts-legal.png`, `studybridge.png`)**: Inspected visually during Phase 13 and confirmed to be generic stock photographs (pie-chart desk, whiteboard meeting, wooden `"LEGAL SERVICES"` gavel) rather than actual Bending Waters deliverables. Excluded from visual frames to obey Prompt Section 18 (*"Do not represent stock imagery as completed company work"*).
- **Live Sanity Blog Clipart Covers (`12c5eb6...png`, `66e24ff...png`, etc.)**: Inspected visually and confirmed to be bright neon-orange (`#FF5722`) 3D cartoon clipart (cartoon robot/brain lifting weights) that conflicts directly with `DEC-025` light-only monochromatic direction and editorial positioning. Replaced on `HP-07`'s featured lead with a clean monochrome architectural diagram plate pending refreshed editorial covers.

---

## 3. Outstanding Content, Asset & Route Dependencies

| Dependency | Decision ID | Affected Section(s) | Pre-Launch Action Required |
| --- | :---: | --- | --- |
| Official black vector SVG logo pack & favicons | `DEC-009` | `GL-HEADER`, future `GL-FOOTER` | Swap `NavigationBrand` source once SVGs arrive. |
| Canonical unit naming (`BW Marketing Collective` vs `BW Collective`) | `DEC-008` | `HP-03`, `HP-04` | Confirm official spelling with leadership. |
| Verified company facts, metrics & Mission/Vision/Values | `DEC-011` | `HP-02`, `/about` | Confirm verified founding year & metrics before publishing numerical claims. |
| Permission-cleared client logos, testimonials & curated mockups (`Okpako`, `WaterHouse`, `StudyBridge`, `Scott's Legal`, `NIDC`, `Exepath`, `OaksPlace`) | `DEC-013` | `HP-02`, `HP-05`, `/work` | Produce curated 16:9/4:3 studio mockups so `HP-05` can showcase distinct visual plates from `HP-01`; enable cleared logo/testimonial slots if supplied. |
| Licensed contemporary Nigerian/African architectural photography & verified real estate scope/proof | `DEC-014` | `HP-06`, `/real-estate-marketing` | Supply/license architectural imagery for `HP-06` & pillar page; confirm off-site RE clients if any. |
| Refreshed 16:9 monochromatic/editorial blog covers & Sanity CMS full article export | `DEC-017` | `HP-07`, `/blog` | Replace legacy clipart covers and connect CMS-cached data layer in blog build phase. |
| Verified WhatsApp Business link, phone number, unified response SLA & active LinkedIn/X URLs | `DEC-020` | `HP-08`, `GL-FOOTER`, `/contact` | Wire optional WhatsApp CTA slot & unified SLA text once confirmed. |
| Live `AudienceGPT` / `FinAd Studio` & `/careers` confirmation | `DEC-022` | `HP-03`, `/ai`, `GL-FOOTER` | Keep unconfirmed products unadvertised until formally cleared. |
| Pending internal P1/P2 page builds & legal policies | `DEC-021`, `DEC-024` | All homepage links & `GL-FOOTER` | Build P1 routes (`/about`, `/ecosystem`, `/ai`, `/services`, `/real-estate-marketing`, `/smb`, `/startups`, `/enterprise`, `/work`, `/work/[slug]`, `/blog`, `/blog/[slug]`, `/contact`, legal routes) and resolve P2 `/services/*` launch scope before cutover. |
