# Page Blueprint — Long-Form Article Detail Template (`/blog/[slug]`)

- **Page IDs**: `PG-31A`–`PG-31M` (12 Live + 1 Recovered Migrated Articles) · `PG-32A`–`PG-32E` (5 Launch Wave RE Cluster Guides) · `PG-33A`–`PG-33F` (6 Expansion Wave RE Cluster Guides)
- **Priority**: **Priority 1 — Launch-Critical** | **Indexing**: `index, follow` *(per-article `noIndex` CMS override supported)* | **Status**: Proposed — Awaiting Approval
- **Approved Creative Reference**: **WAAW Design** editorial monograph readability on pure **White (`#FFFFFF`)** with **Black (`#000000`/`#0A0A0A`)** primary ink, **Soft Neutral (`#F5F5F5`)** callouts, **Dark Charcoal (`#141414`)** closing CTA, and **Brand Orange (`#FF5722` / Functional Deep Orange `#C43C0E` `5.25:1` AA on White)**.

---

## 1. Critical Defects Permanently Eliminated by This Blueprint
1. Fixes broken `/news` breadcrumb & `10` broken `/news?tag=...` sidebar `404` links on every live post.
2. Fixes missing `<meta name="description">`, `<link rel="canonical">`, `BlogPosting` JSON-LD, and homepage-overwritten Open Graph tags.
3. Fixes uncached dynamic SSR (`Cache-Control: private, no-cache, no-store`) via Next.js 16 static prerendering / `"use cache"` + `cacheLife` + `cacheTag`.
4. Fixes zero author attribution (adds real verified author byline, bio card & `Person` JSON-LD).
5. Fixes hardcoded identical self-linking `"More Stories"` block (replaces with dynamic category/cluster-matched related articles explicitly excluding current slug).
6. Fixes `"0 Comment s"` and `"Latest News more Information"` broken UI copy *(removes dead 0-comment form completely to protect speed, moderation overhead, and editorial poise)*.
7. Fixes zero commercial conversion paths (adds contextual pillar/service bridges & clean end-of-article CTA).

---

## 2. Complete Article Page Blueprint (Prompt Section 20)

### Top Header & Metadata Zone (Pure White `#FFFFFF`)
1. **Breadcrumb Navigation**: `Home (/) / Insights (/blog) / [Primary Category] (/blog/category/[slug]) / [Article Title]` (`BreadcrumbList` JSON-LD).
2. **Article Category Kicker**: `Montserrat 600` uppercase tracked (`#C43C0E`, `5.25:1` AA) linking to `/blog/category/[slug]`.
3. **Article `<h1>`**: `Belleza 400`, Black `#000000`, `text-wrap: balance`, visible at `opacity: 1` in SSR HTML.
4. **Supporting Introduction / Deck**: Concise 1–2 sentence `Inter 400` summary (`#525252`, `≤ 56ch`).
5. **E-E-A-T Byline Metadata Strip** (`1px` `#E5E5E5` top/bottom hairlines):
   - Verified Author Avatar (`1:1`) + **Author Name & Role** *(fallback: `Bending Waters Strategy Team` until individual bios are supplied — zero fake personas)*
   - **Published Date** (`<time dateTime="...">`) + **Last Updated Date** *(rendered whenever `updatedAt > publishedAt`)*
   - **Estimated Reading Time** *(computed accurately at build/cache time from word count ÷ 220 wpm — never hardcoded)*
   - **Quiet Share Actions**: Copy link, LinkedIn, X, WhatsApp share buttons (accessible `<button>`/`<a>`, zero bloated third-party share widgets!).
6. **Featured Hero Image**: Full-column `16:9` (`next/image`, `priority`, `< 160 KB` WebP/AVIF, explicit aspect ratio `CLS = 0`, mandatory descriptive `alt` text + optional editorial caption).

### Main Reading Layout — Asymmetric Desktop Grid (`≥ 1024px`: `240px–260px` Sticky Left Rail + `65ch–70ch` Reading Column)
- **Sticky Left Rail (Desktop) / Collapsible Native Top Disclosure (`< 1024px`)**:
  - **Table of Contents (`In This Article`)**: Auto-generated cleanly from SSR `H2` headings *(rendered whenever an article has ≥ 3 `H2` sections)* with subtle `2px` **Brand Orange (`#FF5722`)** active section bar.
  - **Reading Progress Hairline**: Subtle `2px` Brand Orange top hairline (`transform: scaleX(...)` only, disabled under reduced motion).
  - **Quiet Contextual Pillar Card (Desktop Rail)**: Compact `#F5F5F5` card linking to the article's matched commercial hub (e.g., **Real Estate Marketing `/real-estate-marketing`** on all Real Estate cluster posts, or matched `/services/[slug]` on foundational guides).
