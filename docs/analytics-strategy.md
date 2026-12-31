# Analytics & Measurement Strategy — Bending Waters Africa

## 1. Measurement Purpose

The Phase 04 tracking audit (`2026-12-29`, see `docs/seo/analytics-measurement-plan.md`) verified that the existing website embeds **GA4** (`G-QHYSEQRHC7` via `@next/third-parties/google`) and **Meta Pixel** (`1405734561651026`, `PageView` only) in code, with **no active GTM container**, **no custom conversion events** in frontend bundles, and **no authenticated GSC/GA4 verification** available yet. The redesigned site must be architected for clean, reliable, privacy-respecting, conversion-accurate analytics from launch onward.

Do **not** install analytics scripts or invent tracking IDs, container IDs, verification tokens, or credentials until integration is explicitly approved and real property credentials are supplied.

## 2. Approved Analytics & Reporting Platforms

| Platform | Role in Stack |
| --- | --- |
| **Google Analytics 4 (GA4)** | Primary web analytics for traffic acquisition, page/article engagement, user journeys, and conversion events. |
| **Google Search Console (GSC)** | Organic search telemetry: queries, impressions, clicks, CTR, average positions, indexing status, sitemap health, and Core Web Vitals field reports. |
| **Google Tag Manager (GTM)** | Tag governance and event routing layer (where appropriate) to keep instrumentation maintainable and prevent duplicate script firing. |
| **Looker Studio** | Executive and marketing reporting dashboards combining GA4 and GSC data for ongoing SEO and lead-generation visibility. |

## 3. Core Measurement Areas

### Traffic Acquisition
- Organic search traffic (overall and segmented by landing page / blog / pillar pages).
- Referral traffic and direct traffic.
- Landing page entry performance and blog acquisition trends.

### SEO Performance (via GSC + GA4)
- Search impressions, clicks, click-through rate (CTR), and average positions.
- Indexed page counts, crawl/indexing anomalies, and XML sitemap coverage.
- Individual blog article discovery, traffic growth, and real estate marketing keyword visibility.

### Engagement
- Page engagement and blog article engagement (read time, engaged sessions).
- Scroll depth milestones on key service, pillar, and editorial pages.
- Primary and secondary CTA clicks.
- Business unit and case study engagement.

### Lead Conversions
- Contact form submissions (including source page and service interest context).
- WhatsApp click-to-chat interactions.
- Email (`mailto:`) link clicks.
- Consultation requests and real estate marketing enquiries.
- Newsletter subscriptions (if included in approved scope).
- Qualified lead attribution back to acquisition channel and landing page.

## 4. Event Tracking Standards

When instrumentation is implemented in a future approved phase (full schema & triggers in `docs/seo/analytics-measurement-plan.md`):
- **Consistent Naming (GA4 Recommended Where Applicable)**: Standardise on `generate_lead` (primary confirmed conversion), `form_start`, `form_submit`, `consultation_request`, `whatsapp_click`, `email_click`, `phone_click`, `cta_click`, `case_study_view`, `article_engagement`, and `newsletter_signup` with clean, non-PII parameters (`page_path`, `service_category`, `cta_location`, `form_id`, `lead_type`).
- **Lead Accuracy**: Only fire `generate_lead` upon confirmed server `200 OK` submission; never equate raw CTA or WhatsApp clicks with qualified leads (use CRM / sales qualification for true SQL tracking).
- **No Duplicate Firing**: Enforce a single source of truth for each event (either GTM trigger or typed client analytics helper, never both firing the same event twice).
- **Performance Discipline**: Load third-party analytics scripts asynchronously using `next/script` with non-blocking strategies so tags never regress LCP or INP.
- **No PII Leakage**: Never send personally identifiable information (names, email addresses, phone numbers, free-text message bodies) in GA4 event parameters or URLs.

## 5. Conversion Tracking Architecture

- Mark high-intent business actions (`generate_lead`, `consultation_request`, `whatsapp_click`, `email_click`, `phone_click`, and `newsletter_signup` where applicable) as GA4 Key Events, distinguishing macro lead submissions from micro-conversion click signals.
- Preserve attribution context (landing page, referrer/UTM parameters, `service_category` including `real_estate_marketing`) so the team can verify which SEO pages and blog clusters drive real estate and corporate enquiries.
- Validate all conversion triggers in GTM Preview / GA4 DebugView (including failed-submission negative tests) before production release.
- **Phase 07 Approved Conversion & Page-Level Measurement Architecture (`2026-12-30`)**: Complete page-by-page KPI and event mapping, CTA tier specifications, and detailed form schemas (`main_contact_enquiry` on `/contact` and embedded `real_estate_consultation` on `/real-estate-marketing#re-consultation`) are aligned to `docs/architecture/approved-architecture.md` and documented in `docs/architecture/conversion-architecture.md` *(analytics implementation & live WhatsApp/SLA channels remain gated in `docs/project-decisions.md`)*.

## 6. Privacy, Consent & Security

- Respect applicable privacy and consent requirements (consent gating for analytics cookies/tags where required, clear privacy policy disclosure).
- Store public measurement IDs in environment variables (e.g., `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID`) documented in `.env.example` when integration begins — never commit secrets or private credentials, and keep `.env*` gitignored.

## 7. Reporting Requirements

Configure Looker Studio dashboards (once live GA4 + GSC data flows) covering:
1. **Executive Overview**: Total & organic sessions, conversion volume, conversion rate, and top lead sources.
2. **SEO & Blog Performance**: GSC impressions/clicks/CTR/positions, indexed page health, top-performing and underperforming blog articles.
3. **Real Estate Marketing Growth**: `/real-estate-marketing` and cluster traffic, target keyword visibility, CTA engagement, and enquiry conversions.
