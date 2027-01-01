# Accessibility, SEO & Performance Review — Phase 12

- **Phase**: Phase 12 — Homepage Visual Review and Creative Refinement
- **Date**: `2026-12-31`
- **Target Standards**: WCAG 2.2 AA · Core Web Vitals (`LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`, Lighthouse Performance `≥ 90`, SEO `≥ 95`)
- **Verification Scope Disclosure**: Combines automated headless Chromium DOM/style/CWV checks (`http://localhost:3012/` production server), compiled SSR HTML/CSS/bundle audits, and manual visual/code inspection. Automated checks do **not** constitute a full manual assistive-technology audit with NVDA/VoiceOver/JAWS; Lighthouse CLI was not installed on this workstation (no Lighthouse scores are fabricated).

---

## 1. Accessibility Review (WCAG 2.2 AA)

### A. Real Rendered Contrast Verification (Computed Directly From Chromium RGB Values)

| UI Element | Foreground | Background | Measured Ratio | WCAG 2.2 Level |
| --- | :---: | :---: | :---: | :---: |
| Hero `<h1>` (`Belleza 400`) | `#000000` | `#FFFFFF` | **`21.00:1`** | **PASS AAA** |
| Supporting Copy (`Inter 400`) | `#525252` | `#FFFFFF` | **`7.81:1`** | **PASS AAA** |
| Primary Pill CTA (`Book a consultation`) | `#FFFFFF` | `#000000` | **`21.00:1`** | **PASS AAA** |
| Primary Pill Hover | `#FFFFFF` | `#262626` | **`15.13:1`** | **PASS AAA** |
| Secondary Pill CTA (`Explore our work`) | `#000000` | `#FFFFFF` | **`21.00:1`** | **PASS AAA** |
| Secondary Pill / Button Border | `#737373` | `#FFFFFF` | **`4.74:1`** | **PASS AA (1.4.11 ≥ 3:1)** |
| Gallery Caption (`#666666`) | `#666666` | `#FFFFFF` | **`5.74:1`** | **PASS AA** |
| Caption Pill Client / Discipline | `#000000` / `#666666` | `#FFFFFF` | **`21.00:1` / `5.74:1`** | **PASS AA/AAA** |
| Keyboard Focus Ring (`:focus-visible`) | `#000000` (`2px solid`, `3px` offset) | `#FFFFFF` | **`21.00:1`** | **PASS AAA (2.4.7 / 2.4.13)** |

### B. Keyboard, Screen Reader, Motion & Theme Checks

| Accessibility Criterion | Verified Evidence (`after-report.json` & Code Inspection) | Status |
| --- | --- | :---: |
| **Skip to Main Content** | First `Tab` focus reveals `"Skip to main content"` (`180×44px`, `#000000` outline) targeting `#main-content` (`tabIndex={-1}`). | **PASS** |
| **Semantic Heading Hierarchy** | `headingOutline: [{ tag: "H1", text: "We build brands and grow businesses." }]`; `h2CountInSsrHtml: 0` (fixed hidden mobile dialog `<h2>` → `<p>` in `R8`). | **PASS** |
| **WCAG 2.5.3 Label in Name** | Work strip tile `<Link>` elements now carry `aria-label="${client} — ${discipline} case study"`, matching visible caption pills while preserving descriptive `<Image alt>` text (`R7`). | **PASS** |
| **Desktop Services Dropdown Keyboard & Reflow** | Inline DOM order (`Services` link → toggle button → panel links → `Real Estate`); `ArrowDown` focuses first link; `Escape` restores focus to toggle (`activeElementIsToggle: true`, `panelInert: true`); viewport-safe scroll (`max-h-[calc(100dvh-var(--header-height))] overflow-y-auto`, `R3`). | **PASS** |
| **Mobile Modal Dialog & Background Isolation** | `role="dialog" aria-modal="true"`; focus moves to `Close` button (`activeElLabel: "Close navigation menu"`); `Tab`/`Shift+Tab` trapped; background `<header>` carries `inert={isMobileOpen}` + `aria-hidden="true"` while open (`R8`); `Escape` & rapid toggle restore clean state. | **PASS** |
| **Touch Target Dimensions** | All interactive controls (Header CTA `44px`, Hero Pills `44px`, `MenuTrigger` `44px`, `Services` toggle `32×44px`, Work Strip Prev/Next `44×44px`, Mobile links `≥ 48px`) meet/exceed WCAG 2.5.8 (`24×24px` AA) and mobile ergonomics (`44px`). | **PASS** |
| **Reduced Motion (`prefers-reduced-motion: reduce`)** | Reload verified instant static rendering (`opacity: 1` everywhere, `evenTileTransform: "none"`), zero hover vertical pill shift (`hover-fine:motion-safe:translate-y-1.5`), instant step scrolling (`behavior: "auto"`). | **PASS** |
| **Light-Only Under OS Dark Mode** | Under `prefers-color-scheme: dark` emulation (`matchesDark: true`), `color-scheme: light only`, `bodyBg`, `sectionBg` remain `rgb(255, 255, 255)` with `#000000` ink. | **PASS** |
| **200% Zoom & 320px Reflow (WCAG 1.4.4 / 1.4.10)** | Verified `0px` horizontal overflow at `320×568` and `640×450` (200% zoom), with `rem`-based `clamp()` scaling intact. | **PASS** |
| **Manual Assistive Tech (NVDA / VoiceOver)** | Not directly executed in this headless CLI environment — recommended during pre-launch QA pass. | **UNVERIFIED (Manual AT)** |

