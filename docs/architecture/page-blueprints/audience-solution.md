# Page Blueprint — Reusable Audience Solution Template (`/smb`, `/startups`, `/enterprise`)

- **Page IDs**: `PG-07` (`/smb`), `PG-08` (`/startups`), `PG-09` (`/enterprise`)
- **Existing URLs**: All three are live `200 OK` routes on `https://www.bendingwaters.africa/` — **Retained & Redesigned** (preserving existing URL equity while fixing duplicate titles, 3× duplicated marquee `<h3>` tags, dead `#` CTA on `/smb`, and zero linked case studies).
- **Priority**: **Priority 1 — Launch-Critical** | **Indexing**: `index, follow` | **Status**: Proposed — Awaiting Approval

---

## 1. Strategic Role & Anti-Cannibalisation Separation
Unlike `/services/[slug]` (which targets buyers searching by **discipline** — branding, web, SEO, paid media) and `/real-estate-marketing` (which targets buyers searching by **industry vertical**), these three routes capture buyers identifying by **company stage**:

| Route | Primary Keyword | Core Buyer Stage & Needs | Verified Linked Case Studies *(Fixes Zero-Proof Defect)* | Special Confirmed/Pending Modules |
| --- | --- | --- | --- | --- |
| **`/smb`** (`PG-07`) | `digital marketing for small businesses in Nigeria` | African SMB owners needing practical brand identity, conversion websites/stores, social/content production, and predictable leads | OaksPlace Montessori, StudyBridge Advisory, Ardwatter | **SME Business Registration module** *(retain cleanly ONLY if leadership confirms active CAC registration service; fix live dead `#` `"Learn what is required"` link!)* |
| **`/startups`** (`PG-08`) | `startup growth marketing agency Africa` | Traction-stage founders needing GTM strategy, launch campaigns, growth funnels, founder storytelling, and AI-assisted audience insights | TrendsWatch, Exepath, Ardwatter | Direct bridge to **`/ai` (`BW Labs`)** and SaaS/founder content positioning |
| **`/enterprise`** (`PG-09`) | `enterprise marketing and data consulting Nigeria` | Larger organisations needing strategic consulting, corporate brand governance, complex web infrastructure, media operations, and data/AI systems | Ama-Zuma Group, Okpako & Company, WaterHouse Analytics, NIDC Foundation | Direct bridge to **`/ecosystem`**, **`/ai` (`BW Labs`)**, and executive RFP/strategy contact |

---

## 2. Reusable 7-Section Audience Solution Architecture

| # | Section | Surface | Semantic Structure & Defect Fixes |
| :---: | --- | --- | --- |
| **01** | **Stage-Specific Hero** | Black (`#000000`) | Breadcrumb `Home / Services / For [SMBs / Startups / Enterprises]` · Visible SSR `Belleza` `<h1>` · Concise stage-specific value proposition · Primary Orange CTA (`/contact?service=[stage]`) + verified WhatsApp CTA. |
| **02** | **Stage Realities & Growth Bottlenecks** | White (`#FFFFFF`) | `<h2>` addressing the exact inflection point of that stage (e.g., turning Instagram attention into structured revenue for SMBs; scaling early traction into GTM systems for Startups; unifying multi-subsidiary governance for Enterprises). |
| **03** | **Tailored Capability Stack (`01`–`05`)** | Soft Neutral (`#F5F5F5`) Inset | **Replaces the live site's 3× duplicated marquee (`15` `<h3>` tags for 5 services!)** with a crisp, accessible WAAW hairline numbered ledger (`01`–`05`), each linking naturally to matching `/services/[slug]` or `/ai`. |
| **04** | **Stage-Specific Specialised Module** | White (`#FFFFFF`) | `/smb`: Confirmed SME Business Registration workflow (or omitted if discontinued). `/startups`: Launch & Growth Funnel sprint structure. `/enterprise`: Governance, Security & `BW Labs` Data/Reporting architecture. |
| **05** | **Verified Stage-Matched Proof** | Dark Charcoal (`#141414`) Inset | 2–4 curated WAAW monograph cards linking directly to the verified `/work/[slug]` projects mapped in Section 1 above. |
| **06** | **Relevant Insights & Cross-Stage Links** | White (`#FFFFFF`) | 2–3 matched `/blog/[slug]` articles (e.g., `CRO` & `Marketing Strategy` for SMBs; `Sales Funnel` & `Target Audience` for Startups; `Brand Story` & `AI Search Optimization` for Enterprises) + subtle switcher links to the other two stages and `/real-estate-marketing`. |
| **07** | **Stage Conversion Close** | Black (`#000000`) | Tailored CTA (`/contact?service=smb|startups|enterprise`) + verified WhatsApp + `outreach@bendingwaters.africa`. |

---

## 3. Metadata & Structured Data
- **Unique Title & Description** per route (fixing live identical homepage `<title>` across all 3 pages).
- **JSON-LD**: `BreadcrumbList` + `Service` tailored to the target audience tier (`audience`: Small & Medium Businesses / Startups / Enterprise Organisations).
