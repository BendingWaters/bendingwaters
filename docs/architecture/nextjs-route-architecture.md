# Next.js 16 App Router Architecture — Bending Waters Africa

- **Phase**: Phase 07 — SEO-Driven Information Architecture and Website Structure
- **Date**: `2026-12-30`
- **Status**: **PROPOSED TECHNICAL ROUTE ARCHITECTURE — AWAITING PROJECT OWNER APPROVAL**
- **Verified Installed Runtime**: **Next.js `16.5.3`** (`cacheComponents: true`, `partialPrefetching: true`, Turbopack + `@tailwindcss/turbopack@4.3.3`), **React `19.3.1`**, **TypeScript `5.9.3`** (`strict: true`, `@/*` → `./*`).
- **Hard Constraints Preserved**: Keep root-level `app/` directory; **never** introduce `src/`; do **not** create production routes during Phase 07; align strictly with bundled `node_modules/next/dist/docs/`.

---

## 1. Proposed Root-Level `app/` Directory Structure

Uses **zero unnecessary route groups** at launch (a single optional `(marketing)` group is only warranted if an un-chromed route like `/studio` or a custom landing layout is introduced later; at launch, every public route shares the standard site chrome directly via root `app/layout.tsx`, keeping the tree crystal clear and avoiding duplicate root routes!).

```text
app/
├── layout.tsx                        # Root RSC layout: next/font/google (Belleza, Montserrat, Inter),
│                                     # metadataBase, title template, SkipLink, Header, <main>, Footer,
│                                     # Organization + WebSite JSON-LD
├── globals.css                       # @import "tailwindcss"; + Phase 08 @theme brand tokens
├── page.tsx                          # PG-01: Homepage (/) — 8-section RSC narrative
├── not-found.tsx                     # PG-39: Custom Branded HTTP 404 (noindex, follow)
├── error.tsx                         # Root Client Error Boundary (graceful recovery UI)
├── robots.ts                         # Dynamic /robots.txt (allow /, disallow /api/, Sitemap URL)
├── sitemap.ts                        # Dynamic /sitemap.xml (canonical 200 indexable URLs only)
├── opengraph-image.tsx               # Default 1200x630 Brand OG Image generator (optional)
│
├── about/
│   └── page.tsx                      # PG-02: About Bending Waters Africa (/about)
├── ecosystem/
│   ├── page.tsx                      # PG-03: Five-Unit Ecosystem Overview (/ecosystem)
│   └── [slug]/                       # PG-41 (P3/P4 Conditional): Future standalone business units
│       └── page.tsx
├── ai/
│   └── page.tsx                      # PG-04: BW Labs — AI & Data Intelligence (/ai, retained URL)
├── services/
│   ├── page.tsx                      # PG-05: Services & Capabilities Hub (/services)
│   └── [slug]/                       # PG-10..13 (P2): brand-strategy, web-development,
│       └── page.tsx                  # seo-ai-search, performance-marketing
├── smb/
│   └── page.tsx                      # PG-07: Solutions for SMBs (/smb, retained URL)
├── startups/
│   └── page.tsx                      # PG-08: Solutions for Startups (/startups, retained URL)
├── enterprise/
│   └── page.tsx                      # PG-09: Solutions for Enterprises (/enterprise, retained URL)
├── real-estate-marketing/
│   └── page.tsx                      # PG-06: Flagship Real Estate Marketing Pillar (Priority 1)
├── work/
│   ├── page.tsx                      # PG-14: Selected Work Portfolio Index (/work)
│   └── [slug]/
│       ├── page.tsx                  # PG-15..24 (+ PG-43): 10+ Verified Case Study Monographs
│       └── loading.tsx               # Subtle editorial skeleton fallback for uncached dynamic nav
├── blog/
│   ├── page.tsx                      # PG-25: Insights & Blog Hub (/blog, page 1)
│   ├── page/
│   │   └── [page]/
│   │       └── page.tsx              # PG-26: Crawlable Pagination (/blog/page/2+, page=1 -> 308 /blog)
│   ├── category/
│   │   └── [slug]/
│   │       └── page.tsx              # PG-27..30: Category Hubs (indexable >= 3 posts threshold)
│   └── [slug]/
│       ├── page.tsx                  # PG-31..33: Long-Form Article Detail Pages
│       └── loading.tsx               # Clean reading skeleton fallback
├── authors/                          # PG-42 (P3 Conditional): Activated once >=2 authors have >=3 posts
│   └── [slug]/
│       └── page.tsx
├── contact/
│   └── page.tsx                      # PG-34: Contact & Project Enquiries (/contact)
├── careers/
│   └── page.tsx                      # PG-35 (P2 Pending HR): Careers & Culture (/careers)
├── privacy-policy/
│   └── page.tsx                      # PG-36: Privacy Policy (/privacy-policy)
├── terms-of-use/
│   └── page.tsx                      # PG-37: Terms of Use (/terms-of-use)
├── cookie-policy/
│   └── page.tsx                      # PG-38: Cookie Policy (/cookie-policy)
└── api/                              # Future Route Handlers (disallowed in robots.ts)
    ├── contact/
    │   └── route.ts                  # Future Form submission handler (validation, rate-limit, email/CRM)
    └── revalidate/
        └── route.ts                  # Future CMS webhook calling revalidateTag() for on-demand ISR
```

