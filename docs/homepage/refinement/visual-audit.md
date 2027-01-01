# Phase 12 Visual Audit & Reference Comparison — Bending Waters Africa

- **Phase**: Phase 12 — Homepage Visual Review and Creative Refinement
- **Date**: `2026-12-31`
- **Branch**: `feature/website-redesign`
- **Scope**: Approved WAAW-inspired Production Homepage Hero (`HP-01`, `DEC-027`) and Persistent Global Header & Navigation (`GL-HEADER`, Phase 10 / `DEC-025`)
- **Primary Visual Benchmark**: Live **WAAW Design** (`https://waaw.design/`) inspected via real Chromium screenshots and computed DOM/CSS telemetry at `1440×900`, `1280×720`, and `390×844`
- **Evidence Basis**: Real headless Chromium (`chrome.exe --headless=new`, DPR `2`) baseline captures across 10 viewports + interactive states (`verification/baseline/`), live WAAW captures (`verification/reference/`), and an independent read-only adversarial code/design audit (`0` Critical, `4` High, `5` Medium, `6` Low verified findings)

---

## 1. Live WAAW Design Reference Comparison (`https://waaw.design/`)

### Verified Reference Observations (Measured Directly From Live WAAW DOM & Screenshots)

| Dimension | WAAW Design Live Observation (`1440×900` & `390×844`) | Bending Waters Africa Baseline (`HP-01` Pre-Refinement) | Refinement Direction (Subjective Recommendation Grounded in Evidence) |
| --- | --- | --- | --- |
| **Header-to-Hero CTA Grammar** | Header `"Let's talk"` and hero `"Free brand audit"` / `"View case studies"` share a unified **rounded pill** silhouette (`border-radius: 999px`), clean sentence case, and zero redundant arrows; mobile `"Menu"` button is also a matching rounded pill (`waaw-mobile-390x844.png`). | Hero used sleek rounded pills (`"Book a consultation"` / `"Explore our work"`), while desktop header right above used a sharp `4px` rectangle (`rounded-subtle`), Title Case (`"Book a Consultation"`), and a trailing arrow (`→`). Mobile `"Menu"` was also a `4px` rectangle. | Align header CTA, mobile sheet CTA, and `MenuTrigger` to the same rounded pill geometry and natural sentence case (`"Book a consultation"`) — matching `approved-creative-direction.md` (`"Pure Black primary CTA pill"`) without altering header structure. |
| **Navigation `Services` Dropdown Cue** | `"Services ⌄"` sits as one tight optical unit with minimal gap between label and chevron (`waaw-desktop-1440x900.png`). | Due to a Tailwind v4 cascade override (`xl:px-3` overriding `pr-1`) plus a `40px` centered split button, the chevron floated `~25px` right of `"Services"`, visually detaching it from its label. | Fix cascade (`pr-1 xl:pr-1`) and left-align the chevron inside a `32×44px` hit box (`6px` optical gap) while keeping split link/toggle accessibility intact. |
| **Headline Proportions & Wrapping** | `62.96px` display headline (`lh: 1.04`, `max-width: 12.5em`) breaks cleanly into 2 balanced lines on desktop (`waaw-desktop-1440x900.png`). | Belleza `<h1>` (`56.32px` at `1440px`, `lh: 1.08`) rendered cleanly in 2 lines at desktop & mobile, **but collapsed into 1 flat wide line at `768px` tablet** (`h1Lines: 1`) because `max-w-xl` (`576px`) was wider than the `40.86px` headline. | Replace fixed `max-w-xl` with font-proportional `max-w-[12.5em]` so `"We build brands and grow businesses."` (`14.06em` total width) breaks cleanly into 2 balanced lines across every width (`320px–1920px`). |
| **Supporting Copy Density & Balance** | Concise 21-word lede sits narrower than the display headline with balanced lines (`waaw-desktop-1440x900.png`). | 22-word supporting sentence in `max-w-xl` (`576px`) wrapped onto 3 lines with a short 3-word orphan (`"commercial growth across Africa."`) and reached `~70–72ch` on `768px` tablet. | Constrain to `max-w-[34rem]` (`544px`, `< 66ch`) with `text-balance` (`pretty={false}`) to form a harmonious centered pyramid directly under the condensed Belleza headline with zero orphan line. |
| **Above-the-Fold Work Strip Framing** | Staggered `3:2` full-bleed strip enters prominently in the opening viewport across desktop (`1440×900`, `1280×720`) and mobile (`390×844`). | At `1440×900`, Tile 1 bottom (`941.8px`) clipped `41.8px` below the `900px` fold, pushing its bottom-left hover caption pill out of view until scrolled; `scrollerRef` carried excess `pt-5 pb-10` padding. | Tighten hero top spacing and `scrollerRef` vertical padding (`pt-2 pb-6`, safe once ScrollTrigger hydration drift is removed) so 100% of Tile 1 + its hover caption pill sit cleanly above the `1440×900` fold. |
| **Mobile CTA Pairing & Footer Controls** | Both hero pills sit cleanly side-by-side in one compact row on mobile (`waaw-mobile-390x844.png`). | Fit side-by-side at `390px` but wrapped onto 2 stacked rows at `360px` (`350.1px > 325px`), and gallery footer triple-stacked caption → link → `< >` buttons with buttons falling below fold. | Refine compact `< 390px` pill horizontal padding (`px-4 min-[390px]:px-5.5`) so pills stay side-by-side down to `360px`, and upgrade gallery footer to a 2-row mobile grid pairing `"View all case studies →"` left and `[<] [>]` right. |

