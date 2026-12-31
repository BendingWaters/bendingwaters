# Navigation Information Architecture — Bending Waters Africa

- **Phase**: Phase 07 — SEO-Driven Information Architecture and Website Structure
- **Date**: `2026-12-30` *(Amended `2026-12-31` under **`DEC-025` — Light-Only Monochromatic Design System**)*
- **Status**: **APPROVED LIGHT-ONLY NAVIGATION ARCHITECTURE (`DEC-001`, `DEC-002`, `DEC-025`)** — Authoritative summary in [approved-architecture.md](approved-architecture.md); production implementation documented in [docs/navigation/](../navigation/navigation-overview.md).
- **Approved Creative Reference**: **WAAW Design** (`https://waaw.design/`) rendered strictly in the light-only monochromatic semantic palette (`#FFFFFF` White, `#F5F5F5` Off White, `#E5E5E5` Light Grey, `#525252` Dark Grey, `#171717` Near Black, `#000000` Pure Black) with **Belleza**, **Montserrat**, and **Inter** ([navigation-creative-direction.md](../creative-direction/navigation-creative-direction.md)). Earlier `2026-12-30` dark-header polarity switching (`data-nav-theme`), dark `#0A0A0A` mobile overlay, dark footer, and `#FF5722` orange UI accents are **superseded by `DEC-025`**.

---

## 1. Navigation Design Principles & Defect Remediation

This navigation architecture permanently resolves every confirmed navigation failure from Phases 03 & 04:
- **Zero `href="#"` Traps**: Replaces the existing non-crawlable Header `Solutions` (`href="#"`) and dead footer `Twitter`/`LinkedIn` links with genuine `<Link href="...">` destinations or omits unverified channels.
- **Zero Broken `404` Links**: Eliminates all 10 global footer `404` URLs (`/solutions`, `/recognition`, `/news`, `/resources/*`, `/partnerships`, `/reviews`, `/legal`), `/culture`, and `/news?tag=...`.
- **Single Semantic DOM Tree**: Eliminates the live site's duplicated desktop + mobile link trees rendered simultaneously in `<header>`.
- **1-Click Discovery for Priority Destinations**: **Real Estate Marketing (`/real-estate-marketing`)**, **Services (`/services`)**, **Ecosystem (`/ecosystem`)**, **Selected Work (`/work`)**, **Insights (`/blog`)**, **About (`/about`)**, and **Contact (`/contact`)** are all reachable in **1 click** from every page on desktop and mobile.
- **Accessible Wordmark (`alt` Fix)**: Fixes the live `alt="lod"` defect across all 32 pages with an accessible vector SVG wordmark (`aria-label="Bending Waters Africa — Home"`).

---

## 2. Primary Navigation (Desktop Header — `≥ 1024px`)

Implements WAAW Design's **Floating 3-Track Editorial Header (`1fr auto 1fr` at `xl`, balanced flex at `1024px–1279px`)** in a **light-only monochromatic composition** (transparent over Pure White `#FFFFFF` at top, crisp solid `#FFFFFF` + `#E5E5E5` bottom divider on scroll — zero light/dark header switching).

| Header Track | Label | Destination | Interactive Behaviour | Crawlability & Accessibility |
| --- | --- | --- | --- | --- |
| **Left Track** | **Bending Waters Africa** *(Verified Black Wordmark)* | `/` | Direct link to homepage (`public/logo_black.png` provisionally pending official black vector SVG under `DEC-009`) | Native `<Link href="/">` with accessible label; preceded in DOM by `<a href="#main-content" class="skip-link">Skip to main content</a>` |
| **Centre Track — 1** | **Services** | `/services` *(top-level link)* + Structured Light Descriptor Dropdown | Hover / click / keyboard `Enter`/`Space`/`ArrowDown` expands a 3-zone Pure White WAAW descriptor panel; clicking `Services` navigates directly to `/services` | All sub-links rendered inline in SSR HTML; `aria-expanded`, `aria-controls`, `Escape` dismissal |
| **Centre Track — 2** | **Real Estate** | `/real-estate-marketing` | Direct 1-click primary commercial destination (never buried in sub-menus!) | Native `<Link href="/real-estate-marketing">`; crisp Pure Black active underline (`aria-current="page"`) |
| **Centre Track — 3** | **Ecosystem** | `/ecosystem` | Direct link to the 5-unit flywheel overview | Native `<Link href="/ecosystem">` |
| **Centre Track — 4** | **Work** | `/work` | Direct link to Selected Work & 10 verified case studies | Native `<Link href="/work">` |
| **Centre Track — 5** | **Insights** | `/blog` | Direct link to Editorial Blog & Playbooks *(retains `/blog` canonical URL equity while projecting editorial brand stature)* | Native `<Link href="/blog">` |
| **Centre Track — 6** | **About** | `/about` | Direct link to Company Story, Philosophy & Leadership | Native `<Link href="/about">` |
| **Right Track (CTA)** | **Book a Consultation** | `/contact` | Monochromatic primary action button: Pure Black (`#000000`) fill with Pure White (`#FFFFFF`) text (`21:1` AAA), shifting to `#262626` (`15.13:1` AAA) on hover | Native `<Link href="/contact">`; `≥ 44px` height; Pure Black `:focus-visible` ring (`21:1`) |

