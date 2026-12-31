# Page Blueprint — Contact & Project Enquiries (`/contact`)

- **Page ID**: `PG-34` | **Proposed Canonical URL**: `/contact` | **Existing URL**: `https://www.bendingwaters.africa/contact` (`200 OK` — Retained & Redesigned)
- **Priority**: **Priority 1 — Launch-Critical** | **Indexing**: `index, follow` | **Status**: Proposed — Awaiting Approval
- **Approved Creative Alignment**: Bending Spoons corporate clarity & calm form ergonomics + WAAW Design asymmetric `5:7` editorial layout in **Orange (`#FF5722` / `#C43C0E`), Black (`#000000`/`#0A0A0A`), and White (`#FFFFFF`/`#F5F5F5`)**.
- **Full Form & Tracking Specification**: Cross-referenced directly with [conversion-architecture.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/architecture/conversion-architecture.md).

---

## 1. Purpose, Audience & SEO Profile
- **Primary Purpose**: Act as the primary conversion hub for project enquiries, strategy consultations, real estate marketing briefs, and business/venture partnerships—resolving the live site's SLA contradiction (`24hrs` vs. `1–2 business days`), missing WhatsApp/phone channels, unlabeled static inputs, and untracked form submissions.
- **Target Audience**: All ready-to-enquire businesses (SMBs, startups, enterprises), property developers, and strategic partners.
- **Primary Keyword**: `contact Bending Waters Africa`
- **Secondary Keywords**: `hire digital marketing agency Lagos`, `book marketing consultation Ikeja Lagos`
- **Proposed SEO Title**: `Contact Bending Waters Africa | Book a Growth Consultation` *(58 chars)*
- **Proposed Meta Description**: `Start a conversation with Bending Waters Africa in Ikeja, Lagos. Enquire about real estate marketing, brand strategy, web development, SEO, or partnerships.` *(156 chars)*
- **Canonical Rule**: Always emit canonical `https://www.bendingwaters.africa/contact` even when accessed with context-preserving query parameters (`?service=real-estate-marketing`, `?service=brand-strategy`, `?enquiry=partnership`, `?utm_*`).
- **Structured Data**: `BreadcrumbList` (`Home / Contact`) + `ContactPage` referencing `Organization` (`PostalAddress` Ikeja Lagos, `email: outreach@bendingwaters.africa`, verified `telephone` once confirmed).

---

## 2. Contextual Routing & Multi-Audience Form Design
Instead of fragmenting into 5 separate form pages, `/contact` uses a **single intelligent enquiry experience with contextual query pre-selection** (while `/real-estate-marketing` also embeds a streamlined inline consultation form directly on the pillar page so property developers never need an extra click!):
- `/contact?service=real-estate-marketing` → Pre-selects **Real Estate Marketing** & surfaces optional property-type qualification chip (Developer / Agency / Investment Firm).
- `/contact?service=brand-strategy | web-development | seo-ai-search | performance-marketing | ai-labs` → Pre-selects matching discipline chip.
- `/contact?service=smb | startups | enterprise` → Pre-selects matching stage context.
- `/contact?enquiry=partnership` → Switches context to **Business Partnerships / BW Ventures**.
- `/contact?enquiry=academy` → Switches context to **BW Academy / Corporate Training Interest**.

---

## 3. Section Architecture

| # | Section | Surface | Layout & Content Specification |
| :---: | --- | --- | --- |
| **01** | **Contact Masthead** | Crisp White (`#FFFFFF`) or Deep Black (`#000000`) | Breadcrumb `Home / Contact` · Eyebrow `START A CONVERSATION · LAGOS & AFRICA` · Visible SSR `Belleza` `<h1>` (*Tell us what you are building.*) · Concise reassurance + **single confirmed response SLA** *(confirm `within 1 business day` vs. `within 24 hours`)*. |
| **02** | **Asymmetric `5:7` Conversion Spread** | Pure White (`#FFFFFF`) | **Left Rail (`5 cols` — Direct Access & Headquarters)**:<br>• **Direct Email (Verified)**: `outreach@bendingwaters.africa` (`mailto:`, tracked `email_click`)<br>• **WhatsApp Business**: Prominent dignified button (`Chat on WhatsApp`, tracked `whatsapp_click` — once verified)<br>• **Official Phone**: Direct `tel:` link (`phone_click` — once confirmed)<br>• **Optional Calendar Booking**: Lazy-loaded Calendly/Cal.com link (`consultation_request` — if approved)<br>• **Verified Lagos HQ**: `House Suite 100, Rear Car Park Wing, 8 Opebi Rd, Adebola, Ikeja 100281, Lagos, Nigeria` (plain structured address + lightweight link to Google Maps `↗` — zero heavy iframe blocking LCP!)<br>• **Verified Social Links**: Facebook, Instagram, YouTube (+ LinkedIn/X once verified)<br><br>**Right Column (`7 cols` — Spacious Calm Enquiry Form on `#F5F5F5` Inset)**:<br>• Enquiry Type / Service Interest selectable pills (keyboard-accessible checkbox/radio group)<br>• Full Name *(required)*, Work Email *(required)*, Company / Organisation Name *(required)*, Website URL *(optional)*, Phone / WhatsApp *(optional)*, Project Context & Goals *(required)*<br>• Optional low-friction qualification (Company Stage or Real Estate Role; Timeline)<br>• Privacy Policy consent checkbox linking `/privacy-policy` *(required)*<br>• Invisible spam protection (honeypot + server rate limit / Turnstile if needed — never ugly visual CAPTCHA walls by default)<br>• Primary Brand Orange Submit CTA (`Send Enquiry` — Black text on `#FF5722`, `6.64:1`)<br>• Accessible `#B91C1C` inline error summary (`aria-live="assertive"`) + `#15803D` confirmed success state (`aria-live="polite"`) displaying next steps. |
| **03** | **What Happens Next (3-Step Expectation Strip)** | Soft Neutral (`#F5F5F5`) / White | `01 Review` (strategist reviews brief within confirmed SLA) → `02 Discovery Call` (focused 30-min scoping conversation) → `03 Clear Proposal` (scope, deliverables, timeline). Reduces B2B buyer anxiety. |
| **04** | **Quick Navigation to Proof & Services** | White (`#FFFFFF`) | Quiet bottom links for evaluators still gathering context: `/real-estate-marketing`, `/services`, `/work`, `/ecosystem`. |

---

## 4. Accessibility & Analytics Guardrails
- **WCAG 2.2 AA**: Every field paired with visible `<label htmlFor="...">` (fixing live site's unlabelled static inputs), `4.54:1` `#767676` input borders tightening to `2px` `#000000` on focus, error messages bound via `aria-describedby` + `aria-invalid`, explicit icon + text for errors/success.
- **Analytics (No PII)**: `form_start`, `form_submit`, **`generate_lead`** (strictly on server `200 OK` confirmation — never on client validation failure!), `whatsapp_click`, `email_click`, `phone_click`, `consultation_request`.
