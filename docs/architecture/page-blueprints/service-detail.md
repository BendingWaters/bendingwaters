# Page Blueprint — Reusable Service Detail Template (`/services/[slug]`)

- **Page IDs**: `PG-10` (`/services/brand-strategy`), `PG-11` (`/services/web-development`), `PG-12` (`/services/seo-ai-search`), `PG-13` (`/services/performance-marketing`) — **Priority 2 (Important Supporting)**; `PG-40` (`/services/content-and-media`) — **Priority 3 (Growth Opportunity)**
- **Indexing**: `index, follow` | **Status**: Proposed Reusable Blueprint — Awaiting Approval
- **Anti-Cannibalisation Mandate**: Every `/services/[slug]` page targets **non-vertical commercial agency intent** (e.g., `branding agency in Lagos`, `web development agency in Lagos Nigeria`, `SEO agency in Lagos Nigeria`, `performance marketing agency in Nigeria`)—never competing against `/real-estate-marketing` (which exclusively owns property-vertical commercial keywords) or `/blog/*` (which owns informational "What Is / How To" queries).

---

## 1. Per-Service Commercial & SEO Matrix (Prompt Section 15)

| Service Route | Primary Keyword | Supporting Keywords | Target Audience | Core Pain Points Solved | Linked Verified Case Studies | Linked Supporting Articles |
| --- | --- | --- | --- | --- | --- | --- |
| **`/services/brand-strategy`** (`PG-10`) | `brand strategy and identity agency in Nigeria` | `branding agency in Lagos`; `corporate rebranding Nigeria`; `brand identity design Africa` | Founders, corporate leaders, SMBs, developers preparing major launches | Generic positioning, fragmented visual identity, low perceived B2B trust preventing premium pricing | Ama-Zuma Group, WaterHouse Analytics, TrendsWatch, OaksPlace Montessori, NIDC Foundation | `what-is-a-brand-story`, `what-is-a-mood-board`, `what-is-a-tagline` |
| **`/services/web-development`** (`PG-11`) | `web development agency in Lagos Nigeria` | `corporate website design Nigeria`; `conversion landing page agency Lagos`; `Next.js web development Africa` | B2B firms, startups, nonprofits, enterprises, property developers | Slow bloated WordPress sites, unclear messaging, mobile layout failures, poor search crawlability & low conversion rates | Okpako & Company, NIDC Foundation, StudyBridge Advisory, Ama-Zuma Group, Exepath, Ardwatter (9/10 portfolio!) | `what-is-cro`, `what-is-a-sales-funnel` |
| **`/services/seo-ai-search`** (`PG-12`) | `SEO agency in Lagos Nigeria` | `AI search optimization agency Africa`; `technical SEO services Nigeria`; `GEO AEO agency` | Marketing managers, law/professional firms, B2B platforms, real estate companies | Zero organic visibility, broken technical SEO, disappearing traffic in Google AI Overviews / ChatGPT / Perplexity | Scott's Legal | `what-is-ai-search-optimization`, `what-is-digital-pr`, `seo-for-real-estate-companies-nigeria` |
| **`/services/performance-marketing`** (`PG-13`) | `performance marketing agency in Nigeria` | `paid media and lead generation agency Lagos`; `conversion funnel agency Nigeria` | SMBs, traction startups, marketing heads managing Naira/USD ad spend | Wasted Meta/Google ad spend, unqualified leads, disconnected landing pages and manual follow-up leaks | *(Transparent cross-sector conversion web/funnel proof until paid-ad client KPIs are cleared)* | `what-is-performance-marketing`, `what-is-cro`, `what-is-a-sales-funnel`, `what-is-email-marketing`, recovered `organic-vs-paid-social` |

---

## 2. Reusable 9-Section Service Detail Architecture

| # | Section | Surface | Semantic Heading & Content Requirements | Visual, Motion & Conversion Mechanics |
| :---: | --- | --- | --- | --- |
| **01** | **Service Hero & Commercial Positioning** | Black (`#000000`) | Breadcrumb: `Home / Services / [Service Name]` · `<h1>` `[Distinct Commercial Positioning Headline]` · Concise 2-sentence commercial value proposition · Primary CTA (`Book a [Service] Consultation` → `/contact?service=[slug]`) + Secondary (`Chat on WhatsApp`). | Bending Spoons typographic authority; visible SSR `<h1>` (`opacity: 1`); WAAW subtle entrance settle. |
| **02** | **Customer Pain Points & Diagnosis** | Soft Neutral (`#F5F5F5`) Inset | `<h2>` *Why [Discipline] breaks down for growing businesses.* | 3–4 concise commercial failure modes grounded in Nigerian/African B2B reality (e.g., slow bloated sites on mobile networks, unqualified ad clicks, invisible technical SEO). |
| **03** | **Service Scope & Deliverables Ledger** | White (`#FFFFFF`) | `<h2>` *What we deliver.* + `<h3>` Numbered Deliverables (`01`–`05`) | WAAW open hairline ledger listing exact, honest deliverables and outcomes—zero generic agency fluff or unverified claims. |
| **04** | **Delivery Methodology** | White (`#FFFFFF`) / `#F5F5F5` | `<h2>` *How we execute from brief to measurable impact.* | Adapts Bending Waters' 3-stage framework (*Discovery & Strategy → Build & Launch → Measure & Compound*) specifically to the service discipline, with Brand Orange hairline SVG progress draw. |
| **05** | **Verified Relevant Case Studies** | Dark Charcoal (`#141414`) Inset | `<h2>` *Verified work in [Service Name].* | WAAW alternating monograph cards pulling directly from the matched verified `/work/[slug]` records above *(for Performance Marketing, clearly frames verified conversion/landing-page infrastructure proof without fabricating paid ROAS numbers!)*. |
| **06** | **Real Estate & Industry Context Bridge** | White (`#FFFFFF`) | `<h2>` *Applying [Service Name] in high-stakes verticals.* | Subtle editorial banner routing real estate prospects cleanly to **`/real-estate-marketing`** (*"Building for property development or real estate? See our dedicated Real Estate Marketing practice →"*) and showing stage links (`/smb`, `/startups`, `/enterprise`). |
| **07** | **Supporting Editorial Insights** | Soft Neutral (`#F5F5F5`) | `<h2>` *Further reading from our strategists.* | 2–3 curated `/blog/[slug]` articles matched to the discipline (bidirectional hub-and-spoke link equity). |
| **08** | **Service Frequently Asked Questions** | White (`#FFFFFF`) | `<h2>` *Frequently asked questions.* + `<h3>` 4–5 authentic buyer FAQs | Native CSS `grid-template-rows` accordions covering scope, timelines, collaboration with internal teams, and measurement—matching optional `FAQPage` JSON-LD word-for-word. |
| **09** | **Tailored Consultation Close** | Black (`#000000`) | `<h2>` *Ready to upgrade your [Service Name]?* | Primary Orange CTA → `/contact?service=[slug]` (pre-selects discipline on intake form) + verified WhatsApp + `outreach@bendingwaters.africa`. |

---

## 3. Technical SEO & Analytics Requirements
- **Metadata**: Unique `title` (≤ 60 chars), unique `description` (135–160 chars), self-referencing canonical `/services/[slug]`, per-service OG image.
- **Structured Data**: `BreadcrumbList` + `Service` (`provider: Bending Waters Africa`, `areaServed: Lagos, Nigeria, Africa`) + `FAQPage` (matching visible FAQs only).
- **Analytics**: `cta_click` (`service_category: [slug]`), `whatsapp_click`, downstream `generate_lead` attributed via `?service=[slug]`.
