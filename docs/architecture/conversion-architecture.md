# Conversion, Enquiry & Analytics Mapping Architecture — Bending Waters Africa

- **Phase**: Phase 07 — SEO-Driven Information Architecture and Website Structure
- **Date**: `2026-12-30`
- **Status**: **PROPOSED CONVERSION & MEASUREMENT ARCHITECTURE — AWAITING PROJECT OWNER APPROVAL**
- **Governing Inputs**: Phase 04 [analytics-measurement-plan.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/analytics-measurement-plan.md), [competitor-analysis.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/competitor-analysis.md) (`8/9` rivals offer WhatsApp), Phase 06 [conversion-design-philosophy.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/creative-direction/conversion-design-philosophy.md).
- **Scope Boundary**: Architecture and specification only — **do NOT implement forms, email/CRM integrations, WhatsApp links, or GA4/GTM scripts during Phase 07**. Never invent tracking IDs or transmit PII to analytics.

---

## 1. Sitewide Conversion Architecture & CTA Hierarchy

High-ticket B2B buyers (property developers, corporate executives, African founders) require **conviction-led, dual ready-state conversion**: structured consultation intake for formal briefs paired with dignified verified **WhatsApp Business** and direct email (`outreach@bendingwaters.africa`) access.

### Approved Visual & Ergonomic CTA Tiers (WCAG 2.2 AA)
1. **Primary CTA (Max 1 per visual viewport)**:
   - *Dark Surfaces (`#000000` / `#0A0A0A` / `#141414`)*: **Brand Orange (`#FF5722`) solid pill + Black (`#000000`) label (`6.64:1` PASS AA)**.
   - *Light Surfaces (`#FFFFFF` / `#F5F5F5`)*: **Black (`#000000`) solid pill + White (`#FFFFFF`) label (`21:1` PASS AAA)** transitioning to Brand Orange + Black text on hover. *(Never place small white text on `#FF5722` — `3.16:1` fails AA normal text!)*
   - *Touch Ergonomics*: Minimum `48px` height on primary pills (`≥ 44×44px` minimum sitewide).
2. **Secondary CTA**: Clean hairline outline (`#767676` on White `4.54:1`; `#6E6E6E` on Dark `3.61:1`) or underlined editorial link (`→`) — used for **`Chat on WhatsApp`** *(once verified)*, `Explore Selected Work →`, and secondary discovery.
3. **Tertiary / Contextual Editorial Link**: Underlined `Inter 500` link (`#C43C0E` on White `5.25:1`; `#FF5722` on Black `6.64:1`) bridging blog readers to `/real-estate-marketing` and `/services`.

---

## 2. Form Architecture Strategy: Contextual Shared Form vs. Dedicated Embedded Form

Rather than building 6 bloated forms or forcing every visitor through an extra page click:
- **Form A — Unified Contextual Enquiry Form (`form_id: "main_contact_enquiry"`) on `/contact`**: Handles general project briefs, service consultations, SMB/Startup/Enterprise enquiries, BW Labs discovery, BW Ventures/Partnerships, and BW Academy interest via URL context pre-selection (`?service=...`, `?enquiry=...`) while canonicalising cleanly to `/contact`.
- **Form B — Streamlined Real Estate Consultation Form (`form_id: "real_estate_consultation"`) embedded directly on `/real-estate-marketing#re-consultation`**: Eliminates an extra page hop for high-intent Nigerian/diaspora property developers, pre-tagged automatically with `service_category: "real_estate_marketing"` and developer-specific role selection.
- **Optional Future Form C — Newsletter Subscription (`form_id: "bw_insights_newsletter"`)**: Activated on `/blog` & `/blog/[slug]` **only** once Bending Waters confirms active email list automation (1 field: Email + consent notice).

### Detailed Form Specifications (Prompt Section 22)