### Services Structured Descriptor Dropdown (Desktop)
Appears cleanly below the floating bar (`280ms` `power3.out` reveal; instant under `prefers-reduced-motion`) with **3 structured zones**:

1. **Column A — Core Capabilities (`Montserrat 600` tracked header)**:
   - **All Services** (`/services`) — *Integrated growth infrastructure delivered through BW Marketing Collective.*
   - **Brand Strategy & Identity** (`/services/brand-strategy`) *(P2 — links to `/services#brand-strategy` until P2 ships)* — *Positioning, identity systems, and executive brand refreshes.*
   - **Websites & Digital Platforms** (`/services/web-development`) *(P2)* — *Fast, conversion-engineered Next.js websites and landing pages.*
   - **SEO & AI Search (AEO/GEO)** (`/services/seo-ai-search`) *(P2)* — *Technical SEO, topical authority, and AI citation visibility.*
   - **Performance Marketing** (`/services/performance-marketing`) *(P2)* — *Paid search, paid social, CRO, and full-funnel demand capture.*
   - **BW Labs — AI & Data** (`/ai`) — *Audience intelligence, analytics systems, and marketing automation.*
2. **Column B — By Business Stage (`Montserrat 600` tracked header)**:
   - **For SMBs** (`/smb`) — *Practical branding, websites, content, and growth systems for African SMEs.*
   - **For Startups** (`/startups`) — *Go-to-market launches, growth funnels, and traction storytelling.*
   - **For Enterprises** (`/enterprise`) — *Brand governance, digital infrastructure, consulting, and reporting.*
3. **Spotlight Panel — Priority Vertical (Framed `#0A0A0A` / `#F5F5F5` card with Brand Orange kicker)**:
   - Eyebrow: `PRIORITY INDUSTRY VERTICAL`
   - Title (`Belleza 400`): **Real Estate Marketing** (`/real-estate-marketing`)
   - Descriptor (`Inter 400`): *B2B branding, conversion websites, and qualified buyer & diaspora lead generation for property developers in Nigeria & Africa.*
   - Cue: `Explore Real Estate Marketing →`

---

## 3. Mobile Navigation & Full-Screen Light Overlay Menu (`< 1024px` down to `360px`)

Implements WAAW Design's **Compact Sticky White Bar + Full-Screen Light Editorial Numbered Sheet (`#FFFFFF`)**:

### Sticky Mobile Top Bar (`72px` height)
- **Left**: Verified Pure Black Bending Waters Africa wordmark → `/`
- **Right**: Native `<button type="button" aria-expanded="..." aria-controls="mobile-nav-sheet">` labelled **`Menu`** / **`Close`** (`≥ 44×44px` hit target, Pure Black text/glyph, accessible `#737373` border shifting to `#000000`).

### Overlay Menu Structure (`role="dialog"`, `aria-modal="true"`, `aria-labelledby="..."`)
Numbered rows (`01`–`06`) using greyscale `Montserrat 600` tabular indices (`#666666` / `#000000` active) + **Pure Black (`#000000`)** `Belleza 400` labels separated by `1px` `#E5E5E5` dividers on Pure White (`#FFFFFF`):

- **`01` — Services** *(native expandable disclosure via CSS `grid-template-rows`)*:
  - All Services (`/services`)
  - For SMBs (`/smb`) · For Startups (`/startups`) · For Enterprises (`/enterprise`)
  - Brand Strategy · Web & Digital · SEO & AI Search · Performance Marketing *(P2 routes or anchored to `/services` at Day 1)*
- **`02` — Real Estate Marketing** → `/real-estate-marketing` *(Direct 1-tap flagship highlight with subtle Brand Orange indicator badge: `Priority Vertical`)*
- **`03` — Ecosystem** *(expandable disclosure)*:
  - Five-Unit Ecosystem Overview (`/ecosystem`)
  - BW Labs — AI & Data Intelligence (`/ai`)
- **`04` — Selected Work** → `/work`
- **`05` — Insights** *(expandable disclosure)*:
  - All Insights (`/blog`)
  - Real Estate Marketing Guides (`/blog/category/real-estate-marketing`)
  - Digital Marketing & Growth (`/blog/category/digital-marketing`)
  - Brand Strategy & Identity (`/blog/category/branding`)
