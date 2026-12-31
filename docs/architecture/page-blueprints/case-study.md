# Page Blueprint — Individual Case Study Monograph (`/work/[slug]`)

- **Page IDs**: `PG-15` through `PG-24` (10 Verified Launch-Critical Projects) + `PG-43` (Future Verified Real Estate Case Studies — P3)
- **Existing URLs**: All 10 existing `/work/[slug]` URLs retained verbatim (`200 OK`) to preserve URL equity.
- **Priority**: **Priority 1 — Launch-Critical** | **Indexing**: `index, follow` | **Status**: Proposed — Awaiting Approval
- **Approved Creative Reference**: **WAAW Design** (8-chapter editorial monograph, tight `6px–8px` visual campaign galleries inside generous whitespace, neutral `#F5F5F5`/`#141414` mats) + **Bending Spoons** (typography & clean graphic rules).

---

## 1. Launch Readiness Audit of All 10 Verified Case Studies

| Page ID | Client | Preserved Slug (`/work/[slug]`) | Content Ready for Launch? | Mandatory Remediation Before Launch |
| :---: | --- | --- | :---: | --- |
| `PG-15` | **Ama-Zuma Group** | `ama-zuma-oil-and-gas-brand-refresh-and-website-development` | **Yes** | Unique metadata/canonical; optimise `5026×3565` source PNG; remove duplicate hero image; fix `H1 → H4` heading skip. |
| `PG-16` | **Okpako & Company** | `forensic-accounting-website-development` | **Yes** | Unique metadata/canonical; deduplicate hero image; fix `H1 → H4` skip; add service links. |
| `PG-17` | **WaterHouse Analytics** | `waterhouse-analytics-brand-development-and-website-design` | **Yes** | Unique metadata/canonical; deduplicate hero image; fix heading hierarchy; add service links. |
| `PG-18` | **StudyBridge Advisory** | `studybridge-advisory-study-abroad-website-development` | **Yes** | Unique metadata/canonical; deduplicate hero image; fix heading hierarchy; add service links. |
| `PG-19` | **Scott's Legal** | `scotts-legal` | **Yes (after copy fix)** | **MANDATORY COPY FIX**: Replace all 3 erroneous occurrences of `"Scott Digital"` with `"Scott's Legal"`; add SEO metadata & link to `/services/seo-ai-search`. |
| `PG-20` | **NIDC Foundation** | `nidc-foundation-digital-platform` | **Asset Blocked** | **MANDATORY ASSET REPLACEMENT**: Replace extreme `2880×20178` vertical PNG with curated 16:9/4:3 studio frames; add metadata & headings. |
| `PG-21` | **OaksPlace Montessori** | `oaksplace-montessori-brand-digital-experience` | **Asset Blocked** | **MANDATORY ASSET REPLACEMENT**: Replace `2880×11268` vertical PNG with curated studio frames; add metadata & headings. |
| `PG-22` | **Exepath** | `exepath-strategic-landing-page` | **Asset Blocked** | **MANDATORY ASSET REPLACEMENT**: Replace `2880×24682` vertical PNG with curated studio frames; add metadata & headings. |
| `PG-23` | **TrendsWatch** | `trendswatch-brand-development-and-website-design` | **Yes** | Unique metadata/canonical; deduplicate hero image; fix heading hierarchy. |
| `PG-24` | **Ardwatter** | `ardwatter` | **Yes** | Fix trailing space in `alt="Ardwatter "`; deduplicate hero image; add unique metadata & headings. |

*(Strict Zero-Fabrication Rule: None of the 10 case studies currently contains verified before/after quantitative KPIs or client testimonials. Do **NOT** invent metrics, percentages, or quotes!)*

---

## 2. Reusable 8-Chapter Editorial Monograph Structure (Prompt Section 18)

| # | Monograph Chapter | Surface | Semantic Headings & Content Specification |
| :---: | --- | --- | --- |
| **01** | **Project Hero & Client Metadata Ledger** | Pure White (`#FFFFFF`) | Breadcrumb `Home / Work / [Client Name]` · `Montserrat 600` sector & discipline kicker (`#C43C0E`) · Visible SSR `Belleza` `<h1>` (*[Client Name]: [Outcome-Oriented Project Title]*) · `1px` `#E5E5E5` metadata bar (`Client`, `Industry`, `Services Delivered`, `Market`, optional `Live Site ↗` if active) · Single crisp `16:9` `priority` hero showcase plate (fixes live duplicate hero image!). |
| **02** | **Client Introduction, Business Challenge & Objectives *(The Brief & The Pain)*** | White (`#FFFFFF`) | `<h2>` *The Challenge & Objectives* · Asymmetric `4:8` editorial spread (`60ch` `Inter` prose) detailing the client's market context, commercial bottleneck, and project goals (preserving authentic verified copy from Phase 03). |
| **03** | **Strategic Approach *(The Solution)*** | Soft Neutral (`#F5F5F5`) Inset | `<h2>` *Strategic Approach* · Structured numbered turning points (`01`–`03`) explaining why specific brand, UX, technical, or SEO decisions were made. |
| **04** | **Creative Execution & Visual Gallery** | White (`#FFFFFF`) with `#F5F5F5` / `#141414` mats | `<h2>` *Creative & Digital Execution* · WAAW museum-catalogue visual sequences with tight `6px–8px` gutters inside wide outer margins (`16:9` flagship frames, `2-up` `4:3` desktop/mobile interface crops, brand typography/identity details, optional `< 2 MB` lazy-loaded UI clip when available) + concise `Inter` design captions explaining *why* each decision works. |
| **05** | **Deliverables Ledger** | White (`#FFFFFF`) | `<h2>` *What [Client] Launched With* · Clean 2-column hairline checklist enumerating verified tangible deliverables. |
| **06** | **Verified Outcomes & Client Voice *(Zero-Fabrication Gate)*** | Dark Charcoal (`#141414`) Inset | `<h2>` *Commercial Impact & Delivered Infrastructure* · **Conditional rendering**: Displays verified numerical KPIs and named client testimonial **ONLY** when approved by Bending Waters Africa. Until cleared, renders an honest qualitative summary of the launched commercial infrastructure (zero fake numbers!). |
| **07** | **Related Services & Next Selected Work** | White (`#FFFFFF`) | `<h2>` *Services Behind This Project* — clickable descriptive links to matched `/services/[slug]` (and `/smb`/`/startups`/`/enterprise` or `/real-estate-marketing`) · `<h2>` *More Selected Work* — 2-up alternating WAAW cards dynamically excluding the current slug. |
| **08** | **Contextual Project Enquiry CTA** | Stark Black (`#000000`) | `<h2>` *Building something ambitious in [Sector/Discipline]?* · Primary Orange CTA (`Discuss a Similar Project` → `/contact?service=[primary-discipline]`) · Secondary `Chat on WhatsApp`. |

---

## 3. SEO Metadata, Internal Linking & Analytics
- **Dynamic Metadata (`generateMetadata`)**: Unique `title` (`[Client Name] — [Discipline] Case Study | Bending Waters Africa`), unique 140–155 char `description`, self-referencing canonical `/work/[slug]`, bespoke `1200×630` OG image using the project's primary visual.
- **Structured Data**: `BreadcrumbList` (`Home / Work / [Client]`) + `CreativeWork` (referencing `Organization` creator — zero fabricated `Review` or `AggregateRating` schema!).
- **Analytics**: `case_study_view` (`project_slug`, `project_discipline`, `industry_vertical`), `cta_click`, downstream `generate_lead`.