| Attribute | Form A: Main Project & Partnership Enquiry (`/contact`) | Form B: Real Estate Growth Consultation (`/real-estate-marketing#re-consultation`) |
| --- | --- | --- |
| **Business Purpose** | Capture and route qualified B2B project, consultation, and strategic partnership enquiries across all Bending Waters units. | Capture high-intent B2B enquiries specifically from property developers, real estate agencies, and investment firms. |
| **Required Fields** *(Minimal Friction)* | 1. **Enquiry / Service Interest** (multi/single selectable pills — auto-preselected via `?service=`/`?enquiry=`)<br>2. **Full Name** (`autocomplete="name"`)<br>3. **Work Email** (`type="email"`, `autocomplete="email"`)<br>4. **Company / Organisation Name** (`autocomplete="organization"`)<br>5. **How can we help?** (Project brief textarea, min 20 chars)<br>6. **Privacy Consent Checkbox** (explicit link to `/privacy-policy`) | 1. **Organisation Type** (radio/pill: *Property Developer*, *Real Estate Agency / Brokerage*, *Property Investment / Proptech*, *Other*)<br>2. **Full Name**<br>3. **Work Email**<br>4. **Company / Development Name**<br>5. **Primary Objective** (selectable: *Off-Plan Launch*, *Lead Generation*, *Estate Branding*, *Property Website / SEO*, *Full Growth System*)<br>6. **Project Context & Market** (brief textarea)<br>7. **Privacy Consent Checkbox** (explicit link to `/privacy-policy`) |
| **Optional Qualification Fields** | • Phone / WhatsApp Number (`type="tel"`)<br>• Website URL (`type="url"`)<br>• Target Timeline (*Immediate*, *1–3 months*, *Exploring*) | • Phone / WhatsApp Number (`type="tel"` — strongly encouraged for fast Lagos/diaspora follow-up)<br>• Primary Property Market (*Lagos*, *Abuja*, *Diaspora / Pan-Africa*)<br>• Website URL (`type="url"`) |
| **Validation Rules** | Shared TypeScript schema (client instant inline feedback on blur/submit + mandatory server-side validation in future `app/api/contact/route.ts`). Never ask for sensitive personal data (NIN, BVN, home address, credit cards). | Same shared client + server validation; strictly rejects malformed emails and empty required fields with specific field-level remediation instructions. |
| **Consent & Legal** | Explicit unchecked-by-default privacy consent citing `/privacy-policy` (NDPA & UK/EU GDPR compliant for diaspora visitors). | Same explicit consent + transparent response SLA expectation (*confirm `within 24 hours` vs. `within 1–2 business days`*). |
| **Success State** | Replaces or elevates above form cleanly (`#15803D` accent + check icon + `aria-live="polite"`), confirms receipt, reiterates verified SLA, and offers immediate verified WhatsApp/calendar next step. Fires **`generate_lead`** strictly upon confirmed HTTP `200 OK`! | Same confirmed success panel (`#15803D`, `aria-live="polite"`), offering direct WhatsApp fast-track or Real Estate Playbook link. Fires **`generate_lead`** (`service_category: "real_estate_marketing"`). |
| **Error State** | Field-level `#B91C1C` border + icon + `aria-describedby` message; server/network failures display clear retry alert (`role="alert"`, `aria-live="assertive"`) plus fallback `outreach@bendingwaters.africa` & WhatsApp link so zero leads are lost. **MUST NOT fire `generate_lead`!** | Same accessible error recovery + direct WhatsApp / email fallback. |
| **Spam Protection** | Layered invisible anti-spam: hidden honeypot field (`tabIndex={-1}`, `aria-hidden="true"`), minimum fill-time heuristic, server-side IP rate limiting, and optional privacy-friendly invisible challenge (e.g., Cloudflare Turnstile) if spam emerges — avoiding visual puzzle CAPTCHAs by default. | Same layered invisible protection. |
| **Accessibility** | Visible `<label htmlFor>` on every control (fixing live `/contact` unlabeled inputs), `fieldset`/`legend` on pill groups, `4.54:1` `#767676` borders → `2px` `#000000` focus ring, full keyboard navigation, `aria-invalid` + `aria-describedby`. | Same WCAG 2.2 AA standard on high-contrast form card inside dark closing band. |
| **Analytics Events (Zero PII)** | `form_start` (once on first focus) · `form_submit` (validated attempt) · **`generate_lead`** *(GA4 Key Event — strictly on server `200 OK`)* carrying `form_id`, `lead_type`, `service_category`, `page_path`. | `form_start` · `form_submit` · **`generate_lead`** *(GA4 Key Event — strictly on server `200 OK`)* carrying `form_id: "real_estate_consultation"`, `lead_type: "real_estate_enquiry"`, `service_category: "real_estate_marketing"`, `page_path`. |

