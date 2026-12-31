# Existing Website & User Experience Audit — Bending Waters Africa

- **Audit Date**: 2026-12-29
- **Audited Domain**: `https://bendingwaters.africa/` → redirects to `https://www.bendingwaters.africa/`
- **Scope Inspected**: 54 crawled public URLs (32 HTTP `200 OK` pages + 22 HTTP `404` linked URLs), plus `/robots.txt`, `/sitemap.xml`, `/icon.svg`, `/opengraph-image`, 2 compiled CSS chunks, and HTTP `HEAD` checks on 27 local image/video assets.
- **Methodology & Browser Access Limitation**: Automated Chrome browser inspection could not connect because Chrome remote debugging was not active (`ENOENT` on `DevToolsActivePort`). Consequently, all findings below are verified via read-only public HTML/RSC/CSS/HTTP inspection. **Live visual screenshots, computed pixel layouts, live browser console errors, and live interactive client-side state transitions on desktop (`1440×900`) and mobile (`390×844`) viewports are marked as `Not verified (browser unavailable)`.**

---

## 1. Existing Website Overview

`https://www.bendingwaters.africa/` is a dark-themed (`<html lang="en" class="dark">`) **Next.js App Router** corporate website hosted on **Vercel** and backed by **Sanity CMS** (`i41qhcmr.api.sanity.io` / `cdn.sanity.io`).

It consists of:
- **10 core pages** (`200 OK`): `/`, `/about`, `/work`, `/blog`, `/careers`, `/ai`, `/contact`, `/smb`, `/startups`, `/enterprise`.
- **10 portfolio case studies** (`200 OK`): `/work/[slug]`.
- **12 accessible blog articles** (`200 OK`) + **1 broken article card** (`/blog/undefined` → `404`) visible in initial SSR HTML on `/blog`.
- **No `/robots.txt`** (`404`) and **no `/sitemap.xml`** (`404`).

---

## 2. Navigation Structure

### Header Navigation (Observed in `<header>` across all 32 live pages)
- Brand logo link (`/`) — **missing link text; `<img>` has typo `alt="lod"`**.
- Region button (`Africa`).
- Primary links: `About` (`/about`), `Solutions` (`href="#"` — client-side dropdown trigger; sub-links `/smb`, `/startups`, `/enterprise` are not crawlable in static header HTML), `Work` (`/work`), `Blog` (`/blog`), `Careers` (`/careers`), `AI & Technology` (`/ai`), `Contact` (`/contact`), and CTA `Let's Talk` (`/contact`).
- *(Note: Desktop and mobile nav menus are both rendered simultaneously in the `<header>` DOM, duplicating all nav links in initial HTML.)*

### Footer Navigation (Observed in `<footer>` across all 32 live pages)
- **Ecosystem Strip**: Lists `BW Media`, `BW Labs`, `BW Collective`, `BW Ventures`, `BW Academy` as plain text (non-clickable).
- **Contact Column**: Address (`House Suite 100, Rear Car Park Wing, 8 Opebi Rd, Adebola, Ikeja 100281, Lagos`) and `outreach@bendingwaters.africa` (`mailto:`).
- **Africa / EMEA Column**: `SMB` (`/smb` — 200), `StartUps` (`/startups` — 200), `Enterprises` (`/enterprise` — 200).
- **Company Column**:
  - Working (`200`): `About` (`/about`), `Work` (`/work`), `Careers` (`/careers`), `AI & Technology` (`/ai`), `Contact` (`/contact`).
  - **Broken (`404`)**: `Solutions` (`/solutions`), `Recognition` (`/recognition`), `News & Insights` (`/news`).
- **Resources Column**:
  - Working (`200`): `Blog` (`/blog`).
  - **Broken (`404`)**: `Product Scorecard` (`/resources/product-scorecard`), `Profit Margin Calculator` (`/resources/profit-margin-calculator`), `Tax Calculator` (`/resources/tax-calculator`), `Webinars` (`/resources/webinars`), `Partnerships` (`/partnerships`), `Reviews` (`/reviews`), `Legal` (`/legal`).
- **Follow Us Column**:
  - Working external links: `Facebook`, `Instagram`, `YouTube`.
  - **Dead placeholder links (`href="#"`)**: `Twitter`, `LinkedIn`.
- **Legal Bottom Bar**: `Privacy Policy`, `Terms of Use`, `Cookie Policy` — **all three point to `/legal` (`404`)**.

