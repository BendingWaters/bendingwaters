# Internal Linking Strategy — Bending Waters Africa

- **Strategy Date**: 2026-12-29
- **Objective**: Replace the existing site's broken, flat, and JS-gated internal link graph with a clean, crawlable hub-and-spoke architecture that distributes authority to commercial pillars (especially `/real-estate-marketing`), connects editorial content to conversion paths, and eliminates orphan pages.

---

## 1. Confirmed Internal Linking Failures to Eliminate

Observed during Phases 03 & 04 on `https://www.bendingwaters.africa/`:
1. **22 Broken Internal `404` Links**: 10 global footer routes, homepage `/culture`, `/blog/undefined`, and all 10 blog sidebar `/news?tag=...` + `/news` breadcrumb links.
2. **Non-Crawlable Navigation Controls**: Header `Solutions` uses `href="#"` (hiding `/smb`, `/startups`, `/enterprise` from static header `<nav>` links); `/smb` `"Learn what is required"` is `href="#"`; `/blog` hides articles beyond #13 behind an invisible `opacity-0` JS `Load More` button.
3. **Disconnected Blog Articles**: All 12 live blog articles have **zero** in-body contextual links to services, `/work`, `/smb`, `/startups`, `/enterprise`, or `/contact`, and all 12 show the exact same hardcoded 3 `"More Stories"` links (even linking to themselves!).
4. **Disconnected Solution Pages & Case Studies**: `/smb`, `/startups`, and `/enterprise` contain **zero** links to the 10 verified `/work/*` case studies, and the 10 `/work/*` case studies link only back to `/work` and `/contact`—never to related services.
5. **Non-Clickable Business Units**: None of the 5 ecosystem units on `/` or footer links anywhere.

---

## 2. Target Hub-and-Spoke Internal Linking Architecture

```mermaid
flowchart TD
    Home["Homepage (/)"] --> Services["Services Hub (/services)"]
    Home --> RE["Real Estate Pillar (/real-estate-marketing)"]
    Home --> Units["Ecosystem Units (/about, /ai or /labs)"]
    Home --> Work["Portfolio Hub (/work)"]
    Home --> Blog["Blog Hub (/blog)"]
    Home --> Contact["Contact (/contact)"]

    Services --> Audiences["Audience Pages (/smb, /startups, /enterprise)"]
    Services --> RE
    Services --> CaseStudies["Case Studies (/work/*)"]

    RE --> REClusters["Real Estate Blog Clusters (A-E)"]
    RE --> CaseStudies
    RE --> Contact

    REClusters --> RE
    REClusters --> RelatedPosts["Sibling & Foundational Blog Posts"]
    REClusters --> Contact

    Blog --> ExistingPosts["Existing Foundational Posts (/blog/*)"]
    ExistingPosts --> Services
    ExistingPosts --> RE
    ExistingPosts --> RelatedPosts

    CaseStudies --> Services
    CaseStudies --> Contact
```

### Mandatory Link Pathways

1. **Homepage (`/`) → Core Commercial Hubs**:
   - Crawlable HTML `<Link>` pathways directly in primary navigation and body sections to Services Hub (`/services`), `/real-estate-marketing` (featured vertical/priority solution), Audience tiers (`/smb`, `/startups`, `/enterprise`), Portfolio (`/work`), Insights (`/blog`), About (`/about`), and Contact (`/contact`).
2. **Business Unit Sections / Pages → Relevant Services & Proof**:
   - `BW Marketing Collective` → Services Hub, `/real-estate-marketing`, and `/work`.
   - `BW Labs` → `/ai` (or `/labs`), Data/AI service sections, and AI/AEO blog insights.
   - `BW Media`, `BW Academy`, `BW Ventures` → Link to live sections/pages only when real content exists (never link to `404` or placeholder `#`).
3. **Service & Audience Pages → Verified Case Studies**:
   - `/enterprise` → Ama-Zuma Oil & Gas, WaterHouse Analytics, Okpako & Company, NIDC Foundation.
   - `/smb` & `/startups` → OaksPlace Montessori, StudyBridge Advisory, Ardwatter, TrendsWatch, Exepath, Scott's Legal.
   - `/real-estate-marketing` → Verified real estate case studies (once cleared) and/or transparently labelled high-trust conversion analogues + relevant services.
4. **Blog Articles → Commercial & Pillar Pages**:
   - **Every real estate cluster article (Clusters A–E)** must include:
     - 1 natural contextual in-body link back to `/real-estate-marketing` within the upper/middle narrative.
     - 1–2 links to sibling cluster articles or existing foundational explainers (`CRO`, `Sales Funnel`, `Performance Marketing`, `Mood Board`, `Target Audience`).
     - 1 bottom contextual conversion card linking to `/real-estate-marketing` or `/contact`.
   - **Existing foundational articles** (`CRO`, `Sales Funnel`, `Performance Marketing`, `Mood Board`, `Target Audience`, `AI Search Optimization`, `Email Marketing`) should each add 1–2 natural contextual links to matching service pages and `/real-estate-marketing` where topically relevant.
5. **Dynamic Related Articles (Zero Self-Links)**:
   - Replace the hardcoded 3 `"More Stories"` block with category/topic-aware related articles that explicitly exclude the current article's slug.
6. **Case Studies (`/work/*`) → Related Services & Next Project**:
   - Each case study links to its relevant service page(s) (e.g., `/work/scotts-legal` → SEO service; `/work/ama-zuma-...` → Branding & Web services), next/related case studies, and `/contact`.

---

## 3. Anchor Text & Crawlability Standards

- **Descriptive, Natural Anchor Text**: Use clear, contextually meaningful phrasing (e.g., *"our real estate marketing services in Nigeria"*, *"Lagos conversion rate optimisation guide"*, *"Ama-Zuma brand refresh case study"*)—avoid generic *"Click here"* / *"Read more"* standalone links where possible, and **never** spam identical exact-match anchor text across dozens of links.
- **100% Crawlable HTML Links**: Every navigation item, dropdown sub-link, pagination link, category filter, breadcrumb, and footer link must render as a real `<a href="...">` (via Next.js `<Link>`) in server-rendered HTML—never `href="#"` or `<button onClick={router.push}>` for standard route navigation.
- **Shallow Crawl Depth**: Keep every strategic page (`/real-estate-marketing`, Services, `/work`, `/work/*`, `/blog`) reachable within **≤ 3 clicks** from the homepage.
- **Zero Orphan Pages**: Every indexable URL in `app/sitemap.ts` must have at least one crawlable internal inbound link (and ideally ≥ 2 contextual links).
- **Breadcrumb Integrity**: Use accurate `Home / Blog / [Article Title]` and `Home / Work / [Project Title]` breadcrumbs matching real live routes (`200 OK`) paired with `BreadcrumbList` JSON-LD.
