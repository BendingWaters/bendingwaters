# GSAP Motion Refinement & Lifecycle Verification — Phase 12

- **Phase**: Phase 12 — Homepage Visual Review and Creative Refinement
- **Date**: `2026-12-31`
- **Reused Architecture**: Phase 09 GSAP Motion Design System (`lib/motion/{gsap,scroll-trigger,easings,tokens}.ts`, `hooks/motion/use-hero-motion.ts`, `hooks/motion/use-navigation-motion.ts`, `components/motion/{magnetic-cta,scroll-refresh-coordinator}.tsx`)
- **Plugin Isolation**: `SplitText` remains **100% excluded** from `/` production JS chunks (`splitTextInHomeJs: false`); global navigation remains strictly core `gsap` + `CustomEase` (zero `ScrollTrigger` or `SplitText`).
- **Scroll Architecture**: 100% native browser scrolling preserved (zero wheel hijacking, zero mobile or desktop scroll pinning).

---

## 1. Motion Refinements Implemented

### A. Zero-Hydration-Jump Desktop Vertical Counter-Drift (`R1`)
- **Before (`Phase 11`)**: `gsap.fromTo(evenWrappers, { y: 14 }, { y: -14, scrollTrigger: { trigger: stripRoot, start: "top bottom", end: "bottom top", scrub: 0.6 } })`. Because `stripRoot` starts above the fold at `scrollY = 0`, ScrollTrigger began at progress `~0.28–0.39`, injecting an immediate `+6.4px` downward shift on hydration and scrubbing while the entrance tween ran upward.
- **After (`Phase 12`)**: Anchored strictly to the `#hero` section root (`const sectionTrigger = root.closest("section") ?? root`) with `start: "top top"`, `end: "bottom top"`, animating `gsap.fromTo(evenWrappers, { y: 0 }, { y: -18, ease: resolveEase("easeLinear"), scrollTrigger: { ... } })`.
- **Verified Outcome**:
  - At `scrollY = 0` (`1920px`, `1440px`, `1280px`, `1024px`): `evenTileTransformAt0 === "matrix(1, 0, 0, 1, 0, 0)"` (`y === 0px` exact; `tile2StaggerDeltaPx === 32.0px`).
  - At `scrollY = 140px` (`1440×900`): `evenTileTransformScrolled === "matrix(1, 0, 0, 1, 0, -2.3507)"` — clean, immediate, proportional upward glide with zero jump.

### B. Restrained Soft-Settle Entrance Choreography (`R2`)
- **Before (`Phase 11`)**: Supporting copy, CTAs, sibling tiles (including desktop-visible Tile 2), and gallery footer dropped to `opacity: 0` on hydration and took `~1.19s` post-hydration to settle.
- **After (`Phase 12`)**: All elements remain visibly readable on SSR and during hydration (`<h1>` and Tile 1 strictly at `opacity: 1`; sibling hero elements rise gently from `opacity: 0.35 → 1`), completing cleanly in **`~0.86s`** on desktop (`~0.67s` on compact `< 1024px`):

| Step | Target Selector | Motion (`"bwEditorial"` = `0.2, 0.7, 0.1, 1`) | Start | Duration (Desktop / Compact) | Inline Style Cleanup |
| :---: | --- | --- | :---: | :---: | --- |
| **1** | `[data-hero-headline]` (`<h1>`) | Transform-only `y: 10px → 0` (`6px` compact); **`opacity: 1`** | `0.00s` | `0.624s` / `0.487s` | `clearProps: "transform"` |
| **2** | `[data-hero-copy]` | `opacity: 0.35 → 1`, `y: 11px → 0` (`7px` compact) | `0.05s` | `0.470s` / `0.367s` | `clearProps: "transform,opacity"` |
| **3** | `[data-hero-actions]` | `opacity: 0.35 → 1`, `y: 10px → 0` (`6px` compact) | `0.10s` | `0.470s` / `0.367s` | `clearProps: "transform,opacity"` |
| **4** | `[data-hero-tile-primary]` *(Tile 1)* | Transform-only `y: 14px → 0` (`9px` compact); **`opacity: 1`** | `0.12s` | `0.624s` / `0.487s` | `clearProps: "transform"` |
| **5** | `[data-hero-tile-secondary]` *(Tiles 2–4)* | `opacity: 0.35 → 1`, `y: 17px → 0`, stagger `0.064s` (`0.046s` compact) | `0.16s` | `0.624s` / `0.487s` | `clearProps: "transform,opacity"` |
| **6** | `[data-hero-strip-meta]` | `opacity: 0.35 → 1`, `y: 8px → 0` (`5px` compact) | `0.24s` | `0.470s` / `0.367s` | `clearProps: "transform,opacity"` |