---

## 3. User Experience Findings (Prioritised)

### Critical Priority

1. **Widespread Broken Internal Links Across Every Page (22 Distinct `404` URLs)**
   - *Evidence*: 10 global footer links (`/solutions`, `/recognition`, `/news`, `/resources/product-scorecard`, `/resources/profit-margin-calculator`, `/resources/tax-calculator`, `/resources/webinars`, `/partnerships`, `/reviews`, `/legal`) return `404` on all 32 pages; homepage CTA `"Our Culture"` (`/culture`) returns `404`; blog card #09 links to `/blog/undefined` (`404`); and all 10 blog sidebar tag links + the `"News"` breadcrumb link on all 12 articles point to `/news?tag=...` / `/news` (`404`).
   - *Impact*: Immediate loss of visitor trust, dead-end conversion journeys, broken compliance access (no Privacy Policy/Terms), and massive crawl waste for search engines.

2. **Conflicting Corporate Claims & Residual Third-Party Template Copy (NP Digital)**
   - *Evidence*: `/about` discusses `Ubersuggest` and `AnswerThePublic` and claims `+1,000 Employees`, `+500 Clients`, `28 Countries`, while the homepage claims `50+ Team Members`, `100+ CLIENTS`, `5 COUNTRIES`, and displays `Adobe`, `CNN`, `SoFi`, `RefiJet`, `ZAGG`, `Claire's`, and `Universal Technical Institute` as `"Trusted partners"`. CSS footer even retains class `text-np-grey`.
   - *Impact*: Severe credibility risk for B2B, enterprise, and real estate decision-makers performing due diligence.

3. **Severe Asset Weight & Media Loading Bottlenecks**
   - *Evidence*: Homepage HTML embeds **17 `<video>` elements** (4 distinct videos `helping-builders.mp4` [14.9 MB], `helping-builders-2.mp4` [13.2 MB], `helping-builders-3.mp4` [12.8 MB], `helping-builders-4.mp4` [10.3 MB] each duplicated 4 times in the DOM, plus `videeo.mp4` [702 KB] — **51.9 MB of raw video** with zero `poster` attributes). Uncompressed source PNGs include `creative.png` (9.37 MB), `news_header.png` (6.04 MB), `career-1..8.png` (5.4–10.9 MB each, with 4 preloaded in `<head>` despite sitting near the bottom of the page), and `client-1..3.png` (3.1–6.0 MB each). Sanity case study images include vertical full-page captures up to `2880×24682` px.
   - *Impact*: Heavy bandwidth consumption (especially severe on Nigerian/African mobile networks), poor LCP, high bounce rates, and excessive data costs for mobile visitors.

4. **Missing Core Conversion & Trust Pathways**
   - *Evidence*: No phone number or WhatsApp Business CTA anywhere on the site (despite WhatsApp being a primary commercial enquiry channel in Nigeria/Africa). Zero verified client testimonials on the site (`/reviews` is `404`). No quantitative campaign metrics on any of the 10 case studies. Homepage proof counters initialise at `0` (`+ 0 % Community growth`, `0 Months to result`, `0 × Client retention`, `0 + Business Owners`) in SSR HTML.
   - *Impact*: High-intent prospects (especially SMBs and property developers) have high friction to enquire and insufficient social proof.

### High Priority

5. **Hidden / Broken Blog Discoverability & Navigation**
   - *Evidence*: `/blog` renders only 13 articles in SSR HTML followed by an invisible `<button class="opacity-0 ...">Load More</button>`, no visible category filters or search, no `/sitemap.xml`, broken `/news` breadcrumb & `/news?tag=...` sidebar links, and an article linking to `/blog/undefined`.
   - *Impact*: Readers cannot browse by topic or discover older articles easily; search engines struggle to crawl and index the blog archive.

6. **Unclear Navigation to Solutions & Business Units**
   - *Evidence*: Header `Solutions` is `href="#"` (not a crawlable page; `/solutions` is `404`). Audience pages (`/smb`, `/startups`, `/enterprise`) are accessible via footer links or JS dropdown only. None of the 5 business units (`BW Marketing Collective`, `BW Media`, `BW Labs`, `BW Academy`, `BW Ventures`) is clickable or explained in depth.
   - *Impact*: Visitors struggle to understand how Bending Waters' agency, media, AI labs, academy, and ventures units connect or which service fits their business.

