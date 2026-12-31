# Content Management & Entity Relationship Model — Bending Waters Africa

- **Phase**: Phase 07 — SEO-Driven Information Architecture and Website Structure
- **Date**: `2026-12-30`
- **Status**: **PROPOSED CMS-AGNOSTIC CONTENT MODEL — AWAITING PROJECT OWNER APPROVAL**
- **Scope Boundary**: Defines logical content entities, fields, validation gates, editorial ownership, and relationships independent of any CMS vendor (whether upgrading the existing Sanity project `i41qhcmr` or another approved store later). **Do NOT install a CMS or write production database/Sanity schemas during Phase 07.**
- **Baseline Integration**: Incorporates 100% of Phase 04's [blog-cms-seo-requirements.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/seo/blog-cms-seo-requirements.md) safeguards preventing `/blog/undefined`, uppercase slugs, missing metadata, missing alt text, and accidental draft indexing.

---

## 1. Logical Content Relationship Diagram

```mermaid
erDiagram
    COMPANY_SETTINGS ||--o{ BUSINESS_UNIT : "operates"
    COMPANY_SETTINGS ||--o{ TEAM_MEMBER : "employs"
    COMPANY_SETTINGS ||--o{ CALL_TO_ACTION : "defines global CTAs"

    BUSINESS_UNIT ||--o{ SERVICE : "delivers"
    BUSINESS_UNIT ||--o{ INDUSTRY_PILLAR : "powers"

    SERVICE }o--o{ CASE_STUDY : "demonstrated by"
    SERVICE }o--o{ ARTICLE : "supported by"
    SERVICE ||--|| SEO_METADATA : "has"

    INDUSTRY_PILLAR }o--o{ SERVICE : "packages"
    INDUSTRY_PILLAR }o--o{ CASE_STUDY : "evidenced by"
    INDUSTRY_PILLAR }o--o{ ARTICLE : "clusters"
    INDUSTRY_PILLAR ||--|| SEO_METADATA : "has"

    CASE_STUDY }o--o| TESTIMONIAL : "endorsed by (verified)"
    CASE_STUDY ||--o{ MEDIA_ASSET : "showcases"
    CASE_STUDY ||--|| SEO_METADATA : "has"

    ARTICLE }o--|| AUTHOR : "written by"
    ARTICLE }o--|| CATEGORY : "belongs to primary"
    ARTICLE }o--o{ ARTICLE : "related posts (non-self)"
    ARTICLE ||--o{ MEDIA_ASSET : "embeds"
    ARTICLE ||--|| SEO_METADATA : "has"

    AUTHOR }o--o| TEAM_MEMBER : "linked to"
    CATEGORY ||--|| SEO_METADATA : "has"
```

---

## 2. Shared Embedded Value Objects

### A. `SEO_METADATA` *(Embedded on every indexable entity)*
- **Required**: `seoTitle` (String, 45–60 chars warning), `metaDescription` (String, 130–160 chars), `noIndex` (Boolean, default `false`).
- **Optional**: `canonicalUrl` (Absolute HTTPS override; defaults to self-referencing canonical), `ogImage` (`MEDIA_ASSET`, `1200×630`; falls back to entity featured image or route OG template), `ogTitle` / `ogDescription` (optional overrides), `primaryKeyword` *(Editorial planning only — NEVER rendered as `<meta name="keywords">`)*, `supportingKeywords` *(String[], Editorial only)*, `searchIntent` *(Enum: `informational | commercial | transactional | navigational`, Editorial only)*.

### B. `MEDIA_ASSET` *(Reusable media record enforcing performance & WCAG 2.2 AA)*
- **Required**: `assetUrl` / reference, `altText` (Non-empty descriptive string unless `isDecorative === true`), `width` (Integer), `height` (Integer), `aspectRatio` (`16:9 | 4:3 | 4:5 | 1:1`), `sourceProvenance` *(Enum: `company_owned | client_approved | licensed_editorial` — prevents unverified stock/NP Digital leakage!)*.
- **Optional**: `caption`, `credit`, `focalPoint`, `posterImage` (mandatory for video assets), `captionsVttUrl` & `transcript` (mandatory for spoken video assets).
- **Validation**: Reject upload/publish if `altText` is empty when `isDecorative === false`; flag warning if source raster exceeds sensible aspect limits (preventing `2880×24682` scroll dumps).