*(Note: If an embedded CMS Studio such as Sanity Studio is ever mounted inside the same Next.js app in a later phase, introduce `app/(website)/layout.tsx` for public site chrome and `app/(studio)/studio/[[...tool]]/page.tsx` cleanly at that time—avoiding premature route-group nesting today.)*

---

## 2. Next.js 16 Rendering, Caching & `cacheComponents` Strategy

Verified directly against `node_modules/next/dist/docs/app/api-reference/config/next-config-js/cacheComponents.md`, `use-cache.md`, and `page.md`:

### Key Next.js 16 Rules Governing This Architecture
1. **Do NOT use legacy Next.js 14/15 `export const revalidate = ...` or `export const runtime = ...` segment configs**: With `cacheComponents: true`, Next.js 16 uses Partial Prerendering (PPR) by default on the Node.js runtime, controlled via `"use cache"`, `cacheLife()`, and `cacheTag()`.
2. **Async `params` & `searchParams` with `PageProps<"/...">` & `LayoutProps<"/...">`**: Every dynamic page `await`s `props.params` (and `props.searchParams` strictly inside `<Suspense>` boundaries!).
3. **React `<Activity>` State Preservation on Navigation**: Because `cacheComponents: true` preserves recently visited routes via React `<Activity mode="hidden">`, interactive Client Components (`Header` dropdowns, `MobileNavSheet`, modal triggers) **must reset cleanly on pathname changes** (e.g., via `usePathname()`).

### Route-by-Route Rendering & Caching Matrix

| Route Group / Segment | Primary Rendering Strategy | Caching Directive & Revalidation (`Next.js 16`) | Dynamic / `<Suspense>` Boundary Handling |
| --- | --- | --- | --- |
| **Static Core & Marketing Pages** (`/`, `/about`, `/ecosystem`, `/ai`, `/services`, `/smb`, `/startups`, `/enterprise`, `/real-estate-marketing`, `/careers`, legal pages) | **Static Prerendered Shell (RSC)** | `"use cache"` + `cacheLife('days')` + `cacheTag('site-pages')` on CMS/data loaders (or static TypeScript data at MVP) | Embedded dynamic featured blog strip on `/` and `/real-estate-marketing` cached via `cacheTag('blog')`; zero runtime `cookies()`/`headers()` blocking static HTML. |
| **Dynamic Services** (`/services/[slug]`) | **Static via `generateStaticParams()` + Cached RSC** | `"use cache"` + `cacheLife('days')` + `cacheTag('services')` | Unknown slugs call `notFound()` immediately (HTTP 404). |
| **Portfolio & Case Studies** (`/work`, `/work/[slug]`) | **Static via `generateStaticParams()` + Cached RSC** | `"use cache"` + `cacheLife('days')` + `cacheTag('work')` + `cacheTag(\`work:\${slug}\`)` | All 10 verified projects prebuilt at build time; client-side discipline filter on `/work` operates over SSR-passed list (zero `searchParams` dynamic opt-out!). |
| **Insights Hub, Categories & Pagination** (`/blog`, `/blog/page/[page]`, `/blog/category/[slug]`) | **Static / Cached RSC (PPR)** | `"use cache"` + `cacheLife('hours')` + `cacheTag('blog')` | Pre-generates active categories and initial pagination pages; CMS publish webhook triggers `revalidateTag('blog')` instantly. Fixes live `no-cache, no-store` SSR penalty! |
| **Article Detail Pages** (`/blog/[slug]`) | **Static via `generateStaticParams()` + Cached RSC** | `"use cache"` + `cacheLife('hours')` + `cacheTag('blog')` + `cacheTag(\`post:\${slug}\`)` | Prebuilt for all published posts; missing/draft slugs call `notFound()` (eliminating `/blog/undefined` soft/blank errors permanently). |
| **Contact Page** (`/contact`) | **Static Shell + `<Suspense>` Query Pre-Selection** | Static RSC shell for masthead, Lagos HQ & expectations | Because `/contact?service=...` reads URL query params for form pre-selection, read `useSearchParams()` inside a narrow `"use client"` `<ContactForm />` wrapped in `<Suspense fallback={<FormSkeleton />}>`—keeping 100% of `/contact`'s SEO HTML statically prerendered! |
| **Crawl Files** (`app/robots.ts`, `app/sitemap.ts`) | **Cached Server Route** | Cached with `cacheTag('blog')`, `cacheTag('work')`, `cacheTag('services')` | Excludes `noindex` pages, `< 3`-post categories, paginated `/blog/page/*`, drafts, and 404s. |

