# Phase 12 Refinement Log — Bending Waters Africa

- **Phase**: Phase 12 — Homepage Visual Review and Creative Refinement
- **Date**: `2026-12-31`
- **Branch**: `feature/website-redesign`
- **Governance Principle**: Focused visual, interaction, accessibility, and Tailwind-first refinements preserving 100% of the project-owner-approved WAAW-inspired hero composition (`DEC-027`), light-only monochromatic palette (`DEC-025`), and decorative-stroke prohibition (`DEC-026`).

---

## Implemented Refinements (`R1`–`R8`)

### `R1` — Zero-Hydration-Jump Desktop ScrollTrigger Parallax Anchoring *(Resolves `H1`)*
- **Files Modified**: `hooks/motion/use-hero-motion.ts`
- **Change**: Replaced unclamped `trigger: stripRoot, start: "top bottom"` (`fromTo { y: +14 } → { y: -14 }`) with `sectionTrigger = root.closest("section") ?? root`, `start: "top top"`, `end: "bottom top"` animating `fromTo({ y: 0 }, { y: -18 })`.
- **Justification**: At `scrollY = 0`, `#hero` starts at `top = 0px`, guaranteeing ScrollTrigger `progress === 0` (`y === 0px`) across all desktop viewports (`1024px–1920px`). Eliminates the `+6.4px` downward hydration shift and stops parallax from fighting the upward entrance animation on page load.
- **Measured Result**: Resting desktop even-tile transform changed from `matrix(1, 0, 0, 1, 0, +6.4)` (`38.4px` stagger) to **`matrix(1, 0, 0, 1, 0, 0)`** (`32.0px` exact stagger), gliding smoothly to `-2.35px` at `scrollY = 140px`.

### `R2` — Crisp WAAW Entrance Cadence & Zero-Opacity Hydration Blink Removal *(Resolves `M5`)*
- **Files Modified**: `hooks/motion/use-hero-motion.ts`
- **Change**: Retained `opacity: 1` invariant on `<h1>` and Tile 1; shifted above-the-fold supporting copy, CTAs, sibling tiles, and gallery footer from `opacity: 0` snap-down to restrained `opacity: 0.35 → 1` soft-settle paired with shorter rises (`8–17px`), tightening full entrance completion from `~1.19s` to `~0.86s`.
- **Justification**: Prevents already-painted SSR hero copy, CTAs, and desktop-visible Tile 2 (`NIDC Foundation`) from blinking invisible during hydration on slower connections while delivering a crisper, more responsive WAAW entrance rhythm.
- **Measured Result**: At `t=150ms` (`after/entrance-t150ms-1440x900.png`), all above-the-fold hero elements render cleanly visible; upon completion, every element settles at `opacity: 1` with `inlineTransform: ""` and `inlineOpacity: ""`.

### `R3` — Desktop `ServicesDropdown` Viewport Scroll Safety & `1024px` Column Ergonomics *(Resolves `H2`)*
- **Files Modified**: `components/navigation/services-dropdown.tsx`
- **Change**: Added `max-h-[calc(100dvh-var(--header-height))] overflow-y-auto overscroll-contain` to fixed `panelRef`; tightened `lg:` spacing (`py-6 xl:py-9`, `gap-6 xl:gap-10`, `pl-6 xl:pl-8`, `gap-x-4 gap-y-1.5 xl:gap-x-5 xl:gap-y-2`).
- **Justification**: Ensures bottom Services links and the Real Estate Marketing spotlight CTA never clip unreachably below the viewport on `1280×600–720` laptops or `150%–200%` browser zoom.
- **Measured Result**: At `1024×580` (`servicesDropdownShortLaptop`), `panelClientH = 468px` fits completely inside `580px` (`fitsOrScrollsSafely: true`) and carries `overflow-y: auto` protection for even shorter viewports.

### `R4` — Header-to-Hero Visual Cohesion & `Services` Split Chevron Alignment *(Resolves `M1`, `M2`)*
- **Files Modified**: `components/navigation/site-header.tsx`, `components/navigation/site-header-fallback.tsx`, `components/navigation/menu-trigger.tsx`, `components/navigation/navigation-menu.tsx`, `data/navigation.ts`
- **Change**:
  1. Passed `className="pr-1 xl:pr-1"` to `Services` `NavigationLink` (fixing Tailwind v4 `xl:px-3` override) and tightened split chevron button to `-ml-0.5 min-h-11 min-w-8 justify-start pl-1 pr-2` (mirrored pixel-for-pixel in `SiteHeaderStaticFallback`).
  2. Unified `HEADER_PRIMARY_CTA` across desktop header, Suspense fallback, and mobile sheet to `shape="pill"` and natural sentence case `"Book a consultation"` (matching `approved-creative-direction.md`, `approved-architecture.md`, and hero primary pill).
  3. Updated `MenuTrigger` (and its static fallback mirror) to `rounded-full px-4 gap-2.5` to harmonise with the pill CTA grammar on mobile and tablet.
- **Justification**: Eliminates shape/casing dissonance between header and hero on the opening Pure White screen and restores tight Gestalt grouping between `"Services"` and its chevron while maintaining accessible hit targets (`32×44px` chevron, `44px+` CTAs/Menu).
- **Measured Result**: `servicesChevronGapPx` tightened from `~25px` to **`6px`**; desktop header CTA (`187.6×44px`, `rounded-full`, `padding: 8px 22px`) now matches the hero primary pill identically.

