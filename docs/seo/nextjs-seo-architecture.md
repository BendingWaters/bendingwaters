# Next.js 16 Technical SEO Architecture — Bending Waters Africa

- **Specification Date**: 2026-12-29
- **Target Stack**: Next.js `16.5.3` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`), React `19.3.1`, TypeScript `5.9.3`, Tailwind CSS `4.3.3`, GSAP `3.15.1` + `@gsap/react` `2.1.2`.
- **Implementation Status**: Architectural specification only — **do not implement during Phase 04**.

---

## 1. Metadata API & Canonical Architecture

- **`metadataBase` in Root `app/layout.tsx`**:
  - Configure `metadataBase: new URL(SITE_URL)` (resolving to the single approved canonical HTTPS origin, e.g., `https://www.bendingwaters.africa` or `https://bendingwaters.africa` once canonical host preference is confirmed) so relative `alternates.canonical`, `openGraph.images`, and `twitter.images` resolve cleanly to absolute URLs.
  - Define a root `title: { default: "...", template: "%s | Bending Waters Africa" }` pattern so inner pages never accidentally inherit the raw homepage title (fixing the existing 20/32 duplicate-title defect).
- **Per-Route Static & Dynamic Metadata**:
  - Static routes (`/`, `/about`, `/services`, `/real-estate-marketing`, `/smb`, `/startups`, `/enterprise`, `/work`, `/blog`, `/contact`, legal pages) export typed `metadata: Metadata` with unique `title`, unique `description` (135–160 chars), explicit `alternates.canonical`, and route-specific `openGraph` & `twitter` fields.
  - Dynamic routes (`/work/[slug]`, `/blog/[slug]`, `/blog/category/[slug]`) export `generateMetadata()` resolving per-item title, description, canonical, `openGraph.type: "article"`, `publishedTime`, `modifiedTime`, `authors`, and featured social image (`1200×630`).
- **Indexing Controls**:
  - Support per-route and per-article `robots: { index, follow }` via Metadata API so drafts, thank-you states, filtered utility views, or thin tag archives never enter the index accidentally.
  - Ensure query-parameter variants (`?utm_*`, etc.) always emit the clean canonical URL without tracking parameters.

---

## 2. Crawl Infrastructure (`robots.ts`, `sitemap.ts`, Redirects, Error Pages)

- **`app/robots.ts`**:
  - Generate valid `/robots.txt` allowing public crawling (`allow: "/"`) while disallowing private/preview/internal paths if any are added (e.g., `/api/`), and declaring the absolute `sitemap: "${SITE_URL}/sitemap.xml"` directive.
- **`app/sitemap.ts`**:
  - Dynamically generate `/sitemap.xml` containing ONLY canonical `200 OK`, indexable URLs (core pages, `/real-estate-marketing`, verified `/work/[slug]` pages, published `/blog/[slug]` articles, and value-adding `/blog/category/[slug]` archives) with accurate `lastModified` timestamps—excluding `noindex` pages, drafts, redirected URLs, and 404s.
- **Host & Legacy Permanent Redirects**:
  - Configure single-hop permanent (`308`/`301`) edge redirects from `http://` and non-canonical host (`www` ↔ apex) to the canonical HTTPS origin—eliminating the existing `307 Temporary Redirect` and 2-hop chain.
  - Define approved legacy URL redirects (e.g., `/news → /blog`, `/blog/what-is-digital-PR → /blog/what-is-digital-pr`, `/solutions`, `/legal`) in `next.config.ts` (`redirects()` with `permanent: true`) only after Phase 04/GSC approval.
- **Proper HTTP `404` (`app/not-found.tsx`) & Error Handling (`app/error.tsx`)**:
  - Call `notFound()` whenever a dynamic slug is missing or invalid (preventing `/blog/undefined` soft/blank pages) and render a helpful branded 404 page linking back to core hubs.

---

## 3. Rendering, Caching & Next.js 16 `cacheComponents` Alignment

- **Server Components & Static Prerendering by Default**:
  - Keep all public marketing pages, `/real-estate-marketing`, case studies, and blog posts as React Server Components rendered to complete HTML on the server.
  - Leverage Next.js 16 `cacheComponents: true` with `"use cache"`, `cacheLife()`, and `cacheTag()` (plus `generateStaticParams()` for known `/work/[slug]` and `/blog/[slug]` routes) so blog articles are served from static/cached shells instead of the existing site's `Cache-Control: private, no-cache, no-store` dynamic SSR penalty.
- **Crawlable HTML Navigation & Pagination**:
  - Render all navigation dropdown links, breadcrumbs, category links, and blog pagination (`/blog`, `/blog/page/2`) as standard `<Link href="...">` anchor elements in initial HTML—never `href="#"` or `opacity-0` JS-only `"Load More"` buttons.

---

## 4. Structured Data (JSON-LD) Helper Architecture

Build a small, strongly typed server-side JSON-LD helper in `lib/seo/jsonld.ts` (during implementation phase) that safely serialises (`<script type="application/ld+json">`, escaping `<` as `\u003c`) verified schemas matching visible page content only:
- Global/Home: `Organization` + `WebSite`
- Inner pages: `BreadcrumbList`
- `/real-estate-marketing` & service pages: `Service` (+ `FAQPage` only where genuine visible FAQs exist)
- `/blog/[slug]`: `BlogPosting` / `Article` + verified author `Person`
- Never emit unverified `AggregateRating`, `Review`, or `Award` properties.

---

## 5. Media, Typography & GSAP Non-Interference Guarantees

- **Approved Typography via `next/font/google`**: Load ONLY **Belleza** (`400`), **Montserrat**, and **Inter** via `next/font/google` bound to `--font-display`, `--font-heading`, and `--font-body`—eliminating the existing site's 12 preloaded font files across 5 families and preventing FOIT/CLS.
- **Image & Video Optimisation**:
  - Use `next/image` with explicit dimensions or aspect-ratio `fill` + accurate `sizes`; reserve `priority` strictly for the single above-the-fold LCP image (never preload footer/careers images in `<head>`).
  - Never embed 10–15 MB raw MP4s or duplicate `<video>` elements 4× in the DOM; compress any future approved video, include optimised `poster` images, and lazy-load below-the-fold media.
- **GSAP SEO & CWV Safeguards**:
  - All critical headlines (`<h1>`–`<h3>`), copy, internal links, and statistics must be present with real values in initial SSR HTML—**never** render `0` placeholder counters or permanent `opacity: 0` text gated on JS execution.
  - Scope GSAP with `useGSAP({ scope })` inside `"use client"` leaf wrappers, wrap motion in `gsap.matchMedia()` respecting `(prefers-reduced-motion: no-preference)`, animate GPU-composited `transform`/`opacity` only, avoid delaying above-the-fold LCP hero visibility, and ensure semantic heading hierarchy and keyboard focus remain intact regardless of animation state.
