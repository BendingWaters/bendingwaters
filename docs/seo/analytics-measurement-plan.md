# Analytics, Tracking Audit & Measurement Plan — Bending Waters Africa

- **Audit & Specification Date**: 2026-12-29
- **Implementation Status**: Audit & measurement design only — **do NOT install tracking scripts, configure GA4/GTM properties, or hardcode tracking IDs during Phase 04**.

---

## 1. Existing Website Analytics & Tracking Audit

Forensic inspection of `https://www.bendingwaters.africa/` HTML and compiled client JS bundles (`/` and `/contact`) on 2026-12-29 distinguishes strictly between **code presence** and **verified data collection**:

| Tracking Dimension | Script Present in Code? | Script Loads in Live Browser? | Events Transmitted? | Received by Correct Property? | Configured as Key Event / Attributed? | Evidence & Notes |
| --- | --- | --- | --- | --- | --- | --- |
| **Google Analytics 4 (GA4)** | **Yes** (`G-QHYSEQRHC7` via `@next/third-parties/google`) | Not verified *(browser unavailable)* | Default `gtag('config', ...)` pageview only; **no custom event calls found** in `/` or `/contact` JS bundles | **Not verified** *(GA4 account access unavailable)* | **Not verified** *(GA4 access unavailable)* | Presence of `<link rel="preload" href=".../gtag/js?id=G-QHYSEQRHC7">` does NOT prove events are firing cleanly or reaching an active property. |
| **Google Tag Manager (GTM)** | **No active container detected** | N/A | N/A | N/A | N/A | `@next/third-parties` library code includes unused GTM helper symbols, but no `GTM-XXXX` container ID is initialized in HTML/JS. |
| **Meta Pixel (Facebook)** | **Yes** (`1405734561651026` via `next/script` `afterInteractive` + `<noscript>`) | Not verified *(browser unavailable)* | `fbq('track', 'PageView')` only; no `Lead` or `Contact` conversion event observed | **Not verified** *(Meta Events Manager unavailable)* | **Not verified** | Fires pageview only; no lead submission tracking visible in `/contact` bundle. |
| **Google Search Console Verification** | **No HTML meta tag detected** | N/A | N/A | **Not verified** *(may use DNS TXT verification; GSC access required)* | N/A | Confirm domain property ownership (`sc-domain:bendingwaters.africa`) before redesign launch. |
| **Contact Form / Lead Conversion Tracking** | **No** | Not verified | No custom `generate_lead` / `form_submit` event observed in `/contact` JS | **Not verified** | **Not verified** | High likelihood that form leads are currently untracked in GA4. |
| **WhatsApp / Email / Phone Click Tracking** | **No** (WhatsApp & phone do not exist on site; `mailto:` has no observed click tracker) | N/A | None observed | N/A | N/A | Critical gap for Nigerian B2B & real estate lead attribution. |
| **Blog Engagement Tracking** | **No** (no custom scroll/read-depth instrumentation observed) | N/A | None observed beyond potential GA4 Enhanced Measurement | **Not verified** | N/A | Requires deliberate instrumentation to evaluate blog ROI. |

---

## 2. Future Analytics & Measurement Stack

1. **Google Search Console (GSC)** — Domain property (`sc-domain:bendingwaters.africa`): Queries, impressions, clicks, CTR, average positions, indexing coverage, XML sitemap status, Core Web Vitals field reports, segmented by page, device, and country (Nigeria, UK, US, Canada, broader Africa).
2. **Google Analytics 4 (GA4)**: Organic sessions, landing page acquisition, traffic sources, user engagement, blog engagement, business unit interest, conversion journeys, and Key Events.
3. **Google Tag Manager (GTM)** *(optional centralized governance layer once approved)*: Single tag orchestration layer via a typed `window.dataLayer` helper to prevent duplicate event firing across GA4 and Meta Pixel.
4. **Looker Studio**: Automated executive, SEO/blog, and dedicated Real Estate Marketing performance dashboards combining GSC + GA4 (+ CRM qualified-lead exports where available).

---

## 3. Proposed GA4 Event Specification

Use GA4 recommended event names where applicable (`generate_lead`, `form_start`, `form_submit`). Enforce a **single firing source** (never fire the same event from both client `gtag()` and an automatic GTM trigger/Enhanced Measurement simultaneously).