---

## 2. Structured Visual & Technical Audit Findings

All findings below were verified directly against rendered Chrome screenshots, DOM/CSS telemetry (`baseline-report.json`), compiled build artifacts, and independent read-only code review. Zero manufactured or speculative issues were logged.

### Critical Implementation Defects — **0**

None. The approved Phase 10/11 foundation had zero broken builds, zero runtime exceptions, zero hydration mismatches, zero horizontal overflow across `1920px–320px`, zero dark-mode leaks (`DEC-025`), and zero decorative label strokes (`DEC-026`).

### High-Priority Usability Issues — **4 (All Resolved in Phase 12)**

| ID | Category | Finding & Verified Evidence | Resolution |
| :---: | --- | --- | --- |
| **`H1`** | **GSAP Motion / Hydration Stability** | `hooks/motion/use-hero-motion.ts`: Desktop even-tile vertical parallax used unclamped `start: "top bottom"` with `fromTo({ y: +14 }, { y: -14 })`. Because `[data-hero-strip]` starts above the fold at `scrollY = 0`, `ScrollTrigger` initialized at progress `~0.28–0.39`, injecting an immediate **`+6.4px` downward hydration shift** (`Tile 2 y: 566.2` vs intended `559.8`) and scrubbing downward simultaneously with the upward entrance animation. | **Resolved (`R1`)** — Anchored to `sectionTrigger` (`#hero`) `start: "top top"` animating `y: 0 → -18`, locking exact `y: 0px` (`32px` stagger delta) at `scrollY = 0`. |
| **`H2`** | **Navigation Viewport Reflow** | `components/navigation/services-dropdown.tsx`: Fixed `panelRef` lacked `max-h` and `overflow-y-auto`, while `1024px` (`lg:`) columns had generous padding pushing panel height toward `540px+`. On short laptops (`1280×600–640` usable viewport) or `150%` browser zoom, bottom links and the Real Estate spotlight CTA clipped off-screen with no way to scroll. | **Resolved (`R3`)** — Added `max-h-[calc(100dvh-var(--header-height))] overflow-y-auto overscroll-contain` and refined `lg:` spacing (`468px` total height at `1024×580`, fits cleanly with scroll safety). |
| **`H3`** | **Mobile Media Caption Legibility** | `components/sections/home-hero.tsx`: On `360px` and `320px` mobile, client names had `min-w-0 truncate` while disciplines had `shrink-0`, truncating `"Ama-Zuma Group"` to `"Ama-Zuma G..."` (`baseline/mobile-360x800.png`) and `"OaksPlace Montessori"` to `"OaksPlace M..."`. Border `#E5E5E5` also gave low edge separation over `Exepath`'s pure white background. | **Resolved (`R7`)** — Reversed priority (`client` `shrink-0`, `discipline` `min-w-0 truncate`), tightened mobile pill padding (`px-3 py-1`), fixed `sm:max-w-[calc(100%-1.75rem)]`, and strengthened border (`border-soft-border shadow-xs`). |
| **`H4`** | **WCAG 2.2 SC 2.5.3 (Label in Name)** | `components/sections/home-hero.tsx`: Work-strip caption pills carried `aria-hidden="true"`, leaving `<Image alt>` as the sole `<Link>` accessible name. Three visible discipline strings (`Brand Refresh & Web`, `Brand & Digital`, `Strategic Web`) were absent from `project.alt`, creating a WCAG 2.5.3 mismatch on touch/hover and exposing 20-word photo descriptions as link labels. | **Resolved (`R7`)** — Added exact `aria-label={`${project.client} — ${project.discipline} case study`}` on each tile `<Link>` while preserving full descriptive `<Image alt>` in SSR HTML. |

