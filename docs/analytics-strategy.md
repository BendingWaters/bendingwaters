# Analytics & Measurement Strategy — Bending Waters Africa

## 1. Measurement Purpose

The existing website lacks sufficient tracking to measure organic search performance, blog engagement, and business lead conversions. The redesigned site must be architected for clean, reliable, privacy-respecting analytics from launch onward.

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

When instrumentation is implemented in a future approved phase:
- **Consistent Naming**: Use clear, lowercase `snake_case` GA4-compatible event names (e.g., `cta_click`, `whatsapp_click`, `email_click`, `contact_form_submit`, `consultation_request`, `newsletter_signup`, `article_scroll_depth`, `business_unit_select`) with clean, non-PII contextual parameters (such as `page_path`, `cta_location`, `service_category`, `link_label`).
- **No Duplicate Firing**: Enforce a single source of truth for each event (either GTM trigger or typed client analytics helper, never both firing the same event twice).
- **Performance Discipline**: Load third-party analytics scripts asynchronously using `next/script` with non-blocking strategies so tags never regress LCP or INP.
- **No PII Leakage**: Never send personally identifiable information (names, email addresses, phone numbers, free-text message bodies) in GA4 event parameters or URLs.

## 5. Conversion Tracking Architecture

- Mark high-intent business actions (`contact_form_submit`, `consultation_request`, `whatsapp_click`, `email_click`, and dedicated `/real-estate-marketing` enquiry submissions) as GA4 Key Events / Conversions.
- Preserve attribution context (landing page, referrer/UTM parameters, page section) so the team can verify which SEO pages and blog clusters drive real estate and corporate enquiries.
- Validate all conversion triggers in GTM Preview / GA4 DebugView before production release.

## 6. Privacy, Consent & Security

- Respect applicable privacy and consent requirements (consent gating for analytics cookies/tags where required, clear privacy policy disclosure).
- Store public measurement IDs in environment variables (e.g., `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_GTM_ID`) documented in `.env.example` when integration begins — never commit secrets or private credentials, and keep `.env*` gitignored.

## 7. Reporting Requirements

Configure Looker Studio dashboards (once live GA4 + GSC data flows) covering:
1. **Executive Overview**: Total & organic sessions, conversion volume, conversion rate, and top lead sources.
2. **SEO & Blog Performance**: GSC impressions/clicks/CTR/positions, indexed page health, top-performing and underperforming blog articles.
3. **Real Estate Marketing Growth**: `/real-estate-marketing` and cluster traffic, target keyword visibility, CTA engagement, and enquiry conversions.
