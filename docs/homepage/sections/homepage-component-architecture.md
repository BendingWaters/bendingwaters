# Homepage Component Architecture — Phase 13

- **Route Entrypoint**: `app/page.tsx` (React Server Component — mounts `<ScrollRefreshCoordinator />` inside `<Suspense fallback={null}>` followed by `HP-01` through `HP-08` in exact approved order).
- **Architecture Principle**: Server Components by default; narrow `"use client"` leaves strictly for GSAP scroll/interactive motion and stateful disclosure controls; complete data/presentation separation via `types/home.ts` and `data/home-sections.ts`.

---

## 1. File Map & Component Boundaries

| File | RSC / Client | Responsibility |
| --- | :---: | --- |
| `app/page.tsx` | **RSC** | Homepage composition mounting `HomeHero` (`HP-01`, untouched) + `HomeThesisSection` (`HP-02`) through `HomeConversionSection` (`HP-08`), preserving Phase 11/12 SEO metadata. |
| `types/home.ts` | Types only | Strict TypeScript interfaces for `HP-01` (preserved intact) and `HP-02`–`HP-08` (`HomeThesisData`, `HomeEcosystemData`, `HomeCapabilitiesData`, `HomeSelectedWorkData`, `HomeRealEstateData`, `HomeInsightsData`, `HomeConversionData`). |
| `data/home-sections.ts` | Static data | Single source of truth for verified `HP-02`–`HP-08` content, deliverables, analytics metadata, and static `next/image` imports — structured cleanly for future Sanity CMS replacement without premature runtime CMS coupling. |
| `components/sections/home-hero.tsx` (+ `-motion`, `-work-strip`) | RSC + narrow leaves | **HP-01** — Preserved completely untouched from Phase 12 approval. |
| `components/sections/home/thesis-section.tsx` | **RSC** | **HP-02** — `4:8` brand manifesto & `#F5F5F5` Three-Stage Growth Arc layout. |
| `components/sections/home/thesis-arc-motion.tsx` | `"use client"` leaf | **HP-02 Motion** — Desktop `scaleX` progression track + circular node & stage stagger (`useGSAP` + `matchMedia`). |
| `components/sections/home/ecosystem-section.tsx` | **RSC** | **HP-03** — Framed `#F5F5F5` inset section header, CTAs, and SSR 5-unit quick-access bar. |
| `components/sections/home/ecosystem-showcase.tsx` | `"use client"` leaf | **HP-03 Signature Interactive** — Valid-HTML5 `5:7` unit ledger (`<h3>` wrapping `<button>`), Arrow/Home/End keyboard support, desktop hover/click specification stage + `<2 KB` SVG conduit (`matchMedia`-gated to `≥ 1024px`), toggleable mobile CSS disclosures, and explicit-activation `sr-only` status announcements. |
| `components/sections/home/capabilities-section.tsx` | **RSC** | **HP-04** — Open hairline numbered discipline ledger (`01`–`05`), distinct 3-stage track (`/smb`, `/startups`, `/enterprise`), and framed `#F5F5F5` custom-brief banner. |
| `components/sections/home/capability-icon.tsx` | **RSC** | **HP-04 Graphics** — 5 custom `1.5px` monochrome geometric SVGs instrumented with `[data-rig-layer]` for `<InteractiveCardMotion>`. |
| `components/sections/home/selected-work-section.tsx` | **RSC** | **HP-05** — Alternating monograph spreads (`16:9` lead + `1.3:1` pair + `5:7` reversed feature) with stationary-border-safe `<Parallax>`, stretched-link `<h3>` anchors, and 4-row hairline archive index. |
| `components/sections/home/real-estate-section.tsx` | **RSC** | **HP-06** — Framed `#F5F5F5` inset `7:5` Real Estate Marketing spotlight with B2B disambiguation, 3 capability pillars, pill CTAs, architectural elevation schematic (`<ImageReveal>` on non-interactive graphic only), and transparent cross-sector proof links. |
| `components/sections/home/insights-section.tsx` | **RSC** | **HP-07** — WAAW `1.3:1` magazine spread with monochrome AEO/GEO cover graphic, 3 hairline-divided articles, `<time dateTime>`, stretched-link titles, and Real Estate guides bridge. |
| `components/sections/home/conversion-section.tsx` | **RSC** | **HP-08** — Centered framed `#F5F5F5` inset closing statement, pill CTA pair, and verified email/HQ contact strip. |

---

## 2. Reused Phase 08 & Phase 09 Primitives

Zero redundant styling abstractions or duplicate animation wrappers were introduced. Every section composes existing primitives:
- **Layout & Typography (`components/layout/`, `components/typography/`, `components/ui/`)**: `Section`, `Container`, `EditorialGrid`, `Heading`, `Text`, `SectionLabel`, `ButtonLink` (`shape="pill"`), `TextLink`, `Divider`.
- **Motion (`components/motion/`, `lib/motion/`)**: `Reveal`, `TextReveal`, `ImageReveal`, `StaggerReveal`, pure-RSC `StaggerItem`, `Parallax`, `InteractiveCardMotion`, `MagneticCta`, `ScrollRefreshCoordinator`.

---

## 3. Hardened Phase 09 Hooks (`hooks/motion/`)

During Phase 13 browser lifecycle testing and independent review, a GSAP `3.15.1` `ScrollTrigger` edge case (`TypeError: Cannot read properties of undefined (reading 'end')` inside `ScrollTrigger.js` during `_onMediaChange` when resizing across `1024px` after `once: true` triggers completed) was identified and resolved across `useReveal`, `useStaggerReveal`, `useImageReveal`, and `useTextReveal`:
- Track `hasRevealedRef` set strictly in `onComplete` (preserving React 19 Strict Mode compatibility and preventing premature `SplitText` `autoSplit` leaks).
- Revert `SplitText` defensively in `onSplit` if `once && hasRevealedRef.current`.
- Reset `hasRevealedRef` cleanly via an option-signature ref whenever interactive props change (preserving `/motion-playground` live controls).
- Keep live `isCompact` responsive breakpoint detection in `gsap.matchMedia()` while skipping dead `once: true` triggers for elements already scrolled past above the viewport (`getBoundingClientRect().bottom < 0`).