7. **Dead / Unclear Interactive CTAs**
   - *Evidence*: `/smb` `"Learn what is required"` is `href="#"`; `"Get growth support"` and `"Start registration"` are JS `<button>` elements without fallback links; footer `Twitter` and `LinkedIn` are `href="#"`; `/careers` `"Apply Now"` elements are not standard `<a>` links with destinations in SSR HTML.
   - *Impact*: Broken or ambiguous user journeys, especially for visitors with slow hydration or keyboard/assistive tech.

### Medium Priority

8. **Accessibility & Semantic HTML Defects (Observed in Markup)**
   - *Evidence*: Header logo has typo `alt="lod"` on all 32 pages and an empty accessible link name on `<a href="/">`; `/images/news_header.png` has copy-pasted `alt="Our Work"` on `/blog`, `/careers`, and `/ai`; `/images/creative.png` has empty `alt=""`; `/ai` has **two `<h1>` headings**; case studies jump from `<h1>` straight to `<h4>`; `/smb`, `/startups`, `/enterprise` duplicate marquee service headings 3× (`15` `<h3>` tags for 5 services); `/contact` form inputs lack explicit `aria-label` or `placeholder` attributes in static HTML (relying on surrounding text).
   - *Impact*: Degraded screen-reader usability, unclear document outline, and WCAG 2.2 AA compliance failures.

9. **Inconsistent Copy, Naming, and UI Polish**
   - *Evidence*: `"0 Comment s"` (broken spacing) and `"Latest News more Information"` on all 12 blog posts; `/work/scotts-legal` refers to the client as `"Scott Digital"`, `"Scott's Legal"`, `"Scotts Legal"`, and `"Scott Legal"`; inconsistent discipline capitalisation on `/work` (`seo`, `branding`, `Web Development & Digital Infrastructure`); homepage says `"Five units. One mission."` immediately above `"3+ Business Units"`.
   - *Impact*: Undermines the premium, editorial positioning Bending Waters Africa wants to project.

### Low Priority

10. **Excessive Typography Load (5 Font Families, 12 Preloads)**
    - *Evidence*: Live site preloads 12 font files across `bierika` (`.otf`), `Poppins`, `Jost`, `Sora`, and `Playfair Display`, plus references an undefined `--font-monda` variable falling back to `Courier New`.
    - *Impact*: Inconsistent visual voice and unnecessary head-of-line preload contention. *(Addressed in redesign by the approved 3-font system: Belleza, Montserrat, Inter via `next/font/google`.)*

---

## 4. Desktop & Mobile Observations

### Desktop Observations (HTML/CSS Inspection Only)
- **Verified from HTML/CSS**: Dark editorial aesthetic (`bg-[#080808]`, warm dark accents `#0A0907`/`#111009`, terracotta `#C85C2A`, warm ivory `#F5EDE3`), multi-section storytelling homepage (`Hero → Ecosystem Flywheel → Interactive Growth Selector → Communities → SaaS Content-Led Sales Video → Proof of Growth → Trusted Partners → Locations Map → Careers → Final CTA → Global Footer`), Tailwind CSS v4 utility classes, responsive grid/image `sizes` attributes (e.g., `(max-width: 768px) 50vw, 25vw`).
- **Not verified (browser unavailable)**: Live desktop (`1440×900`) visual rendering, hover/scroll animations, actual layout shift (CLS), font contrast ratios in rendered pixels, and runtime console errors.

### Mobile Observations (HTML/CSS Inspection Only)
- **Verified from HTML/CSS**: Valid `<meta name="viewport" content="width=device-width, initial-scale=1"/>` is present on all pages; dedicated mobile navigation menu exists inside `<header>`; responsive Tailwind classes are present; however, 17 `<video>` tags (51.9 MB source MP4s) and 4 preloaded multi-megabyte career PNGs create severe mobile data/LCP risk, and repeated marquee cards/buttons add DOM weight.
- **Not verified (browser unavailable)**: Live mobile (`390×844`) tap targets, overflow/horizontal scroll check, mobile menu interaction, form usability on small screens, and real mobile performance timings.

---

## 5. Customer Journey Discovery *(Hypotheses Based on Observed Site Structure)*

*Note: Because no live analytics or user-session data was audited in Phase 03, visitor behaviour below represents structured UX hypotheses grounded in the site's actual navigation and content.*