---

## 2. SEO Verification (Preserved Phase 04/07 Architecture)

- **Single Visible SSR `<h1>`**: `"We build brands and grow businesses."` rendered at `opacity: 1` in `.next/server/app/index.html` (`h1Count: 1`).
- **Root Layout & Homepage Metadata**: `app/page.tsx` exports unique commercial `title.absolute` (`59` chars), `description` (`151` chars), `openGraph`, and `twitter` metadata. `app/layout.tsx` fallback description updated from dev placeholder to verified corporate summary (`R8`).
- **100% SSR Crawlable Links**: Header exposes all 6 primary destinations (`Services`, `Real Estate` → `/real-estate-marketing`, `Ecosystem`, `Work`, `Insights` → `/blog`, `About`), plus inline crawlable Services dropdown (10 links including `/ai`, `/smb`, `/startups`, `/enterprise`, `/real-estate-marketing`) and primary CTA (`/contact`); `<main>` exposes 7 crawlable `<Link>` destinations (`/contact`, `/work`, 4 `/work/[slug]` monographs, footer `/work`).
- **Descriptive Image `alt` Text**: All 4 verified client project `<Image>` tags ship descriptive `alt` text in SSR HTML; logo image uses decorative `alt=""` inside an `aria-label="Bending Waters Africa — Home"` link (zero duplicate announcement).
- **Deferred Pre-Launch SEO Items (Intentionally Out of Scope in Phase 12)**: `metadataBase`, `alternates.canonical`, `Organization`/`WebSite` JSON-LD, bespoke `1200×630` OG card, `app/sitemap.ts`, `app/robots.ts`, and `next.config.ts` redirects remain gated on `DEC-015`–`DEC-019`.

---

## 3. Performance Review (Localhost Production Laboratory Measurements)

Measured on the local Next.js `16.5.3` production server (`npx next start -p 3012`, `NODE_ENV=production`) via headless Chromium (`1440×900`, DPR `2`, browser cache cleared, warmed server image cache):

| Metric | Target | Measured (Localhost Lab) | Notes & Context |
| --- | :---: | :---: | --- |
| **TTFB** | — | **`66 ms`** | Static prerendered `/` route (`○ Static`) served locally. |
| **FCP** | — | **`692 ms`** | Immediate SSR HTML + preloaded fonts/CSS paint. |
| **LCP** | **`≤ 2,500 ms`** | **`692 ms`** | LCP element: Tile 1 `IMG ama-zuma-hero.webp` (`preload` + `fetchPriority="high"`). |
| **CLS** | **`≤ 0.1`** | **`0.000`** | Zero layout shift across font load, image decode, and hydration (`R1` also removed `+6.4px` even-tile transform drift). |
| **Interactive Click Frame Latency (INP Proxy)** | **`≤ 200 ms`** | **`20.3 ms`** | Measured on work-strip `Show next project` click (`requestAnimationFrame` pair). |
| **DOM Node Count** | Lean | **`418 nodes`** | Down from `422` in baseline; compact RSC tree. |
| **Document Transfer** | — | **`14.1 KB`** | Complete SSR HTML including inline crawlable nav & hero. |
| **CSS Transfer** | — | **`12.5 KB`** (`1` file) | Single Tailwind CSS v4 bundle (`source(none)` scoped strictly to app dirs). |
| **JS Transfer** | — | **`208.3 KB`** (`11` chunks) | Next.js + React 19 + core GSAP + `ScrollTrigger`; **`SplitText` excluded** (`splitTextInHomeJs: false`). |
| **Font Transfer** | — | **`93.3 KB`** (`3` `.woff2`) | Self-hosted `next/font/google`: Belleza `400`, Montserrat variable, Inter variable. |
| **Initial Images Transfer** | — | **`229.9 KB`** (`4` files) | Wordmark + Tiles 1–3 (`Tile 4` lazy-loaded off-screen; strictly `2` `<head>` preloads: wordmark + Tile 1). |
| **Dev-Only Route Protection** | `404` in prod | **`/design-system: 404`**, **`/motion-playground: 404`** | Verified via live HTTP requests against production server. |

### Laboratory vs. Field Core Web Vitals & Tooling Limitations
1. **Localhost Lab ≠ Field CrUX**: These figures were captured on a local machine (`localhost`, unthrottled loopback, zero CDN latency). Real-world Nigerian/Pan-African mobile 4G field CWV will depend on production edge hosting (Vercel/CDN), TTFB, TLS, and future Phase 13–15 sections.
2. **Cold vs. Warm First-Hit Observation**: On an uncached cold Node server boot (before `/_next/image` caches transformed WebP variants in `.next/cache/images`), initial sharp image transcode delayed first-hit paint to `~4.2s`; once cached in steady state (representative of CDN-cached production), `LCP` dropped to **`692 ms`**.
3. **Unverified Automated Suites**: `lighthouse` CLI and `axe-core` CLI were not installed in the workspace (and installing new dependencies is prohibited without approval in Phase 12). Full Lighthouse Performance (`≥ 90`) and SEO (`≥ 95`) lab runs should be executed on staging/CI once Lighthouse is available.
4. **Long Tasks Note**: Headless Chromium recorded two initial hydration/decode tasks (`300ms`, `68ms`) on a single-core throttled headless boot; keeping `HomeHero` as a pure RSC with narrow client leaves (`HomeHeroMotion`, `HomeHeroWorkStrip`, `MagneticCta`) and zero `SplitText` minimises hydration overhead as `HP-02`–`HP-08` are added in Phase 13.
