# Navigation SEO & Routing — Bending Waters Africa

- **Phase**: Phase 10 — Production Navigation and Header Development
- **Authoritative Locks**: [approved-architecture.md](../architecture/approved-architecture.md), [sitemap.md](../architecture/sitemap.md), [navigation-architecture.md](../architecture/navigation-architecture.md), [project-decisions.md](../project-decisions.md).

---

## 1. Server-Rendered Crawlability Audit

Verified directly in compiled production `.next/server/app/index.html`:
- **All 21 unique approved navigation URLs render as native `<a href="...">` anchors in initial SSR HTML** (zero JavaScript required to expose links; zero `href="#"` placeholders; zero `onClick`-only button routing).
- Closed disclosure surfaces (`ServicesDropdown` and `NavigationMenu`) remain mounted in server HTML while protected from assistive-technology clutter and keyboard focus via `inert` + `aria-hidden="true"` + `tabIndex={-1}` until activated.
- **Architectural Trade-Off Recorded (`M-06`)**: Desktop (`Primary navigation` + `ServicesDropdown`) and mobile (`NavigationMenu` `01`–`06` sheet) read from a single authoritative typed configuration (`data/navigation.ts`), rendering structurally distinct WAAW desktop vs. mobile DOM trees (`51` total `<a>` tags across root SSR including Suspense fallback template). Once the Global Footer ships in a later phase (surfacing `/blog/category/*` visibly sitewide), mobile sheet sub-links can optionally be evaluated for slimming if crawl link-density audits ever warrant it.

---

## 2. Strategic SEO Locks Preserved

1. **`/blog` URL Retained + `Insights` Public Label (`DEC-002`)**:
   - Top-level desktop and mobile navigation display **`Insights`** linking directly to **`/blog`** (never renamed to `/insights`).
   - Mobile `Insights` group also exposes the 3 approved launch category hubs: `/blog/category/real-estate-marketing`, `/blog/category/digital-marketing`, `/blog/category/branding` (omitting `seo-and-ai-search` until ≥ 3 posts qualify it for indexing per Phase 07 rules).
2. **`/real-estate-marketing` High-Authority Discoverability**:
   - Direct 1-click top-level primary link (`Real Estate` on desktop / `02 Real Estate Marketing` with `Priority Vertical` badge on mobile).
   - Dedicated dark framed **Priority Industry Vertical** spotlight panel inside the desktop `Services` descriptor dropdown.
   - Strict commercial vs. informational separation preserved: `/real-estate-marketing` (commercial agency pillar) vs. `/blog/category/real-estate-marketing` (educational guides).
3. **Services × Growth Stage × Ecosystem Separation**:
   - Core Services (`/services`, `/services/brand-strategy`, `/services/web-development`, `/services/seo-ai-search`, `/services/performance-marketing`) and rewritten `BW Labs` (`/ai`).
   - Growth Stages (`/smb`, `/startups`, `/enterprise`).
   - Ecosystem Hub (`/ecosystem`).
4. **Zero Unverified or Excluded Destinations**:
   - Zero `href="#"` traps, zero Phase 03 legacy `404` URLs (`/solutions`, `/news`, `/legal`, `/culture`, `/resources/*`), zero NP Digital remnants (`DEC-010`).
   - `/careers` omitted until HR confirms active openings (`DEC-022`).
   - WhatsApp Business link omitted until official number is confirmed (`DEC-020`).
   - Development-only preview routes (`/design-system`, `/motion-playground`) return HTTP `404` + `noindex` in production and are completely isolated from `<SiteHeader>` in development.

---

## 3. Active Route Handling (`usePathname` + `isRouteActive`)

- Uses Next.js App Router's `usePathname()` inside a `<Suspense fallback={<SiteHeaderStaticFallback />}>` boundary compatible with `cacheComponents: true` (`partialPrefetching: true`).
- Nested route matching rules in `data/navigation.ts`:
  - `/services`, `/services/*`, `/smb`, `/startups`, `/enterprise` → highlights **`Services`** (and highlights the exact child inside the dropdown; `All Services` matches `/services` exactly).
  - `/real-estate-marketing` → highlights **`Real Estate`** (and active border on the Services spotlight card).
  - `/ecosystem`, `/ecosystem/*`, `/ai` → highlights **`Ecosystem`**.
  - `/work`, `/work/*` → highlights **`Work`**.
  - `/blog`, `/blog/*` (articles, categories, pagination) → highlights **`Insights`**.
  - `/about` → highlights **`About`**.
- Clicking any internal `<Link>` closes open overlays without delaying Next.js App Router navigation; route transitions and browser Back/Forward automatically reset overlay state cleanly under Next.js 16 React `<Activity>` preservation.

---

## 4. Navigation Destination Rollout Status & Launch Dependencies

Per Section 30, Phase 10 does **not** fabricate empty placeholder pages for unimplemented routes (preventing indexable thin pages). Clicking an unimplemented route currently resolves through Next.js's built-in 404 inside `app/layout.tsx` (preserving live header navigation and Back/Forward testing). Every pending destination below is a tracked pre-launch dependency:

| Destination | Label | Rollout Priority | Current Status (End of Phase 10) | Target Build Phase / Dependency |
| --- | --- | :---: | --- | --- |
| `/` | Brand Wordmark (Home) | P1 | **Minimal Shell** *(Dev verification surface in dev; under-development holding canvas in prod)* | Phase 11 — Production Homepage |
| `/services` | Services / All Services | P1 | **Planned (Not yet built)** | Later Core Pages Phase |
| `/real-estate-marketing` | Real Estate / Real Estate Marketing | P1 | **Planned (Not yet built)** | Dedicated Pillar Phase (`DEC-014` scope & imagery) |
| `/ecosystem` | Ecosystem | P1 | **Planned (Not yet built)** | Later Core Pages Phase (`DEC-008` unit name confirm) |
| `/ai` | BW Labs — AI & Data | P1 | **Planned (Not yet built)** | Later Core Pages Phase (`DEC-022` product status) |
| `/smb`, `/startups`, `/enterprise` | For SMBs / Startups / Enterprises | P1 | **Planned (Not yet built)** | Later Core Pages Phase (`DEC-022` SMB registration) |
| `/work` | Work / Selected Work | P1 | **Planned (Not yet built)** | Portfolio Phase (`DEC-013` 3 mockups & Scott's Legal fix) |
| `/blog` & `/blog/category/*` | Insights & 3 Launch Categories | P1 | **Planned (Not yet built)** | Blog / CMS Phase (`DEC-017` Sanity export) |
| `/about` | About | P1 | **Planned (Not yet built)** | Later Core Pages Phase (`DEC-011`, `DEC-012` company facts) |
| `/contact` | Book a Consultation | P1 | **Planned (Not yet built)** | Conversion Phase (`DEC-020` SLA, WhatsApp, form routing) |
| `/services/brand-strategy`, `/services/web-development`, `/services/seo-ai-search`, `/services/performance-marketing` | 4 Specialist Service Pages | P2 | **Planned (P2 — Launch Gate)** | Either build before launch OR temporarily switch hrefs to `/services#...` anchors at Day 1 per `navigation-architecture.md` so zero `404` links ever ship! |
| `/careers` | Careers | P2 | **Omitted (Awaiting HR Confirmation)** | `DEC-022` |