---

## 3. Direct Off-Form Conversion Channels
- **WhatsApp Business (`whatsapp_click` — Micro-Conversion Key Event)**: Pre-filled, context-aware non-PII opening text (e.g., *"Hello Bending Waters Africa, I'd like to discuss Real Estate Marketing for our development."* vs. general enquiry). Placed respectfully in `/real-estate-marketing` Hero & Close, `/contact`, Mobile Sheet bottom bar, and Global Footer. *(Requires verified official WhatsApp Business number from company!)*
- **Direct Email (`email_click` — Secondary Key Event)**: Verified `mailto:outreach@bendingwaters.africa` across `/contact`, Footer, Mobile Sheet, and Closing CTAs.
- **Official Telephone (`phone_click` — Secondary Key Event)**: `tel:` link added once official company phone number is supplied.
- **Optional Consultation Calendar (`consultation_request` — Key Event)**: Lazy-loaded Calendly/Cal.com link if approved (zero blocking script on initial load; plain `<a href>` fallback).

---

## 4. Page-by-Page Conversion & Analytics Event Mapping (Prompt Section 31)

Distinguishes strictly between **Ordinary Interactions** (`cta_click`, `form_start`, `form_submit`, `case_study_view`, `article_engagement`), **Micro-Conversion Click Signals** (`whatsapp_click`, `email_click`, `phone_click` — **never misreported as qualified leads!**), and **Confirmed Macro Lead Conversions** (`generate_lead`, `consultation_request`).