### `R5` — Font-Proportional Hero Headline Cap & Balanced Supporting Copy Pyramid *(Resolves `M3`)*
- **Files Modified**: `components/sections/home-hero.tsx`
- **Change**: Replaced `max-w-xl` on `#hero-heading` with WAAW-calibrated `max-w-[12.5em]`; refined supporting copy container to `max-w-[34rem]` (`544px`) with `<Text variant="body" tone="secondary" pretty={false} className="text-balance">`; removed redundant outer `max-w-2xl`.
- **Justification**: Fixed the `768px` tablet single-line headline collapse (`h1Lines: 1 → 2`), kept tablet/desktop reading measure cleanly under `66ch`, and replaced the 3-word desktop orphan line with a balanced 3-line editorial pyramid beneath the condensed Belleza headline.
- **Measured Result**: `h1Lines === 2` verified across **100% of tested viewports** (`1920px` down to `320px` + mobile landscape).

### `R6` — Above-the-Fold Rhythm, `360px` Side-by-Side CTAs, Landscape Guard & Compact Mobile Gallery Footer *(Resolves `M4`)*
- **Files Modified**: `app/globals.css`, `components/ui/button.tsx`, `components/sections/home-hero.tsx`, `components/sections/home-hero-work-strip.tsx`
- **Change**:
  1. Refined hero container padding (`pt-8 sm:pt-10 lg:pt-12 xl:pt-12 short-desktop:pt-7 short-landscape:pt-4`), copy/CTA gaps, strip top margin (`mt-8 sm:mt-10 lg:mt-11 short-desktop:mt-6 short-landscape:mt-5`), and `scrollerRef` padding (`pt-2 pb-6`).
  2. Refined `Button` `PILL_SIZE_CLASSES.sm` to `min-h-11 px-4 py-2 text-body-sm min-[390px]:px-5.5` (with hero CTA gap `gap-2.5 sm:gap-3`) so both pills sit cleanly side-by-side down to `360px` without cascade conflicts.
  3. Upgraded gallery footer to `grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 md:flex md:items-center md:justify-between md:gap-x-6` with caption spanning `col-span-2 md:col-auto` and `"View all case studies"` (`md:mr-auto`) paired on the same row as `[<] [>]`.
- **Justification**: Brings 100% of Tile 1 + its hover caption pill above the fold on `1440×900`, eliminates awkward pill wrapping on `360px` Android screens, saves `~52px` of stacked footer height on mobile, and keeps mobile landscape (`844×390`) cleanly composed.
- **Measured Result**: `tile1FullyAboveFold: true` at `1440×900` (`bottom: 893.8 <= 900`, hover pill bottom `878.8 <= 900`), `heroActionsSameRow: true` at `360px` (`342px <= 360px`), and `linkAndButtonsSameRow: true` across all 10 viewports.

### `R7` — Mobile Caption Pill Truncation Priority, Surface Contrast, WCAG 2.5.3 Label & Image `sizes` *(Resolves `H3`, `H4`, `L2`)*
- **Files Modified**: `components/sections/home-hero.tsx`
- **Change**:
  1. Switched caption pill truncation so `project.client` stays `shrink-0` and `project.discipline` uses `min-w-0 truncate`; tightened mobile padding (`px-3 py-1 sm:px-3.5 sm:py-1.5`), fixed `sm:max-w-[calc(100%-1.75rem)]`, and upgraded border/edge contrast (`border-soft-border shadow-xs`).
  2. Added explicit `aria-label={`${project.client} — ${project.discipline} case study`}` on each tile `<Link>`.
  3. Tightened `<Image sizes>` to `"(max-width: 402px) 82vw, (max-width: 639px) 330px, (max-width: 718px) 64vw, (max-width: 1023px) 460px, (max-width: 1409px) 44vw, 620px"`.
- **Justification**: Keeps Bending Waters Africa client brand names 100% intact down to `320px`, ensures crisp pill legibility over light project thumbnails (e.g., `Exepath`), satisfies WCAG 2.2 SC 2.5.3 (Label in Name), and aligns responsive image `sizes` with rendered CSS caps.
- **Measured Result**: `clientTruncated: false` across all 4 tiles on all 10 viewports down to `320px`; all 4 `<Link>` elements emit clean `case study` accessible labels while retaining full SEO `<Image alt>` text.

### `R8` — Tailwind-First Hygiene, Accessibility Hardening & Next.js 16 Defensiveness *(Resolves `L1`, `L3`, `L4`, `L5`, `L6`)*
- **Files Modified**: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `components/ui/button.tsx`, `components/navigation/site-header.tsx`, `components/navigation/navigation-menu.tsx`, `components/sections/home-hero-work-strip.tsx`
- **Change**:
  1. Added `@custom-variant hover-fine`, `@custom-variant short-landscape`, and `@utility pr-scrollbar-safe` in `app/globals.css`, eliminating duplicate inline `style={{ paddingRight }}` and 6 verbose `[@media(hover:hover)_and_(pointer:fine)]:` prefixes.
  2. Fixed `Button` Tailwind v4 `translate` transition property and native `disabled:cursor-not-allowed`.
  3. Added `inert={isMobileOpen}` & `aria-hidden={isMobileOpen || undefined}` on `<header>` during mobile modal open, and switched hidden dialog title from `<h2>` to `<p>` (`headingOutline` now strictly starts with `<h1>`).
  4. Replaced development placeholder root fallback meta description in `app/layout.tsx`.
  5. Wrapped `<ScrollRefreshCoordinator />` in `<Suspense fallback={null}>` in `app/page.tsx`.
- **Measured Result**: Zero inline `style` props in production hero/navigation JSX; `h2CountInSsrHtml: 0`; `headerInertWhileOpen: true` verified in Chrome; `tsc`, `eslint`, and `next build` all exit `0`.
