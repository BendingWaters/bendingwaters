# Page Blueprint — Reusable Business Unit Template (`/ai` at Launch · `/ecosystem/[slug]` for Future Expansion)

- **Page IDs**: `PG-04` (`/ai` — **BW Labs**, P1 Launch-Critical) & `PG-41` (`/ecosystem/[slug]` — Future Standalone Units, P3/P4 Conditional)
- **Existing URL**: `https://www.bendingwaters.africa/ai` (`200 OK` — Retained & Rewritten for `BW Labs`); all other unit routes are currently `404`.
- **Status**: Proposed Reusable Blueprint — Awaiting Approval

---

## 1. Strategic Rationale & Rollout Gate
To prevent thin duplicate pages while maintaining architectural scalability:
- **Launch Instance (`PG-04` — `/ai`, BW Labs)**: Rewrites the existing live `/ai` route cleanly into the authoritative **BW Labs — AI, Data & Growth Intelligence** page (fixing its duplicate `<h1>`, conflicting `EST. 2026` badge, zero proof points, and total disconnection from `BW Labs` copy on `/`). Preserves `/ai` URL equity at launch *(only migrate `/ai → /ecosystem/bw-labs` via `301/308` if explicitly approved after GSC review)*.
- **Future Graduation Rule (`PG-41` — `/ecosystem/[slug]`)**: `BW Media`, `BW Academy`, `BW Ventures`, and `BW Marketing Collective` graduate from anchored `/ecosystem` sections into standalone `/ecosystem/[slug]` pages **only when** each unit has ≥ 600 words of verified substantive content, real active offerings/programmes/portfolios, and distinct audience conversion actions.

---

## 2. Launch Instance Profile: BW Labs (`/ai`)
- **Primary Keyword**: `AI marketing and data analytics agency Africa`
- **Secondary Keywords**: `BW Labs`, `AI audience profiling Nigeria`, `marketing automation agency Lagos`
- **Search Intent**: Commercial investigation (strictly separated from real estate vertical AI content, which lives at `/blog/ai-in-real-estate-marketing-africa` linking to `/real-estate-marketing`).
- **Proposed SEO Title**: `BW Labs — AI Marketing & Data Analytics | Bending Waters Africa` *(63 chars — or `BW Labs | AI & Data Intelligence — Bending Waters Africa` 56 chars)*
- **Proposed Meta Description**: `BW Labs is Bending Waters Africa's AI, data analytics, and marketing automation arm—helping African startups and enterprises turn audience data into growth.` *(154 chars)*
- **Structured Data**: `BreadcrumbList` (`Home / Ecosystem / BW Labs`) + `Service` (verified AI/data consulting & automation scope).

---

## 3. Reusable 7-Section Business Unit Architecture

| # | Section | Surface | Heading & Structural Role | Application to Launch Instance (`BW Labs` at `/ai`) |
| :---: | --- | --- | --- | --- |
| **01** | **Unit Hero & Parent Brand Anchor** | Black (`#000000`) | Breadcrumb `Home / Ecosystem / [Unit Name]` · Eyebrow `03 / BENDING WATERS ECOSYSTEM` · `<h1>` `[Unit Proper Name]: [Plain-Spoken Commercial Role]` | `<h1>` *BW Labs: AI, data intelligence, and automation built for real business decisions.* *(Fixes live 2-`<h1>` defect!)* Clear parent-brand badge linking back to `/ecosystem`. |
| **02** | **Unit Purpose & Audience Fit** | White (`#FFFFFF`) | `<h2>` *Why [Unit Name] exists inside the flywheel.* | `4:8` asymmetric editorial framing explaining how data & AI eliminate wasted ad spend and manual bottlenecks for startups, enterprises, and property developers. |
| **03** | **Verified Capabilities / Offerings Ledger** | Soft Neutral (`#F5F5F5`) Inset | `<h2>` *What [Unit Name] delivers.* + `<h3>` Numbered Capabilities (`01`–`04`) | Replaces the existing `/ai` generic buzzword grid (*Neural Networks*) with **confirmed, commercially grounded capabilities**: *(01) Audience Profiling & Market Intelligence*, *(02) Conversion & Performance Analytics*, *(03) CRM, WhatsApp & Marketing Automation*, *(04) Practical AI Workflow & AEO Enablement*. |
| **04** | **Proprietary Tools / Programmes Module *(Conditional Verified Gate)*** | Dark Charcoal (`#141414`) Inset | `<h2>` *Products & systems in [Unit Name].* | **Conditional on confirmation**: Uses Bending Spoons' `Belleza` name + `Montserrat` role + `Inter` impact grammar to showcase `AudienceGPT` and `FinAd Studio` **ONLY if leadership confirms active status** (otherwise frames as *Internal Growth Intelligence Systems* without fabricating unlaunched SaaS products!). |
| **05** | **Cross-Ecosystem Proof & Applications** | White (`#FFFFFF`) | `<h2>` *How [Unit Name] powers real client outcomes.* | Connects `BW Labs` cleanly to `Enterprise` (`/enterprise`), `Startups` (`/startups`), `Real Estate Marketing` (`/real-estate-marketing` — CRM/WhatsApp & audience intelligence), and related proof (`/work/waterhouse-analytics-...` as energy-analytics sector context, clearly labelled as brand/web work rather than an AI build!). |
| **06** | **Related Insights & Ecosystem Siblings** | Soft Neutral (`#F5F5F5`) | `<h2>` *Related research & connected units.* | Links to `/blog/what-is-ai-search-optimization`, `/blog/what-is-a-target-audience`, future `/blog/ai-in-real-estate-marketing-africa`, plus sibling links back to `/ecosystem` and `/services`. |
| **07** | **Unit-Specific Conversion Chapter** | Black (`#000000`) | `<h2>` *Bring data clarity to your next stage of growth.* | Primary CTA: `Book an AI & Data Discovery Call` (`/contact?service=ai-labs`) · Secondary: `Explore Full Ecosystem` (`/ecosystem`) · WhatsApp. |

---

## 4. External Destination Handling (Future Units)
- **BW Media**: Bridges internal `/blog` editorial hub with verified external YouTube (`https://www.youtube.com/@bendingwaters`), always signalling external links clearly (`↗`, `rel="noopener noreferrer"`) so parent brand coherence stays intact.
- **BW Academy / BW Ventures**: If external LMS/webinar platforms or application portals are ever adopted in P4, host the canonical positioning, syllabus/criteria, and SEO content natively on `bendingwaters.africa/ecosystem/[slug]` and link cleanly out to the external enrollment/portal tool.