### Medium-Priority Visual Refinements — **5 (All Resolved in Phase 12)**

| ID | Category | Finding & Verified Evidence | Resolution |
| :---: | --- | --- | --- |
| **`M1`** | **Header Navigation Alignment** | `components/navigation/site-header.tsx` & `site-header-fallback.tsx`: `xl:px-3` inside `NavigationLink` overrode `pr-1` on the `Services` link at `≥ 1280px`, leaving a `~25px` gap before the chevron (`baseline/desktop-1440x900.png`). | **Resolved (`R4`)** — Passed `pr-1 xl:pr-1` and refined split toggle (`min-w-8 -ml-0.5 justify-start pl-1 pr-2`), achieving a crisp `6px` optical gap mirrored in Suspense fallback. |
| **`M2`** | **Header-Hero CTA Cohesion** | `site-header.tsx`, `site-header-fallback.tsx`, `menu-trigger.tsx`, `navigation-menu.tsx`, `data/navigation.ts`: Rectangular `4px` header CTA (`Book a Consultation →`) and `4px` mobile `Menu` clashed visually with the rounded hero pills (`Book a consultation` / `Explore our work`) on the same white canvas. | **Resolved (`R4`)** — Unified header CTA, mobile sheet CTA, and `MenuTrigger` to rounded pill silhouettes and natural sentence case (`Book a consultation`). |
| **`M3`** | **Typography Wrapping & Measure** | `components/sections/home-hero.tsx`: `<h1>` collapsed to 1 flat wide line at `768px` (`baseline/tablet-768x1024.png`), and supporting copy (`max-w-xl`) produced an orphan 3rd line on desktop and exceeded `66ch` on `768px` tablet. | **Resolved (`R5`)** — Applied `max-w-[12.5em]` on `<h1>` (2 balanced lines across all 10 viewports) and `max-w-[34rem]` + `text-balance` on supporting copy. |
| **`M4`** | **Viewport Rhythm & Mobile Ergonomics** | `home-hero.tsx`, `home-hero-work-strip.tsx`, `components/ui/button.tsx`, `app/globals.css`: Tile 1 clipped `41.8px` below `1440×900`; `360px` pills stacked awkwardly; mobile gallery footer triple-stacked controls; mobile landscape (`844×390`) pushed CTAs to bottom edge. | **Resolved (`R6`)** — Tightened hero/strip vertical rhythm (`tile1FullyAboveFold: true` at `1440×900`), enabled side-by-side pills down to `360px`, upgraded footer to 2-row mobile grid (`linkAndButtonsSameRow: true`), and added `@custom-variant short-landscape`. |
| **`M5`** | **Hydration Blink & Entrance Pacing** | `hooks/motion/use-hero-motion.ts`: Above-the-fold copy, CTAs, and desktop-visible Tile 2 snapped from SSR `opacity: 1` down to `opacity: 0` on client hydration, and the entrance ran `~1.19s` post-hydration (`stripMeta` still at `opacity: 0.4865` after `1.38s`). | **Resolved (`R2`)** — Replaced `opacity: 0` snap with soft-settle `opacity: 0.35 → 1` and tightened coordinated timeline completion to `~0.86s` (`clearProps` verified empty). |

