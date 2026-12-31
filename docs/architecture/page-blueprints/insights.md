# Page Blueprint — Insights & Blog Architecture (`/blog`, `/blog/category/[slug]`, `/blog/page/[page]`)

- **Page IDs**: `PG-25` (`/blog`), `PG-26` (`/blog/page/[page]`), `PG-27`–`PG-30` (`/blog/category/[slug]`)
- **Existing URL**: `https://www.bendingwaters.africa/blog` (`200 OK`) — **Retained as Canonical URL** *(UI label: `Insights` / `Insights & Playbooks`)*
- **Priority**: **Priority 1 — Launch-Critical** | **Status**: Proposed — Awaiting Approval
- **Approved Creative Reference**: **WAAW Design** (editorial magazine spread on crisp White `#FFFFFF` with Black `#000000` ink, `#F5F5F5` insets, and Brand Orange `#FF5722` / AA `#C43C0E` accents).

---

## 1. Critical URL Retention Decision: Why Retain `/blog` Instead of Migrating to `/insights` (Section 19)
Evaluating against all 7 required criteria:
1. **Existing Search Performance**: Unavailable without GSC exports — changing 12+ live article URLs blindly risks losing unmeasured rankings and impressions.
2. **Backlinks**: Unknown without Ahrefs/GSC Links — preserving `/blog/[slug]` protects 100% of any existing external links with zero redirect decay.
3. **Indexing Status**: All 12 live posts are technically indexable at `/blog/[slug]`; migrating to `/insights/[slug]` forces full re-crawl/re-canonicalisation of the entire blog corpus solely for aesthetic branding.
4. **URL Equity**: Retaining `/blog` while permanently redirecting broken legacy `/news` → `/blog` and uppercase `/blog/what-is-digital-PR` → `/blog/what-is-digital-pr` consolidates all equity cleanly onto one stable path.
5. **Migration Risk**: Lowest possible migration risk.
6. **User Experience**: Users seamlessly understand `/blog` URLs paired with an elevated **`Insights`** navigation label.
7. **Maintainability**: Clean single namespace (`/blog`, `/blog/[slug]`, `/blog/category/[slug]`, `/blog/page/[page]`).

**Decision**: **Retain `/blog` permanently** as the canonical URL prefix. Do **not** migrate articles to `/insights`.

---

## 2. Category Taxonomy & Thin-Archive Indexing Controls

Replaces the live site's broken `10` `/news?tag=...` `404` links and single flat `Foundations` bucket with **4 purposeful categories** governed by an automated **≥ 3 published articles indexing threshold**:

| Category Name | Proposed URL | Assigned Launch & Planned Articles | Indexing & Sitemap Rule |
| --- | --- | --- | --- |
| **Real Estate Marketing** *(Priority Cluster Hub)* | `/blog/category/real-estate-marketing` | 5 Launch Wave articles (Days 1–90) + 6 Expansion Wave articles (Months 4–6) = **11 planned** | **`index, follow` + In Sitemap** once ≥ 3 Launch Wave articles publish (`noindex, follow` if < 3 on Day 1). |
| **Digital Marketing & Growth** | `/blog/category/digital-marketing` | `what-is-performance-marketing`, `what-is-cro`, `what-is-a-sales-funnel`, `what-is-email-marketing`, `what-is-a-marketing-strategy`, `what-is-a-target-audience`, `what-is-a-content-calendar`, + recovered `what-is-organic-social-media-vs-paid-social-media` = **7–8 at launch** | **`index, follow` + In Sitemap** from Day 1. |
| **Brand Strategy & Identity** | `/blog/category/branding` | `what-is-a-mood-board`, `what-is-a-tagline`, `what-is-a-brand-story` = **3 at launch** *(+ future property branding cross-links)* | **`index, follow` + In Sitemap** from Day 1. |
| **SEO & AI Search** | `/blog/category/seo-and-ai-search` | `what-is-ai-search-optimization`, `what-is-digital-pr` = **2 at launch** *(grows to 3+ with upcoming SEO/AEO posts)* | **`noindex, follow` (Excluded from Sitemap)** at Day 1; **auto-promotes to `index, follow` + Sitemap** when `publishedCount >= 3`. |