- **`06` — About** *(expandable disclosure)*:
  - About Bending Waters Africa (`/about`)
  - Careers (`/careers` — displayed only if HR confirms active roles)

### Pinned Bottom Conversion Bar (Always Visible Inside Overlay — Off-White `#F5F5F5` Grounding)
- Full-width monochromatic primary CTA (**Pure Black `#000000` fill, Pure White `#FFFFFF` text `21:1` AAA, `48px` height**): **`Book a Consultation`** → `/contact`
- Compact direct access row below: **`outreach@bendingwaters.africa`** (`mailto:`) + verified Lagos HQ coordinate *(and verified WhatsApp Business tap link once confirmed under `DEC-020`)*.

### Focus, Keyboard & Route-Change Discipline
- Opening traps keyboard focus inside the dialog; `Escape` or overlay close restores focus cleanly to the `Menu` trigger button.
- Automatically closes on Next.js route navigation (critical under Next.js 16 `cacheComponents` `<Activity>` route preservation!).

---

## 4. Secondary & Contextual Navigation Patterns

| Context | Navigation Pattern | Destinations & Behaviour | SEO & UX Guardrail |
| --- | --- | --- | --- |
| **Business Ecosystem Navigation** (`/ecosystem`) | Sticky/anchor horizontal jump bar (`01 Collective · 02 Media · 03 Labs · 04 Academy · 05 Ventures`) | Smooth-scrolls to anchored unit sections (`#bw-marketing-collective`, etc.) + links outbound to live hubs (`/services`, `/blog`, `/ai`) | Standard `<a href="#...">` + crawlable `<Link>` for cross-unit journeys |
| **Service & Stage Cross-Navigation** (`/services`, `/smb`, `/startups`, `/enterprise`) | Compact horizontal **"Browse by Growth Stage"** or **"Related Capabilities"** hairline bar | Connects `/services` ↔ `/smb`, `/startups`, `/enterprise` ↔ `/services/[slug]` ↔ `/real-estate-marketing` | Eliminates siloed dead ends observed in Phase 03 |
| **Portfolio Navigation** (`/work`, `/work/[slug]`) | Discipline filter tabs on `/work` (`All`, `Brand & Identity`, `Web & Digital`, `SEO & Growth`); bottom **"Next & Related Work"** 2-up spread on `/work/[slug]` | Client-side instant filtering on `/work` (clean canonical `/work`, no thin filter URLs indexed); dynamic non-self-linking related projects on `/work/[slug]` | All 10 project `<Link>` cards remain in SSR HTML on initial render |
| **Editorial / Blog Navigation** (`/blog`, `/blog/category/[slug]`, `/blog/[slug]`) | Top crawlable category bar (`All Insights`, `Real Estate Marketing`, `Digital Marketing & Growth`, `Brand Strategy`, `SEO & AI Search`); crawlable numbered pagination (`/blog/page/2`); sticky desktop **"In This Article"** ToC rail on `/blog/[slug]` (collapsible disclosure on mobile) | Replaces broken `/news?tag=...` and invisible `opacity-0` `Load More`; keeps every article reachable in ≤ 3 clicks | 100% `<Link href="...">` pagination & category routes |

---

## 5. Global Footer Navigation Architecture

Grounded in **Bending Spoons** corporate transparency and **WAAW Design** typographic clarity on a **light-only monochromatic canvas (`#FFFFFF` or `#F5F5F5` separated by a `1px` `#E5E5E5` top rule)** *(amended `2026-12-31` under `DEC-025`, superseding Deep Black `#0A0A0A` footer)*. **Every single link resolves to a live `200 OK` route — zero `404` or `#` placeholders.**

### Top Strip — Brand Identity & Five-Unit Ecosystem Bar
- Left: Verified Pure Black wordmark + verified tagline (*"Bending what's possible, without breaking what matters."*)
- Right: Clickable Five-Unit Strip:
  - `BW Marketing Collective` (`/services`) · `BW Media` (`/ecosystem#bw-media`) · `BW Labs` (`/ai`) · `BW Academy` (`/ecosystem#bw-academy`) · `BW Ventures` (`/ecosystem#bw-ventures`)

### Main 5-Column Directory Grid
1. **Company**:
   - About Us (`/about`)
   - Ecosystem (`/ecosystem`)
   - Selected Work (`/work`)
   - Careers (`/careers` — *include once HR confirms active roles*)
   - Contact (`/contact`)