| Event Name | Purpose | Trigger Condition | Approved Non-PII Parameters | Relevant Page Types | Key Event? | Verification Method |
| --- | --- | --- | --- | --- | --- | --- |
| **`generate_lead`** *(GA4 Recommended)* | Primary completed lead conversion | Fires **ONLY** after confirmed server `200 OK` submission of contact, consultation, or real estate enquiry form | `lead_type` (`contact`, `consultation`, `real_estate_enquiry`), `service_category`, `page_path`, `form_id`, `source_section` | `/contact`, `/real-estate-marketing`, service/audience pages | **Yes (Primary)** | GTM Preview + GA4 DebugView + verified failed-submission negative test (must NOT fire on validation/network error) |
| **`form_start`** *(GA4 Recommended)* | Measure form funnel entry & drop-off | First focus/interaction with an enquiry form (once per page load per form) | `form_id`, `service_category`, `page_path` | `/contact`, `/real-estate-marketing`, inline lead forms | No (Funnel diagnostic) | GA4 DebugView (verify fires once, disable duplicate GA4 Enhanced Measurement form tracking if custom tracked) |
| **`form_submit`** *(GA4 Recommended)* | Track raw form submission attempts vs. successful `generate_lead` | Validated client submission attempt (strictly distinct from confirmed `generate_lead`) | `form_id`, `service_category`, `page_path` | `/contact`, `/real-estate-marketing` | No *(use `generate_lead` as Key Event to avoid double-counting)* | GA4 DebugView (verify 1:1 pairing without duplicate Enhanced Measurement firing) |
| **`consultation_request`** | Track explicit strategy call / booking clicks or completions | Click on verified consultation booking link (e.g., Calendly/Cal.com) or confirmed consultation form completion | `consultation_topic` (`real_estate`, `general`, `enterprise`, `startup`), `page_path`, `cta_location` | `/real-estate-marketing`, `/services`, `/enterprise`, `/startups`, `/contact` | **Yes** | GTM Preview + GA4 DebugView |
| **`whatsapp_click`** | Track high-intent WhatsApp Business enquiry clicks | Click on verified `wa.me` / WhatsApp Business anchor | `page_path`, `cta_location`, `service_context` (`real_estate`, `smb`, `general`) | Global CTA, `/real-estate-marketing`, `/contact`, `/smb` | **Yes (Micro-conversion — distinct from qualified lead)** | GA4 DebugView + click verification |
| **`email_click`** | Track direct `mailto:` enquiries | Click on `mailto:outreach@bendingwaters.africa` | `page_path`, `cta_location` | `/contact`, global footer | **Yes (Secondary)** | GA4 DebugView (disable Enhanced Measurement outbound click duplication if needed) |
| **`phone_click`** | Track direct `tel:` calls (once official phone is verified) | Click on `tel:` link | `page_path`, `cta_location` | `/contact`, `/real-estate-marketing`, footer | **Yes (Secondary)** | GA4 DebugView on mobile viewport |
| **`cta_click`** | Measure hero, inline, and footer CTA effectiveness | Click on primary/secondary commercial CTAs navigating toward enquiry or pillar pages | `cta_label`, `cta_location`, `destination_path`, `page_path` | All pages | No | GA4 DebugView |
| **`case_study_view`** | Track portfolio proof consumption | View of `/work/[slug]` (and/or 50% scroll engagement on case study) | `project_slug`, `project_discipline`, `industry_vertical` | `/work/[slug]` | No | GA4 DebugView |
| **`article_engagement`** | Measure genuine blog readership quality | Scroll milestones (`50%`, `90%`) combined with engaged dwell time (e.g., ≥ 30s) on `/blog/[slug]` | `article_slug`, `article_category`, `cluster` (`real_estate`, `foundations`, etc.), `scroll_milestone` | `/blog/[slug]` | No | GA4 DebugView (ensure fires once per milestone per pageview) |
| **`newsletter_signup`** | Track audience/BW Media list growth (if newsletter is approved) | Confirmed `200 OK` newsletter subscription | `signup_location`, `page_path` | `/blog`, `/blog/[slug]`, footer | **Yes (Secondary)** | GA4 DebugView |

---

## 4. Privacy, Consent & Data Hygiene Guardrails

- **Zero PII in Analytics**: Never transmit names, email addresses, phone numbers, company budgets, or free-text enquiry messages in GA4 event parameters, `dataLayer`, or URL query strings.
- **Consent & Policy Readiness**: Publish real Privacy Policy and Cookie Policy pages (replacing the live site's `404` `/legal` links) and implement appropriate consent-mode handling (`gtag('consent', ...)`) where required by Nigerian NDPA / UK-EU GDPR (relevant given diaspora/EMEA traffic).
- **Environment Variable Governance**: Store future approved IDs strictly in environment variables (`NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID`)—never hardcode IDs or fabricate credentials.
- **Performance Protection**: Load approved analytics tags via `next/script` without blocking LCP or degrading INP.

---

## 5. Dedicated Real Estate Marketing Performance Dashboard Specification

Designed for future Looker Studio implementation combining **GSC**, **GA4**, and **CRM / Sales Qualification Data**:

### Panel 1 — Organic Search Visibility (Source: Google Search Console)
- Total impressions, clicks, average CTR, and average position filtered to `/real-estate-marketing` and all Real Estate Cluster articles (`/blog/*` tagged to Clusters A–E).
- Priority keyword tracking table (primary commercial terms, service-specific terms, Lagos/Nigeria modifiers, and diaspora queries).
- Geographic visibility split (Nigeria / Lagos vs. UK, US, Canada diaspora vs. rest of Africa) and Mobile vs. Desktop CTR.

### Panel 2 — Pillar & Cluster Engagement (Source: GA4)
- Organic sessions landing on `/real-estate-marketing` vs. supporting cluster articles.
- Blog-to-pillar internal click-through (`cta_click` where `destination_path = '/real-estate-marketing'`).
- `article_engagement` scroll completion rates (`50%` / `90%`) and engaged session duration per real estate article.

### Panel 3 — Enquiry & Lead Funnel (Source: GA4 + CRM Integration)
- **Raw Intent Signals (Micro-Conversions)**: `cta_click`, `whatsapp_click`, `email_click`, `phone_click`, `form_start`. *(Explicitly separated from qualified leads—never report a WhatsApp or CTA click as a qualified real estate lead!)*
- **Submitted Enquiries (Macro-Conversions)**: `generate_lead` (`service_category = real_estate_marketing`), `consultation_request` (`consultation_topic = real_estate`).
- **Qualified Real Estate Leads & Pipeline (Source: CRM / Approved Sales Qualification Sheet)**: Marketing Qualified Leads (MQLs), Sales Qualified Leads (SQLs — verified property developer/real estate firm with active project/budget), proposals sent, and won retainers attributed back to organic landing page & cluster.
- **True Organic Conversion Rate**: `Qualified Real Estate Leads ÷ Organic Sessions (Pillar + Cluster)`.