### Tag, Pagination & Author Archive Governance
- **Tags**: Strictly internal CMS taxonomy for dynamic related-article matching — **zero public `/blog/tag/[slug]` routes**.
- **Pagination (`/blog/page/[page]`)**: Replaces the live site's invisible `opacity-0` client-side `Load More` button with `12` articles per page via crawlable `<Link href="/blog/page/2">` pagination (`page=1` permanently redirects `308` to `/blog`; pages `≥ 2` emit self-canonical + `index, follow`, excluded from `sitemap.xml`).
- **Author Archives (`/authors/[slug]`)**: Deferred to **Priority 3** (`PG-42`) until ≥ 2 real named Bending Waters contributors each have ≥ 3 published articles — preventing 0-post or 1-post thin author archives.

---

## 3. Insights Hub Page Architecture (`/blog`)

| # | Section | Surface | Content, Visual & SEO Specification |
| :---: | --- | --- | --- |
| **01** | **Editorial Masthead & Crawlable Category Bar** | Crisp White (`#FFFFFF`) | `Montserrat 600` kicker (`INSIGHTS & PLAYBOOKS`) · Black `Belleza` `<h1>` (*Insights & playbooks for building enduring African brands.*) · `1px` `#E5E5E5` divider · Horizontal crawlable `<Link>` bar: `All Insights` (`/blog`), **`Real Estate Marketing`** (`/blog/category/real-estate-marketing`), `Digital Marketing & Growth`, `Brand Strategy`, `SEO & AI Search`. |
| **02** | **Featured Lead Spread** | White (`#FFFFFF`) | WAAW asymmetric `1.3fr : 1fr` spread highlighting the flagship piece (e.g., *How to Market Real Estate Properties in Nigeria* once published, or *What Is AI Search Optimization?* at Day 1): `16:9` `priority` editorial photo, `#C43C0E` category label, `Belleza` `<h2>`, concise deck, verified author + read time, `Read Article →`. |
| **03** | **Latest Insights Archive Grid** | White (`#FFFFFF`) | Hairline-separated 2- or 3-column editorial publication grid (`12` posts/page; fixed `16:9` thumbnails, zero drop-shadow card walls, zero broken `/blog/undefined` links!). |
| **04** | **Mid-Index Real Estate Pillar Banner** | Framed Black (`#000000`) Inset | High-contrast WAAW banner with Brand Orange `#FF5722` eyebrow (`REAL ESTATE MARKETING PRACTICE`) routing property developers directly from editorial reading to **`/real-estate-marketing`**. |
| **05** | **Crawlable Numbered Pagination** | White (`#FFFFFF`) | Semantic `<nav aria-label="Pagination">` with `<Link>` previous/numbered/next controls (`/blog`, `/blog/page/2`, etc.). |
| **06** | **Editorial Conversion / Optional Newsletter Strip** | Soft Neutral (`#F5F5F5`) / Black close | Clean consultation CTA (`/contact`) + optional `BW Media` newsletter opt-in module *(enabled ONLY if newsletter automation is confirmed — mapped to `newsletter_signup`)*. |

---

## 4. Category Hub Architecture (`/blog/category/[slug]`)
Reuses Sections 01, 03, 05, and 06 with:
- Breadcrumb: `Home / Insights / [Category Name]` (`BreadcrumbList` JSON-LD).
- Unique category `<h1>` + **120–160 word unique editorial introduction** explaining the topic's commercial relevance (never bare empty link lists!).
- Category-matched commercial banner (e.g., `/blog/category/real-estate-marketing` features a prominent banner to `/real-estate-marketing`; `/blog/category/branding` links to `/services/brand-strategy`; `/blog/category/digital-marketing` links to `/services/performance-marketing` & `/services`).
- Dedicated `SEO Title`, `Meta Description`, and self-referencing canonical URL per category.