### Low-Priority Optional Improvements — **6 (All Resolved Cleanly in Phase 12)**

| ID | Category | Finding | Resolution |
| :---: | --- | --- | --- |
| **`L1`** | **Tailwind v4 Transition & Disabled Cursor** | `components/ui/button.tsx`: `transition-[...,transform]` missed Tailwind v4's CSS `translate` property used by `active:translate-y-px`, and `disabled:pointer-events-none` blocked `disabled:cursor-not-allowed`. | **Resolved (`R8`)** — Updated to `translate` and removed redundant `disabled:pointer-events-none` on native disabled buttons. |
| **`L2`** | **Responsive Image `sizes`** | `components/sections/home-hero.tsx`: `sizes` ignored CSS `max-w` caps (`330px`, `460px`) and `lg:w-[44vw]`. | **Resolved (`R7`)** — Tightened `sizes` to match every rendered tile width ceiling accurately. |
| **`L3`** | **Tailwind-First Hygiene** | Duplicate inline `style={{ paddingRight: "var(--scrollbar-compensation, 0px)" }}`, 6 repeated `[@media(hover:hover)_and_(pointer:fine)]:` prefixes, no-op `mt-0`, and redundant `py-4 pb-[max(...)]`. | **Resolved (`R8`)** — Extracted `@utility pr-scrollbar-safe` and `@custom-variant hover-fine` in `app/globals.css`; removed inline styles and dead utility classes. |
| **`L4`** | **Modal & Outline Accessibility** | `<header>` lacked `inert` / `aria-hidden` behind open mobile modal dialog (VoiceOver swipe bleed), and `NavigationMenu` used hidden `<h2>` before page `<h1>`. | **Resolved (`R8`)** — Added `inert={isMobileOpen}` & `aria-hidden={isMobileOpen || undefined}` on `<header>` and changed hidden dialog label to `<p>` (`headingOutline` now strictly starts with `<h1>`). |
| **`L5`** | **Root Layout Fallback Description** | `app/layout.tsx` fallback meta description still read `"New website under development."`. | **Resolved (`R8`)** — Replaced with verified corporate default description. |
| **`L6`** | **Next.js 16 `cacheComponents` Readiness** | `<ScrollRefreshCoordinator />` called `usePathname()` without a `<Suspense>` boundary in `app/page.tsx`. | **Resolved (`R8`)** — Wrapped in `<Suspense fallback={null}>`. |

---

## 3. Items Explicitly Preserved & Not Changed

- **Approved WAAW Hero Composition (`DEC-027`)**: Preserved unchanged — centered Pure White `#FFFFFF` layout, 6-word Belleza `<h1>`, 22-word Inter supporting statement, monochromatic pill CTA pair, zero hero dividers/eyebrows/sidebars, and edge-to-edge staggered `3:2` showcase of 4 verified Bending Waters Africa client projects in authentic full colour.
- **Global Typography Tokens**: Phase 08 `app/globals.css` fluid heading tokens (`--text-hero`..`--text-label`) were untouched.
- **Media Assets**: All 4 verified client portfolio plates (`Ama-Zuma Group`, `NIDC Foundation`, `OaksPlace Montessori`, `Exepath`) and provisional black wordmark (`public/logo_black.png`) were preserved untouched; minor right-edge pill crop on `nidc-foundation-hero.webp` and multi-frame case study mockups remain tracked under `DEC-013`, and official vector SVGs remain tracked under `DEC-009`.
- **Governance & Boundaries**: Zero dark mode (`DEC-025`), zero orange UI tokens, zero decorative label strokes (`DEC-026`), zero new npm dependencies, and zero Phase 13+ section/page builds.