- **Article Body Column (Strict `65ch–70ch` Optimal Reading Measure)**:
  - **Body Prose**: **`Inter 400`**, `17px–18px` desktop / `16px–17px` mobile, `1.68–1.75` line-height, `#0A0A0A`/`#262626` ink on `#FFFFFF` (`19.80:1`), `text-wrap: pretty`.
  - **Semantic Heading Hierarchy**: Strictly **`Belleza 400` for `<h2>`** and **`Montserrat 600` for `<h3>` / `<h4>`** — rich-text schema blocks `<h1>` inside article body!
  - **Rich Editorial Components Supported**:
    - Inline images with explicit aspect ratios, mandatory descriptive `alt`, and `Inter` `#6B6B6B` captions.
    - Editorial pull-quotes (`2px` Brand Orange `#FF5722` left rule + `Belleza` text).
    - **Key Takeaway / Framework Callout Boxes** (`#F5F5F5` subtle inset).
    - Accessible ordered/unordered lists & responsive comparison tables (wrapped in `overflow-x-auto` container with accessible `<caption>` and `<th scope="col">` for `360px` mobile safety).
    - Supporting references / cited sources block when referencing market data.
    - **Mid-Article Contextual Bridge (`~50%` scroll)**: Quiet `#F5F5F5` editorial callout linking naturally to `/real-estate-marketing` or matching service page (zero intrusive modal popups!).
  - **Zero-Motion Prose Rule**: **Zero scroll-triggered animations on body paragraphs, lists, or headings inside the article body.** Strictly Level 1 CSS link hover & ToC active tracking.

### Post-Article Authority, Internal Linking & Conversion Footer
1. **Verified Author Profile Card (`#F5F5F5` inset)**: `1:1` headshot, Name, Role, 2-sentence verified bio, optional verified LinkedIn/X link *(links to `/authors/[slug]` once P3 author pages activate)*.
2. **Related Commercial Services / Proof Strip**: 1–2 matched links to relevant commercial service pages or `/real-estate-marketing` + optional matched `/work/[slug]` proof card (e.g., `Ama-Zuma` on branding posts, `Scott's Legal` on SEO posts).
3. **Contextual Conversion Band (Black `#0A0A0A` inset)**: Topic-tailored closing prompt (e.g., Real Estate Cluster articles close with *"Building a property lead engine in Nigeria?"* → Primary Brand Orange CTA `Book a Real Estate Growth Consultation` [`/real-estate-marketing#re-consultation`] + verified WhatsApp; General articles close with `/contact?service=[category]`).
4. **Dynamic Related Articles (3-Up Crisp Grid)**: Matches same category/cluster first, then complementary foundational posts, **strictly excluding the current article's slug**.

---

## 3. SEO, Structured Data, Accessibility & Analytics Specification
- **Metadata (`generateMetadata`)**: Unique `seoTitle` (45–60 chars), unique `metaDescription` (130–160 chars), self-referencing `alternates.canonical` (`/blog/[slug]` or validated override), `robots` (`index, follow` unless `noIndex: true`), `openGraph` (`type: "article"`, `publishedTime`, `modifiedTime`, `authors`, per-article `1200×630` `ogImage`), `twitter` card. **Never emit `<meta name="keywords">`.**
- **Structured Data (JSON-LD)**:
  - `BreadcrumbList` (`Home → Insights → Category → Article`)
  - `BlogPosting` / `Article` (`headline`, `description`, `image`, `datePublished`, `dateModified`, `author: Person` [or `Organization` fallback], `publisher: Organization`, `mainEntityOfPage`)
- **Analytics Events**:
  - `article_engagement` (`article_slug`, `article_category`, `cluster`, `scroll_milestone: '50' | '90'` combined with ≥ 30s engaged dwell — fires once per milestone)
  - `cta_click` (tracking inline pillar links, rail clicks, and end-of-article CTA to `/real-estate-marketing` or `/contact`)
  - `whatsapp_click` · `newsletter_signup` (if enabled)
- **Accessibility**: `lang="en"`, skip-to-content, clean `H1 → H2 → H3` outline, underlined `#C43C0E` inline prose links (`5.25:1`, never colour-only), keyboard-accessible ToC and share buttons, responsive scrollable tables.