2. **Services & Verticals**:
   - Services Overview (`/services`)
   - **Real Estate Marketing** (`/real-estate-marketing`) *(prominent priority link)*
   - Brand Strategy (`/services/brand-strategy`) *(P2)*
   - Web & Digital Platforms (`/services/web-development`) *(P2)*
   - SEO & AI Search (`/services/seo-ai-search`) *(P2)*
   - Performance Marketing (`/services/performance-marketing`) *(P2)*
   - BW Labs — AI & Data (`/ai`)
3. **Who We Serve**:
   - For SMBs (`/smb`)
   - For Startups (`/startups`)
   - For Enterprises (`/enterprise`)
   - Property Developers & Real Estate (`/real-estate-marketing`)
4. **Insights**:
   - All Insights (`/blog`)
   - Real Estate Marketing Playbooks (`/blog/category/real-estate-marketing`)
   - Digital Marketing & Growth (`/blog/category/digital-marketing`)
   - Brand Strategy & Identity (`/blog/category/branding`)
5. **Contact & Headquarters**:
   - **Headquarters (Verified)**: House Suite 100, Rear Car Park Wing, 8 Opebi Rd, Adebola, Ikeja 100281, Lagos, Nigeria
   - **Email (Verified)**: `outreach@bendingwaters.africa` (`mailto:`)
   - **WhatsApp**: Verified WhatsApp Business link *(pending company confirmation)*
   - **Phone**: Official phone link *(pending company confirmation)*
   - **Social Channels (Verified Active Only)**: Facebook (`facebook.com/bendingwaters`), Instagram (`instagram.com/bendingwaters/`), YouTube (`youtube.com/@bendingwaters`) — *add LinkedIn and X/Twitter ONLY once official live URLs are supplied (never render `href="#"`!).*

### Bottom Legal & Copyright Bar (`1px` `#262626` top rule)
- Left: `© [Year] Bending Waters Africa. All rights reserved.` *(canonical company spelling confirmed before Phase 08)*
- Right: `Privacy Policy` (`/privacy-policy`) · `Terms of Use` (`/terms-of-use`) · `Cookie Policy` (`/cookie-policy`)

---

## 6. Breadcrumb & Page Hierarchy Strategy

Visible semantic `<nav aria-label="Breadcrumb">` paired 1:1 with **`BreadcrumbList` JSON-LD** structured data — reflecting logical parent-child IA hierarchy (not arbitrary URL fragments).

| Page Type | Visible Breadcrumb? | Breadcrumb Trail (Labels → Destinations) | `BreadcrumbList` JSON-LD? |
| --- | :---: | --- | :---: |
| **Homepage (`/`)** | No | N/A | No |
| **Top-Level Hubs** (`/about`, `/ecosystem`, `/services`, `/work`, `/blog`, `/contact`, legal pages) | Optional (clean minimal top label) | `Home (/) / [Page Name]` *(schema-only or minimal subtle trail)* | Yes (recommended for inner pages) |
| **Real Estate Marketing Pillar (`/real-estate-marketing`)** | **Yes** | `Home (/) / Real Estate Marketing` | **Yes** |
| **BW Labs (`/ai`)** | **Yes** | `Home (/) / Ecosystem (/ecosystem) / BW Labs` | **Yes** |
| **Audience Solution Pages** (`/smb`, `/startups`, `/enterprise`) | **Yes** | `Home (/) / Services (/services) / For [SMBs / Startups / Enterprises]` | **Yes** |
| **Service Detail Pages** (`/services/[slug]`) | **Yes** | `Home (/) / Services (/services) / [Service Name]` | **Yes** |
| **Case Studies** (`/work/[slug]`) | **Yes** | `Home (/) / Work (/work) / [Client Name]` | **Yes** |
| **Blog Category Pages** (`/blog/category/[slug]`) | **Yes** | `Home (/) / Insights (/blog) / [Category Name]` | **Yes** |
| **Blog Articles** (`/blog/[slug]`) | **Yes** | `Home (/) / Insights (/blog) / [Primary Category] (/blog/category/[slug]) / [Article Title]` *(permanently fixes live broken `/news` breadcrumb!)* | **Yes** |
| **Careers** (`/careers`) | **Yes** | `Home (/) / About (/about) / Careers` | **Yes** |
| **Future Standalone Units** (`/ecosystem/[slug]`) | **Yes** | `Home (/) / Ecosystem (/ecosystem) / [Unit Name]` | **Yes** |

### Breadcrumb Accessibility & Styling Rules
- Render inside `<nav aria-label="Breadcrumb"><ol>...</ol></nav>`.
- Current page item marked with `aria-current="page"` (non-linked text, `#6B6B6B` on White / `#A3A3A3` on Black, `≥ 5.33:1` contrast).
- Separators (`/`) marked `aria-hidden="true"`.
- Truncate overly long article titles cleanly on `360px` mobile without hiding parent category links.