### C. `CALL_TO_ACTION` *(Reusable structured CTA block)*
- **Required**: `label` (String), `href` (Validated internal route or verified external `https://` / `mailto:` / `tel:`), `variant` (`primary_orange | primary_black | secondary_outline | inline_link`), `analyticsEvent` (`cta_click | whatsapp_click | email_click | phone_click | consultation_request`), `serviceContext` (`general | real_estate_marketing | brand_strategy | web_development | seo_ai_search | performance_marketing | ai_labs | smb | startups | enterprise | partnership`).
- **Optional**: `subcopy`, `ctaLocation`.

---

## 3. Core Content Entity Specifications

| Entity | Required Fields | Optional Fields | Relationships | Validation & Publishing Rules | Editorial Ownership *(Where Known)* |
| --- | --- | --- | --- | --- | --- |
| **`COMPANY_SETTINGS`** *(Singleton)* | `canonicalBrandName`, `tagline`, `zebraPhilosophy`, `headquartersAddress`, `primaryEmail`, `responseSla`, `threeStageFramework[]` (`01 Foundation`, `02 Process`, `03 Flight`), `verifiedSocialLinks[]`, `legalLinks[]` | `whatsappUrl`, `officialPhone`, `calendarBookingUrl`, `verifiedMetrics[]` *(requires leadership sign-off flag)* | Global singleton read by Layout, Footer, Contact, `Organization` JSON-LD | Block `href="#"` placeholders; strictly disallow unverified metrics unless `verifiedByLeadership === true`. | Executive Leadership / Brand Lead |
| **`BUSINESS_UNIT`** | `unitNumber` (`01`–`05`), `officialName`, `slug` (`^[a-z0-9-]+$`), `shortRole`, `summary`, `verifiedCapabilities[]`, `status` (`anchored_on_ecosystem | standalone_live`), `destinationHref` | `detailedNarrative`, `verifiedTools[]` *(e.g. AudienceGPT once confirmed)*, `externalUrl`, `featuredImage`, `seo` *(required when `standalone_live`)* | Has many `SERVICE`, relates to `INDUSTRY_PILLAR` & `ARTICLE` | Do not allow `standalone_live` unless `detailedNarrative` ≥ 600 words and `seo` complete. | Executive Leadership / Unit Heads |
| **`SERVICE`** | `name`, `slug`, `indexNumber`, `shortDescription`, `targetAudiences[]`, `painPoints[]`, `deliverables[]`, `methodologySteps[]`, `status` (`grouped_on_hub | standalone_live`), `seo` | `faqs[]`, `featuredImage`, `iconId`, `primaryCta` | Belongs to `BUSINESS_UNIT`; links to `CASE_STUDY[]`, `ARTICLE[]`, `INDUSTRY_PILLAR[]` | Unique lowercase kebab-case slug; prevent duplicate primary search intent across sibling services. | Marketing Collective Lead / SEO Lead |
| **`AUDIENCE_SOLUTION`** *(`/smb`, `/startups`, `/enterprise`)* | `stageName`, `slug`, `headline`, `valueProposition`, `bottlenecks[]`, `capabilityStack[5]`, `primaryCta`, `seo` | `specialisedModule` *(e.g., confirmed SME Registration)*, `faqs[]` | Links to `SERVICE[]`, `CASE_STUDY[]`, `ARTICLE[]` | Enforce unique non-duplicated capability titles (preventing 3× marquee DOM bloat). | Growth Strategy Lead |
| **`INDUSTRY_PILLAR`** *(`/real-estate-marketing`)* | `name`, `slug`, `b2bDisambiguationEyebrow`, `h1Headline`, `valueProposition`, `industryChallenges[]`, `verticalServices[6]`, `targetSegments[]`, `methodologySteps[3]`, `proofMode` (`verified_vertical | cross_sector_fallback`), `faqs[5]`, `seo` | `verticalHeroImage`, `galleryImages[]`, `customConsultationFormConfig` | Links to `SERVICE[]`, `CASE_STUDY[]`, `ARTICLE[]` (Clusters A–E), `BUSINESS_UNIT` (`BW Labs`) | Mandatory non-empty `faqs[]` matching `FAQPage` JSON-LD; `verified_vertical` blocked unless ≥ 1 real estate `CASE_STUDY` is published. | Real Estate Vertical Lead / SEO Lead |
| **`CASE_STUDY`** *(Projects / Portfolio)* | `clientName`, `projectTitle`, `slug`, `sector`, `disciplines[]` *(enum: `Brand & Identity | Web & Digital | SEO & Growth | Real Estate`)*, `market`, `heroImage`, `briefAndChallenge`, `strategicApproach[]`, `deliverables[]`, `seo`, `status` | `galleryMedia[]`, `verifiedOutcomes[]` *(gated by `clientCleared === true`)*, `qualitativeImpactSummary`, `liveUrl`, `isFeaturedOnHomepage`, `isRealEstateCase` | Links to `SERVICE[]`, `AUDIENCE_SOLUTION[]`, optional `TESTIMONIAL` | Enforce unique lowercase slug; block publishing if `heroImage` height/width ratio > 3:1 (prevents vertical scroll dumps!); check spell-check guard against known errors. | Creative Director / Delivery Lead |
| **`ARTICLE`** *(Blog / Insights)* | `title` (≤ 100 chars), `slug` (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), `excerpt`, `author`, `primaryCategory`, `publishedAt`, `featuredImage` *(with mandatory `altText`)*, `body` *(Rich Text: `H2`–`H4` only — no `H1`)*, `seo`, `status` (`draft | in_review | scheduled | published | archived`) | `updatedAt`, `readingTimeOverride`, `tags[]` *(internal only)*, `clusterId` (`cluster_a..e | general`), `tableOfContentsEnabled`, `relatedArticles[]` *(auto-excludes self)*, `relatedCommercialPath`, `editorialReviewed`, `reviewer` | Belongs to `AUTHOR` & `CATEGORY`; links to `SERVICE[]`, `INDUSTRY_PILLAR`, `CASE_STUDY[]`, sibling `ARTICLE[]` | **Hard publish block** if `slug`, `seoTitle`, `metaDescription`, `author`, `publishedAt`, `primaryCategory`, or `featuredImageAlt` is missing. Only `status === "published"` and `publishedAt <= now` appear publicly or in `sitemap.xml`. | Editorial Lead / SEO Lead |
| **`CATEGORY`** *(Blog Taxonomy)* | `name`, `slug`, `introDescription` (120–160 words), `commercialBannerTarget`, `seo` | `displayOrder` | Has many `ARTICLE` | **Automated Index Gate**: Emits `noindex, follow` and excludes from `sitemap.xml` if `publishedArticleCount < 3`. | Editorial Lead / SEO Lead |
| **`AUTHOR`** | `fullName`, `slug`, `role`, `shortBio`, `isEditorialTeamFallback` (Boolean) | `headshot` (`1:1` `MEDIA_ASSET`), `verifiedSameAsUrls[]` (LinkedIn/X), `expertiseTopics[]`, `enableProfilePage` (Boolean — P3) | Authored many `ARTICLE`; optional link to `TEAM_MEMBER` | Zero fabricated fictional author personas; use `Bending Waters Strategy Team` (`Organization`) until verified individual contributors are onboarded. | Editorial Lead |
| **`TEAM_MEMBER`** | `fullName`, `role`, `location`, `isLeadership` (Boolean), `isPublished` (Boolean) | `bio`, `portrait` (`MEDIA_ASSET` verified authentic), `linkedInUrl` | Optional link to `AUTHOR` | Strictly `sourceProvenance === "company_owned"` for portraits — never stock images presented as staff. | HR / Leadership |
| **`TESTIMONIAL`** | `quote`, `authorName`, `authorRole`, `companyName`, `clientPermissionCleared` (Boolean) | `authorPhoto`, `relatedCaseStudy`, `relatedVertical` | Optional link to `CASE_STUDY` or `INDUSTRY_PILLAR` | **Hard publish block** unless `clientPermissionCleared === true`. Zero fabricated testimonials. | Account Lead / Leadership |
| **`LEGAL_DOCUMENT`** | `title`, `slug` (`privacy-policy | terms-of-use | cookie-policy`), `effectiveDate`, `lastReviewedAt`, `body`, `seo` | `summaryHighlights[]` | Referenced globally from Footer & Form Consent checkboxes | Must be approved by company/legal counsel before production launch. | Legal / Executive Leadership |

---

## 4. Publishing Workflow & Caching Compatibility
- **Static & Cached Publishing**: All entities above are read server-side via Next.js 16 cached data functions (`"use cache"` + `cacheLife` + `cacheTag('blog')`, `cacheTag('work')`, `cacheTag('site-settings')`), enabling instant static HTML delivery and on-demand webhook revalidation whenever content is published—eliminating the existing site's `Cache-Control: private, no-cache, no-store` blog SSR overhead.
- **Draft & Preview Safety**: Preview routes must never enter public caches and must always transmit `X-Robots-Tag: noindex, nofollow`.
