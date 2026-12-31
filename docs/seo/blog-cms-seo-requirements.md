# Blog CMS SEO Requirements — Bending Waters Africa

- **Specification Date**: 2026-12-29
- **Context**: The existing website already uses Sanity CMS (`i41qhcmr`), yet lacks editorial SEO validation—resulting in `/blog/undefined` (missing slug), `0/12` meta descriptions, zero author attribution, identical publication dates, single `Foundations` category, broken `/news?tag=...` tags, and zero contextual internal links.
- **Scope Boundary**: These requirements are **CMS-agnostic** and govern whatever CMS/content layer is approved in a later phase (whether upgrading the existing Sanity schema or adopting another approved store). **Do not select or implement a CMS during Phase 04.**

---

## 1. Required Editorial & SEO Data Schema (Per Article)

| Field | Required? | Type / Format | SEO & Editorial Purpose |
| --- | --- | --- | --- |
| **Article Title (`title`)** | Required | String (≤ 100 chars) | Visible `<h1>` headline on the article page and card title. |
| **Slug (`slug`)** | Required (Unique) | Lowercase kebab-case (`^[a-z0-9]+(?:-[a-z0-9]+)*$`) | Canonical URL path (`/blog/[slug]`). Eliminates `/blog/undefined` and uppercase `/blog/what-is-digital-PR` defects. |
| **SEO Title (`seoTitle`)** | Required | String (recommended 45–60 chars; falls back to `title` with validation warning if > 60) | Overrides `<title>` and `og:title` cleanly without SERP truncation. |
| **Meta Description (`metaDescription`)** | Required | String (130–160 chars) | Populates `<meta name="description">` and `og:description`. |
| **Primary Target Keyword (`primaryKeyword`)** | Required *(Editorial Planning Only)* | String | Internal editorial planning & anti-cannibalisation field. **NEVER render as `<meta name="keywords">`.** |
| **Supporting Keywords (`supportingKeywords`)** | Optional *(Editorial Planning Only)* | String[] | Internal semantic coverage checklist. **NEVER render as `<meta name="keywords">`.** |
| **Search Intent (`searchIntent`)** | Required *(Editorial Planning Only)* | Enum (`informational`, `commercial`, `transactional`, `navigational`) | Prevents writing two articles targeting the same commercial or informational intent. |
| **Author (`author`)** | Required | Reference → `Author` (`name`, `role`, `bio`, `photo`, optional verified `sameAs` LinkedIn/X) | Visible byline, E-E-A-T authority, and `BlogPosting.author` (`Person`) JSON-LD. |
| **Publication Date (`publishedAt`)** | Required | ISO-8601 DateTime | Visible publication date + `datePublished` JSON-LD. |
| **Updated Date (`updatedAt`)** | Optional / Auto-tracked | ISO-8601 DateTime | Visible "Last updated" indicator for meaningful content refreshes + `dateModified` JSON-LD. |
| **Primary Category (`category`)** | Required | Reference → `Category` (`name`, `slug`, `description`, `seoTitle`, `metaDescription`) | Drives clean `/blog/category/[slug]` topical hubs (e.g., Real Estate Marketing, Digital Marketing, Branding, SEO & AI Search, Business Growth) rather than one flat `Foundations` bucket. |
| **Tags (`tags`)** | Optional | Reference[] → `Tag` | Internal filtering/related-post matching; tag archives default to `noindex, follow` unless explicitly curated with sufficient depth (prevents thin/empty tag pages like `/news?tag=`). |
| **Featured Image (`featuredImage`)** | Required | Image asset (min `1200×630` / 16:9 WebP/PNG) | Article hero image & card thumbnail. |
| **Image Alternative Text (`featuredImageAlt`)** | Required | Non-empty descriptive String | Accessibility (WCAG 2.2 AA) & Image SEO; publication blocked if empty. |
| **Social Sharing Image (`ogImage`)** | Optional | Image asset (`1200×630`; falls back to `featuredImage`) | Ensures every shared article displays its own rich social card rather than the generic sitewide `/opengraph-image`. |
| **Article Content (`body`)** | Required | Structured Portable Text / Rich Text (enforcing `H2`–`H4` only — no duplicate `H1` inside body!) | Main crawlable editorial content with inline callouts, tables, and verified images with mandatory alt text. |
| **Related Articles (`relatedPosts`)** | Optional (with automatic category fallback) | Reference[] (max 3–4, auto-excluding self) | Prevents self-linking and hardcoded identical "More Stories" lists. |
| **Related Pillar / Service Links (`relatedServices`)** | Recommended | Reference[] to `/real-estate-marketing` or service pages | Powers structured contextual CTAs & hub-and-spoke internal linking. |
| **Canonical URL Override (`canonicalUrl`)** | Optional | Absolute HTTPS URL (defaults to self-referencing canonical `/blog/[slug]`) | Supports legitimate cross-posting/syndication canonicals without breaking self-canonicals. |
| **Indexing Controls (`noIndex`)** | Required (default `false`) | Boolean | Controls `<meta name="robots" content="noindex, follow">` and excludes `noIndex: true` posts from `app/sitemap.ts`. |
| **Publication Status (`status`)** | Required | Enum (`draft`, `in_review`, `scheduled`, `published`, `archived`) | Prevents accidental draft indexing or premature live URLs. |
| **Editorial Review Status (`editorialReviewed`)** | Recommended | Boolean + `reviewer` / `reviewedAt` | Governance gate verifying factual accuracy, zero fabricated claims, and internal link integrity before publish. |

---

## 2. Mandatory SEO & Publishing Safeguards

1. **Duplicate & Missing Slug Prevention**: Enforce unique, non-empty lowercase kebab-case slug validation at the CMS schema layer and build-time `generateStaticParams` guard—making `/blog/undefined` impossible.
2. **Required Metadata Validation**: Block publication (or flag hard validation errors) if `title`, `slug`, `seoTitle`, `metaDescription`, `author`, `publishedAt`, `category`, `featuredImage`, or `featuredImageAlt` is empty.
3. **Zero Obsolete `<meta name="keywords">`**: Keep `primaryKeyword` and `supportingKeywords` strictly as CMS/editorial governance fields; never output them into HTML `<head>`.
4. **Accidental Draft Indexing Protection**: Only `status === "published"` and `publishedAt <= now` articles are returned by public frontend queries and `app/sitemap.ts`. Preview/draft routes must always send `X-Robots-Tag: noindex, nofollow`.
5. **Broken Internal Link Prevention**: Prefer CMS document references (or validated internal route slugs) for related posts, pillars, and service links; run automated link validation in CI/build checks.
6. **Self-Referencing Canonical Enforcement**: Automatically generate absolute self-canonicals (`${SITE_URL}/blog/${slug}`) unless a validated `canonicalUrl` override is supplied.
7. **Thin Archive Protection**: Only index `/blog` and curated `/blog/category/[slug]` pages with ≥ 3 published articles and unique introductory descriptions; keep sparse tag or query-filtered views `noindex, follow` (and excluded from `sitemap.xml`).
8. **Heading Discipline**: Restrict rich-text editors to `H2`, `H3`, and `H4` so the article `<h1>` remains unique on every page.