| Visitor Persona | Likely Entry Point | Information Required | Existing Navigation Journey | Available Trust Signals | Existing Conversion Path | Observed Friction | Redesign Improvement Opportunity |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **1. Business Owner (SMB)** | `/` or `/smb` | Clear services, pricing/engagement clarity, practical outcomes, quick contact | `/` → footer `/smb` (or JS Solutions menu) → `/contact` | 10 portfolio projects on `/work` (not linked from `/smb`) | `Get growth support` button, `Start registration`, `/contact` form, `mailto:` | `/smb` doesn't link to case studies; `Learn what is required` is `#`; no WhatsApp/phone; no testimonials | Clear SMB service breakdown, direct WhatsApp + form CTA, linked SME case studies, verified registration workflow |
| **2. Property Developer (Real Estate Marketing)** | Future organic search or `/` | Real estate marketing expertise, lead-gen proof, Lagos/Nigeria market understanding, consultation | `/` → checks Solutions & `/work` → finds **zero** real estate content | None specific to real estate | Generic `/contact` form | **Zero** real estate services, case studies, or blog articles; no `/real-estate-marketing` page | Build dedicated `/real-estate-marketing` pillar page backed by verified real estate proof, cluster content, and tailored consultation CTA |
| **3. Prospective Corporate / Enterprise Client** | `/`, `/about`, or `/enterprise` | Governance, scale credibility, enterprise case studies, AI/data proof, legal compliance | `/` → `/enterprise` → `/about` → `/work` → `/contact` | Verified enterprise case studies (Ama-Zuma, WaterHouse, Okpako, NIDC) | `Talk to strategy team`, `/contact` | Contradictory stats & NP Digital copy on `/about` + unverified global client logos erode executive trust; `/legal` is `404` | Replace unverified stats/logos with audited proof, showcase enterprise case studies with outcomes, publish real legal pages |
| **4. Potential Business Partner / Investor** | `/`, `/about`, footer | Ecosystem overview (BW Ventures, Media, Labs), leadership, partnership criteria | `/` → footer `Partnerships` → **`404`** | Ecosystem overview on `/` | `/contact` or `outreach@bendingwaters.africa` | `/partnerships` returns `404`; BW Ventures has no dedicated section/criteria; no leadership team profiles | Add credible leadership/company overview, clear BW Ventures & partnership inquiry path |
| **5. Portfolio Explorer** | `/work` or `/` | Relevant industry work, deliverables, measurable business impact | `/work` → `/work/[slug]` → `Get in Touch →` | 10 detailed written case studies with visual mockups | `Start a Project →` / `Get in Touch →` (`/contact`) | No industry/discipline filtering on `/work`; zero quantitative metrics; huge vertical screenshots; `Scott Digital` typo | Add discipline/industry filters, highlight verified outcomes, optimise visuals, link case studies to related services |
| **6. Blog Reader (Organic Search Visitor)** | `/blog/[slug]` | Actionable educational insight, credible author, related next reading, relevant service CTA | `/blog/[slug]` → clicks breadcrumb `News` (`404`) or sidebar tag (`404`) | Well-structured ~1,100-word foundational explainers | Comment form (0 comments), global header `Let's Talk` | Broken `/news` & tag links (`404`); zero in-article contextual CTAs or service links; no author bio; identical 3 "More Stories" on every post | Fix `/blog` taxonomy & breadcrumbs, add author bios, dynamic related posts, contextual service/pillar links, and conversion CTAs |
| **7. Potential Academy Participant** | `/` or footer `Webinars` | Course catalog, webinar schedule, certifications, community joining process | `/` (`BW Academy`) → footer `Webinars` → **`404`** | Mention of BW Academy & communities on `/` | None specific | `/resources/webinars` is `404`; BW Academy is non-clickable; zero programme details | Confirm active Academy/webinar offerings; either create a real hub or remove broken links until ready |
| **8. Prospective Employee** | `/careers` or `/` (`Our Culture`) | Real open roles, location/remote policy, culture, clear application process | `/` → `Our Culture` (**`404`**) or `/careers` → `Apply Now` / `Get in Touch` | Benefits list, 4 listed roles | `Get in Touch` (`/contact`) | `/culture` is `404`; unclear if Cape Town/US-style benefits ("medical, dental, and vision") are real or template; `Apply Now` lacks direct links in HTML | Audit open roles & benefits with HR/leadership, fix `/culture` or consolidate into `/careers` / `/about`, provide clear application flow |