| Page / Route Group | Page Purpose | Primary KPI | Secondary KPIs | Relevant GA4 Events | Primary Conversion Action | Supporting Conversion Actions | Looker Studio Reporting Category |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Homepage (`/`)** | Brand positioning & multi-path routing | Qualified lead-assist rate (`generate_lead` assisted) & `/real-estate-marketing` click-through | Engaged sessions, scroll depth, `/work` & `/services` CTR | `cta_click`, `whatsapp_click`, `email_click` | `Book a Growth Consultation` → `/contact` | `Explore Real Estate Marketing` (`/real-estate-marketing`), `Explore Selected Work` (`/work`) | Executive Overview |
| **Real Estate Marketing (`/real-estate-marketing`)** | Capture B2B property developer & real estate leads | **Confirmed Real Estate Enquiries (`generate_lead`, `service_category=real_estate_marketing`) & CRM SQLs** | Organic impressions/clicks/position (GSC), `whatsapp_click`, `consultation_request`, `form_start → generate_lead` completion rate | `cta_click`, `form_start`, `form_submit`, **`generate_lead`**, **`consultation_request`**, **`whatsapp_click`**, **`email_click`**, **`phone_click`** | Submit Embedded Real Estate Consultation Form (`#re-consultation`) | Verified WhatsApp Business consultation, direct email, read RE playbooks | **Real Estate Marketing Growth (Dedicated Panel)** |
| **Services Hub & Details (`/services`, `/services/[slug]`)** | Convert discipline-searching B2B buyers | Pre-tagged Service Enquiries (`generate_lead` by `service_category`) | Organic service impressions/clicks, case study clicks | `cta_click`, **`whatsapp_click`**, downstream **`generate_lead`** | `Book a [Service] Consultation` → `/contact?service=[slug]` | WhatsApp enquiry, inspect matched `/work/[slug]` | Executive Overview & Commercial SEO |
| **Audience Solutions (`/smb`, `/startups`, `/enterprise`)** | Convert stage-identified B2B buyers | Stage-tagged Enquiries (`generate_lead`, `service_category=smb\|startups\|enterprise`) | Case study CTR, engaged sessions | `cta_click`, **`whatsapp_click`**, downstream **`generate_lead`** | Stage-tailored CTA → `/contact?service=[stage]` | WhatsApp enquiry, review stage-matched `/work/[slug]` | Commercial Acquisition |
| **Ecosystem & BW Labs (`/ecosystem`, `/ai`)** | Communicate 5-unit depth & capture AI/partnership leads | `BW Labs` discovery enquiries & Partnership enquiries (`generate_lead`) | Cross-unit navigation CTR (`/services`, `/ai`, `/blog`) | `cta_click`, **`email_click`**, downstream **`generate_lead`** | `Book AI & Data Call` (`/contact?service=ai-labs`) / `Explore Partnerships` (`/contact?enquiry=partnership`) | Direct email `outreach@bendingwaters.africa` | Brand & Ecosystem |
| **Portfolio & Case Studies (`/work`, `/work/[slug]`)** | Validate execution calibre & convert evaluators | Case-study-assisted `generate_lead` rate | `case_study_view` depth, related-service CTR | `case_study_view`, `cta_click`, **`whatsapp_click`** | `Discuss a Similar Project` → `/contact?service=[discipline]` | Navigate to matched `/services/[slug]` or Next Work | Portfolio & Proof |
| **Insights & Blog Articles (`/blog`, `/blog/category/[slug]`, `/blog/[slug]`)** | Organic discovery, topical authority & mid-funnel nurturing | Organic clicks (GSC), `article_engagement` (`50%`/`90%` + ≥30s), **Blog-to-Pillar CTR (`destination_path='/real-estate-marketing'`)** | Blog-assisted `generate_lead`, optional `newsletter_signup` | `article_engagement`, `cta_click`, **`whatsapp_click`**, **`newsletter_signup`** *(if enabled)* | Click contextual pillar/service bridge (`/real-estate-marketing`, `/services`) or Closing CTA | Optional newsletter opt-in, related article reading | **SEO & Blog Performance + Real Estate Cluster Panel** |
| **About & Careers (`/about`, `/careers`)** | Corporate trust & talent acquisition | Trust-assisted `/work` & `/contact` progression *(Careers: application clicks excluded from commercial leads!)* | Engaged sessions, return visits | `cta_click`, **`email_click`** *(separate non-sales event for careers applications)* | `Book a Consultation` / `Explore Partnerships` (`/contact`) | Inspect `/work` & `/ecosystem` | Brand & Corporate Credibility |
| **Contact (`/contact`)** | Final macro lead capture | **Confirmed `generate_lead` submissions (`200 OK`)** & `form_start → generate_lead` conversion rate | `whatsapp_click`, `email_click`, `phone_click`, `consultation_request`, form error rate | `form_start`, `form_submit`, **`generate_lead`**, **`consultation_request`**, **`whatsapp_click`**, **`email_click`**, **`phone_click`** | Submit Enquiry Form (`generate_lead`) | WhatsApp Business, direct email, phone, optional calendar booking | Executive Overview & Lead Funnel |

### GA4 Key Events Governance Summary
- **Confirmed Macro Key Events**: `generate_lead`, `consultation_request`.
- **Micro-Conversion / Direct Channel Key Events** *(reported distinctly from confirmed forms & CRM SQLs)*: `whatsapp_click`, `email_click`, `phone_click`, `newsletter_signup` *(if active)*.
- **Diagnostic / Engagement Events (NOT Key Events)**: `form_start`, `form_submit`, `cta_click`, `case_study_view`, `article_engagement`.
- **Strict Privacy Rule**: Zero names, emails, phone numbers, company names, or free-text enquiry strings may ever appear in GA4 parameters, `dataLayer`, or query strings.