---

## 3. Metadata, Open Graph & Structured Data Architecture

- **Root `app/layout.tsx`**:
  - `metadataBase: new URL(SITE_URL)` (single confirmed canonical origin).
  - `title: { default: "Bending Waters Africa | Strategic Growth & Marketing Agency", template: "%s | Bending Waters Africa" }` *(prevents duplicate homepage title inheritance across all inner routes)*.
  - Global `Organization` + `WebSite` JSON-LD rendered safely on the server via `lib/seo/jsonld.ts` (escaping `<` → `\u003c`).
- **Static & Dynamic Routes**:
  - Static routes export `export const metadata: Metadata = createPageMetadata({ ... })` from `lib/seo/metadata.ts`.
  - Dynamic routes export `export async function generateMetadata(props: PageProps<'/...'>): Promise<Metadata>` calling the same cached data loader (deduplicated per render pass by `"use cache"`), resolving exact `title`, `description`, self-referencing `alternates.canonical`, `robots` (enforcing `< 3`-post category threshold and `noIndex` flags), `openGraph`, and `twitter` cards.

---

## 4. Server vs. Client Component & GSAP Boundaries

**Hard Principle**: **Zero full-page `"use client"` directives.** Every `page.tsx` and `layout.tsx` remains a **React Server Component** delivering 100% of semantic copy, `<h1>`–`<h4>` headings, internal `<Link>` anchors, images, and JSON-LD in initial server HTML.

| Boundary Layer | Server Component (`RSC`) | Narrow `"use client"` Leaf Boundary |
| --- | --- | --- |
| **Global Chrome** | `Footer`, `SkipLink`, `Breadcrumbs`, static header link data | `SiteHeader` (scroll-adaptive `data-nav-theme`, Services dropdown open/close, pathname reset), `MobileNavSheet` (dialog focus trap, `Escape`, GSAP/CSS reveal) |
| **Homepage & Marketing Sections** | All section copy, headings, `<Link>` trees, `next/image` frames, FAQ text | `RevealBlock`, `CurtainMedia`, `HairlineDraw`, `EcosystemFlywheelInteractive` (`HP-03` signature GSAP + `contextSafe()`), `ServiceRowIconMotion` (`pointerenter`/`focusin`), `FaqAccordion` (native `<details>` or lightweight CSS `grid-template-rows` toggle) |
| **Portfolio (`/work`)** | Fetches & passes all 10 verified projects on server | `PortfolioFilterGrid` (receives SSR projects array, toggles visible discipline tabs cleanly while rendering all 10 in initial SSR HTML) |
| **Blog Article (`/blog/[slug]`)** | Renders full headline, byline, Portable Text/rich HTML body, author card, related posts on server | `ArticleTocRail` (IntersectionObserver active `H2` highlight + `2px` reading progress bar), `ArticleShareActions` (copy link), `ArticleEngagementTracker` (future GA4 `50%`/`90%` milestone hook) |
| **Conversion (`/contact`, `/real-estate-marketing`)** | Renders HQ details, direct links, SEO headings | `EnquiryForm` (wrapped in `<Suspense>` on `/contact` for `?service=` pre-selection, client validation, accessible `aria-live` state, server submission, future GA4 event hooks) |

---

## 5. Future CMS Integration Layer (`lib/content/`)

To keep components decoupled from any CMS vendor until CMS selection/implementation in a later phase:
- Define typed repository interfaces in **`lib/content/`** (`posts.ts`, `case-studies.ts`, `services.ts`, `site-settings.ts`, `real-estate.ts`) returning domain models from **`types/`**.
- During initial UI/page build phases, these loaders can read verified typed data modules in `data/` cleanly; when the CMS (e.g., upgraded Sanity `i41qhcmr` or approved alternative) connects later, only the `lib/content/*` implementation swaps—**zero changes required to route files or UI components**!
- Keep `next.config.ts` `images.remotePatterns` configured strictly for approved image hosts (e.g., `cdn.sanity.io`) and approved `redirects()` rules cleanly separated in `lib/seo/redirects.ts` once migration redirects receive explicit sign-off.