### C. Clean Tailwind vs. GSAP Boundary Verified
- **GSAP owns**: Hero entrance wrappers (`[data-hero-headline]`, `[data-hero-copy]`, `[data-hero-actions]`, `[data-hero-tile-primary]`, `[data-hero-tile-secondary]`, `[data-hero-strip-meta]`), desktop even-tile vertical drift (`[data-hero-tile-even]`), desktop `<MagneticCta strength={4}>` (`gsap.quickTo`), and navigation overlay clip-path/stagger timelines (`useNavigationMotion`).
- **Tailwind CSS owns**: Level 1 hover/focus transitions (`ButtonLink` colour + fixed `translate` active press, `<Image>` `scale-[1.03]`, caption pill `transition-[opacity,translate]` under `@custom-variant hover-fine`, mobile accordion `grid-rows-[0fr|1fr]`, header transparent-to-white scroll border). Zero competing transition properties on any GSAP-animated node.

---

## 2. Animation Lifecycle Verification Matrix (Real Headless Chromium)

Every lifecycle scenario below was executed and verified in headless Chromium against the production build (`http://localhost:3012/`, `after-report.json`):

| Lifecycle Scenario | Test Method | Verified Result |
| --- | --- | :---: |
| **Initial page load (`t=150ms` & settled)** | Fresh cache-cleared load at `1440×900`, screenshot at `150ms`, style check at `1.1s` | **PASS** — `h1Opacity: 1`, `tile1Opacity: 1`, `copyOpacity: 1` at `150ms`; settled `opacity: 1` and empty `inlineTransform: ""` / `inlineOpacity: ""` across all 5 groups. |
| **Hard refresh / reload** | Repeated reloads across 10 viewports | **PASS** — Zero console errors, zero hydration warnings, consistent final state. |
| **Navigation away & browser Back** | Navigate `/` → `/contact` → `window.history.back()` to `/` | **PASS** — `pathname: "/"`, all 6 hero groups verified at `opacity: 1`, zero stuck elements. |
| **Responsive resize crossing `1024px`** | Resize `1440×900` → `900×900` → `1440×900` | **PASS** — `hasEnteredRef` prevented entrance replay; `[data-hero-copy]` stayed `opacity: 1` throughout; desktop ScrollTrigger cleanly reverted at `900px` and re-bound at `1440px`. |
| **Font & image loading** | `document.fonts.ready` + `ScrollRefreshCoordinator` wrapped in `<Suspense>` | **PASS** — All 3 font families (`Belleza`, `Montserrat`, `Inter`) loaded; `CLS = 0.000`; `scheduleScrollTriggerRefresh(0)` synced bounds cleanly. |
| **Reduced-motion preference** | Reload under `Emulation.setEmulatedMedia(prefers-reduced-motion: reduce)` | **PASS** — Instant static rendering (`opacity: 1` on all elements, `evenTileTransform: "none"`, instant step scroll, zero hover vertical jump). |
| **Rapid menu interactions (mobile & desktop)** | Desktop `Services` open → `Escape` focus restore; Mobile `Menu` open → rapid close/open/close (`70ms` intervals) | **PASS** — Desktop focus returned to toggle (`ariaExpanded: "false"`, `panelInert: true`); Mobile settled cleanly to `navState: "closed"`, `ariaHidden: "true"`, `inert: true`, `headerInertAfterClose: false`, `bodyPosition: ""`. |
| **Work-strip interactive controls & hover** | Hover Tile 1 + click Next → Previous | **PASS** — Tile 1 caption pill revealed cleanly above fold (`pillOpacity: "1"`, `pillBottom: 878.8 <= 900`); Next scrolled `0 → 636px` (`prevDisabled: "false"`); Previous returned cleanly to `0px` (`prevDisabled: "true"`). |
| **ScrollTrigger cleanup** | `useGSAP({ scope: containerRef, dependencies: [], revertOnUpdate: true })` + `gsap.matchMedia()` | **PASS** — Scoped teardown cleanly kills ScrollTrigger instances on unmount or breakpoint exit; zero global `ScrollTrigger.killAll()` calls. |