---

## 6. Preliminary Technical Observations

| Area | Observed Status | Evidence & Notes |
| --- | --- | --- |
| **Platform & Hosting** | Verified | Next.js App Router (Turbopack chunks), Vercel hosting (`server: Vercel`), Sanity CMS (`i41qhcmr.api.sanity.io`, `cdn.sanity.io`), Tailwind CSS v4 (`0d9666d08b57890d.css`). |
| **Canonical Domain Redirect** | Verified | `https://bendingwaters.africa/` redirects cleanly to `https://www.bendingwaters.africa/` (`200 OK`). |
| **`/robots.txt`** | **Missing (`404`)** | Returns HTML 404 page (`15,927` bytes). |
| **`/sitemap.xml` / `sitemap_index.xml`** | **Missing (`404`)** | Both return HTML 404 page. |
| **Analytics & Tracking Scripts** | Verified in HTML | **GA4** preloaded (`https://www.googletagmanager.com/gtag/js?id=G-QHYSEQRHC7`) and **Meta Pixel** (`facebook.com/tr?id=1405734561651026`) observed across pages. No Google Tag Manager (`GTM-`) script observed in initial HTML. *(Do not reuse or hardcode IDs in the new codebase without explicit approval.)* |
| **Page Titles** | Defect | All 10 core pages and all 10 `/work/*` case studies share the exact same `<title>`. Only the 12 `/blog/*` articles have unique titles. |
| **Meta Descriptions** | **Missing (0 / 32)** | Zero `<meta name="description">` tags observed on any of the 32 live `200 OK` pages. |
| **Canonical Tags** | **Missing (0 / 32)** | Zero `<link rel="canonical">` tags observed on any of the 32 live pages. |
| **Open Graph / Twitter Tags** | Defect | Every page — including all 12 blog posts and 10 case studies — outputs the homepage `og:title`, `og:url` (`https://www.bendingwaters.africa`), and generic `/opengraph-image`. |
| **JSON-LD Structured Data** | **Missing (0 / 32)** | Zero `<script type="application/ld+json">` blocks across the entire site. |
| **Broken Internal Links** | **22 `404` URLs** | 10 global footer routes, `/culture`, `/blog/undefined`, and 10 `/news?tag=...` URLs. |
| **Blog Pagination Crawlability** | Defect | Only 13 posts appear in `/blog` SSR HTML; older posts (if any exist in Sanity) are gated behind an invisible `opacity-0` client-side `Load More` button. |
| **SSR Hydration / Counter Display** | Defect | Homepage stat counters render as `0` in SSR HTML (`0 + Business Owners`, `+ 0 % Community growth`, `0 Months to result`, `0 × Client retention`). |
| **Media Weight** | Critical Defect | 51.9 MB of homepage MP4 videos (17 `<video>` tags, no posters); 5–11 MB source PNGs; `2880×24682` px case study PNG. |
| **Browser Console Errors & Live CLS** | **Not verified** | Requires live Chrome browser access (currently unavailable). |

---

## 7. Prioritised Improvement Opportunities for Redesign

1. **P0 — Eliminate all 404s, dead `#` links, and unverified third-party copy/logos**: Audit every claim, statistic, and client logo with Bending Waters Africa before launch; ensure every navigation, footer, legal, and blog link resolves to a real route.
2. **P0 — Establish complete Technical SEO foundation**: Generate `sitemap.xml`, `robots.txt`, unique titles, unique meta descriptions, per-route canonicals, per-page Open Graph metadata, JSON-LD structured data, and crawlable blog pagination/categories.
3. **P0 — Re-architect media & performance**: Replace 51.9 MB duplicated MP4 videos and 6–11 MB PNGs with properly compressed, dimensioned, lazy-loaded media and the lean 3-font `next/font/google` system (Belleza, Montserrat, Inter).
4. **P1 — Clarify Business Ecosystem & Service Architecture**: Present the 5 business units and core service offerings cleanly without 6-way overlap, linking verified case studies directly to relevant services.
5. **P1 — Build Conversion-Ready Journeys**: Add verified WhatsApp/phone/email options alongside structured enquiry forms, verified testimonials, and outcome-oriented case studies.
6. **P1 — Prepare Dedicated `/real-estate-marketing` Pillar Architecture**: Address the complete absence of real estate content once Phase 04 SEO research and company proof points are confirmed.
