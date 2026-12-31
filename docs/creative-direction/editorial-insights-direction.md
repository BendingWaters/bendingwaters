# Blog & Editorial Insights Art Direction (`/blog`) — Bending Waters Africa *(Approved Direction)*

- **Phase**: Phase 06 — Creative Direction and Art Direction (Final Approval Update)
- **Approval Date**: `2026-12-30`
- **Governance Status**: **APPROVED BLOG EDITORIAL REFERENCE (WAAW Design)** — Authoritative reference: [approved-creative-direction.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/creative-direction/approved-creative-direction.md). *(Do NOT implement `/blog` or CMS schemas during Phase 06.)*
- **Palette Reconciliation**: Rendered strictly on Bending Waters Africa's crisp **White (`#FFFFFF`)** editorial canvas with **Black (`#000000` / `#0A0A0A`)** primary typography, **Soft Neutral (`#F5F5F5`)** callouts, **Dark Charcoal (`#141414`)** contextual conversion bands, and **Brand Orange (`#FF5722` / Functional Deep Orange `#C43C0E` for `< 18px` text on White)** accents.

---

## 1. Editorial Vision — *Authoritative African Growth Publication*

Extending **WAAW Design's** monograph prose poise into a crisp Black, White, and Orange digital publication, `/blog` transforms Bending Waters Africa's 12 existing Lagos-grounded articles (and the planned 6-cluster Real Estate & Growth publishing roadmap from Phase 04) into an effortless, high-trust reading and organic lead engine. **Readability strictly takes precedence over visual experimentation inside long-form articles.**

---

## 2. Insights Landing Page (`/blog`)
- **Masthead & Crawlable Cluster Bar**: Stark **White (`#FFFFFF`)** opening with `Montserrat 600` kicker (`INSIGHTS & PLAYBOOKS`), bold Black **Belleza `<h1>`**, crisp `1px` `#E5E5E5` divider, and a horizontal bar of **crawlable `<Link href="/blog/category/[slug]">` anchors** (permanently replacing broken `/news?tag=...` `404`s and flat `Foundations` bucket), highlighting **`Real Estate Marketing`** prominently with `#C43C0E` active indicator (`5.25:1` AA contrast).
- **Featured Lead Spread (WAAW Asymmetric `1.3fr : 1fr`)**: Pairs a large `16:9` art-directed editorial photograph (`priority`) with `Montserrat` category kicker, monumental Black `Belleza` headline, concise `Inter` deck, author + reading time (`#6B6B6B`, `5.33:1`), and clean `Read Article →` cue.
- **Editorial Archive & Crawlable Pagination**: Clean 2- or 3-column hairline-separated publication grid (`16:9` fixed-aspect thumbnails, zero broken `/blog/undefined` cards, zero drop-shadow card clutter) paired with **crawlable numbered pagination** (eliminating the live site's invisible `opacity-0` `Load More` JS button).
- **Mid-Index Real Estate Pillar Banner**: Crisp **Black (`#000000`)** WAAW inset banner with **Brand Orange (`#FF5722`)** eyebrow inviting property developers directly to `/real-estate-marketing`.

---

## 3. Long-Form Article Detail Page (`/blog/[slug]`)
- **Accurate Breadcrumbs & E-E-A-T Header**: `Home / Insights / [Category]` (fixing broken `/news` `404`!) + `BreadcrumbList` JSON-LD; `Montserrat 600` category (`#C43C0E`), balanced **Belleza `<h1>`** (`#000000`), concise `Inter` deck, and hairline-bounded author byline (verified headshot, Author Name & Role, Published Date, Last Updated Date, Reading Time) above a clean full-column `16:9` editorial hero image (`priority`, descriptive `alt`, `CLS = 0`).
- **Asymmetric Desktop Reading Grid (`~240px–260px` Sticky Left Rail + `65ch–70ch` Main Reading Column)**:
  - **Sticky Left Rail**: Clean **"In This Article"** jump-to-section ToC marked by a crisp `2px` **Brand Orange (`#FF5722`)** active indicator bar + subtle top reading-progress hairline + quiet contextual pillar bridge (e.g., linking every Real Estate cluster post cleanly to `/real-estate-marketing`).
  - **Main Reading Column (`65ch–70ch` Strict Optimal Measure)**:
    - **Prose**: `Inter 400`, `17px–18px` conceptual baseline, generous `1.68–1.75` line-height, `#0A0A0A` / `#262626` ink on `#FFFFFF` (`19.80:1`), `text-wrap: pretty`.
    - **Headings**: `Belleza 400` for major `<h2>` pauses; `Montserrat 600` for scannable `<h3>` sub-sections.
    - **Rich Editorial Blocks**: Pull-quotes with `2px` Brand Orange (`#FF5722`) left rule + `Belleza` text; Soft Neutral (`#F5F5F5`) *"Key Takeaway"* callout boxes; clean `1px` `#E5E5E5` comparison tables wrapped safely for `360px` mobile horizontal scroll; clearly underlined `#C43C0E` inline links (`5.25:1` AA) powering Phase 04 hub-and-spoke internal linking.
- **Mobile Adaptation (`< 1024px`)**: Sticky left rail converts cleanly into a collapsible native **"In This Article"** disclosure box (`grid-template-rows`) directly beneath the hero visual; comfortable `16px–17px` `Inter` prose with zero layout bloat.

---

## 4. Author Attribution, Related Stories & Conversion Guardrails
- **Verified Author Card**: Clean `#F5F5F5` hairline-framed E-E-A-T card mapping directly to `BlogPosting.author` (`Person`) JSON-LD.
- **Contextual Editorial CTAs (Zero Popups)**: One quiet `#F5F5F5` mid-article topic bridge (`~50%` scroll depth) + one **Black (`#0A0A0A`)** closing consultation band with **Brand Orange (`#FF5722` / Black text `6.64:1`)** CTA and verified WhatsApp option.
- **Dynamic Related Articles & Proof Bridge**: Category/cluster-aware 3-article strip explicitly excluding the current slug (fixing hardcoded self-linking `"More Stories"`), plus 1 contextual `/work/*` case study bridge where topically aligned.
- **Controlled Minimal Motion**: Strictly Level 1 CSS interactions inside `/blog/[slug]` prose—**zero scroll-triggered paragraph animations** interrupting reading flow. Full static/cached RSC rendering (eliminating live `no-cache, no-store` blog SSR).
