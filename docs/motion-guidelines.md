# Motion Guidelines — GSAP & Animation Architecture

## 1. Approved Animation Stack

- **Primary Engine**: `gsap` (`3.15.1`, Standard 'no charge' License) and `@gsap/react` (`2.1.2`).
- **Registered Modular Plugins (`lib/motion/`)**:
  - `lib/motion/gsap.ts` — Core `gsap` + `useGSAP` + `CustomEase` (`"bwEditorial"` = `0.2, 0.7, 0.1, 1`, matching CSS `--ease-editorial`).
  - `lib/motion/scroll-trigger.ts` — `ScrollTrigger` (`ignoreMobileResize: true`) + coalesced `scheduleScrollTriggerRefresh()`.
  - `lib/motion/split-text.ts` — GSAP `3.15.1` `SplitText` (`aria: "auto"`, `deepSlice: true`, `autoSplit: true`, auto-reverts on `once: true` completion).
- **Simple Micro-Interactions & Tailwind-First Boundary (`docs/design-system/tailwind-styling-conventions.md`)**: Tailwind CSS is responsible for static presentation, layout, responsive behaviour, and Level 1 UI micro-interactions (`duration-fast`, `duration-base`, `ease-editorial`, `motion-reduce:` modifiers, `grid-rows-[0fr|1fr]` disclosures). GSAP is responsible for complex dynamic animation (timelines, ScrollTrigger sequences, `SplitText`, image masking, parallax, staggered reveals, and signature motion). Never recreate complex GSAP animations with handwritten CSS `@keyframes`, and avoid pairing competing Tailwind `transition-transform`, `transition-opacity`, or `transition-all` utilities on elements actively tweened by GSAP without intentional coordination.
- **Restrictions**: Do **not** add competing animation libraries (e.g., Framer Motion) or third-party smooth-scrolling libraries without explicit approval.

## 2. `@gsap/react` Usage (`useGSAP`)

- Use `useGSAP()` from `@gsap/react` in `"use client"` components instead of manual `useEffect`/`useLayoutEffect` animation setup.
- Always pass a container ref via `{ scope: containerRef }` so selector queries inside `useGSAP()` remain scoped to that component and never leak across the DOM.
- Use `contextSafe()` returned by `useGSAP()` for event-triggered animations (clicks, hovers, menu toggles) so they are also tracked and cleaned up cleanly.

## 3. Plugin Registration & ScrollTrigger Conventions

- Register GSAP plugins (`gsap.registerPlugin(ScrollTrigger)`) strictly in client-side contexts (e.g., inside a client-only module or component), never during Server Component execution.
- Prefer creating ScrollTriggers inside `useGSAP()` so GSAP's context automatically reverts inline styles and kills ScrollTrigger instances on unmount or route transition.
- **Avoid Excessive Scroll Pinning**: Use `pin: true` sparingly and only when it meaningfully elevates storytelling; excessive pinning degrades mobile usability, accessibility, and scroll ergonomics.
- Trigger `ScrollTrigger.refresh()` carefully if dynamic layout changes (e.g., image/font load or collapsible panels) shift trigger positions.

## 4. Animation Lifecycle & Hydration Safety

- **Zero Global Animation State**: Avoid unnecessary global animation stores or premature global motion abstractions before concrete cross-page animation needs exist.
- **Prevent Hydration Errors**: Never read `window`, `document`, or viewport measurements during render, and do not hide SSR-rendered text permanently via inline styles that fail if JavaScript is slow or disabled.
- **Clean Teardown**: Every tween, timeline, `ScrollTrigger`, `gsap.matchMedia()` context, and event listener must revert cleanly on component unmount.

## 5. Responsive Animation (`gsap.matchMedia`)

- Use `gsap.matchMedia()` inside `useGSAP()` to tailor animations to viewport breakpoints (e.g., `(min-width: 768px)` vs `(max-width: 767px)`).
- Simplify or disable complex parallax, horizontal scroll sequences, and wide-travel choreographies on touch/mobile viewports where vertical scroll clarity and battery/CPU efficiency take precedence.

## 6. Reduced-Motion Support & Accessibility

- Always honour `(prefers-reduced-motion: reduce)` using `gsap.matchMedia()` (e.g., wrapping motion animations inside `(prefers-reduced-motion: no-preference)` and providing instant or gentle opacity-only fallbacks when reduced motion is preferred).
- **Content-First Visibility**: Essential headlines, body copy, navigation, CTAs, and SEO content must remain visible, readable, and interactive even when animations are disabled or before JavaScript hydrates.

## 7. Performance & Motion Direction

- **GPU-Composited Properties First**: Prefer animating `transform` (`x`, `y`, `scale`, `rotation`) and `opacity` (or `clip-path` carefully) rather than layout-triggering properties (`width`, `height`, `top`, `left`, `margin`, `padding`).
- **Protect Core Web Vitals**: Never delay LCP hero visibility behind long entrance timelines, avoid Cumulative Layout Shift (CLS) caused by animating unreserved space, and avoid excessive main-thread work during scroll.
- **Primary Motion Inspiration**: Draw creative motion choreography and interaction inspiration primarily from **WAAW Design** (`https://waaw.design/`), balanced with the executive clarity and restraint of **Bending Spoons** (`https://bendingspoons.com/`)—implemented originally via GSAP, `@gsap/react`, ScrollTrigger, and CSS without copying reference code or introducing unapproved libraries.
- **Approved Future Motion Vocabulary** *(Previously approved — apply selectively, never gratuitously)*:
  - Hero entrances and restrained text reveals.
  - Image masking and subtle parallax imagery.
  - Scroll-triggered section transitions and staggered content reveals.
  - Purposeful horizontal storytelling sequences (desktop-appropriate).
  - Interactive navigation transitions and tactile micro-interactions.
- **Phase 06 Approved Motion & Signature Animation Direction (`2026-12-30`, Visual Palette Amended `2026-12-31` under `DEC-025`)** *(Authoritative spec in `docs/creative-direction/approved-creative-direction.md` and `docs/creative-direction/motion-art-direction.md`)*:
  - **Approved Reference**: **WAAW Design** is explicitly approved as the primary reference for **Motion Personality** and **Signature Animation Experience** (including WAAW-inspired motion paired onto the Bending Spoons-inspired light `#FFFFFF` Hero visual composition without delaying SSR `<h1>` visibility).
  - **Approved Three-Tier Hierarchy**: **Level 1 Functional** (native CSS `160–240ms` transitions, `grid-template-rows` FAQ disclosures, transparent-to-solid white header scrolled border), **Level 2 Editorial** (GPU-composited `clip-path` image curtains, short `power3.out` / `"bwEditorial"` reveals omitting `filter: blur`, staggered reveals, restrained parallax — zero animated decorative lines alongside section introductions under `DEC-026`), and **Level 3 Signature** (1–2 rare original Bending Waters adaptations of WAAW's craft principles—interactive 5-unit ecosystem/flywheel choreography + restrained monograph curtain reveals + optional `pointerenter`/`focusin` icon responses, rendered in monochromatic black/white/greyscale). Zero scroll-pinning on mobile, zero preloaders, zero motion inside long-form `/blog/[slug]` prose.
- **Phase 07 Approved Motion Placement & Responsive IA (`2026-12-30`)**: Page- and section-level placement mapping for functional, editorial, and signature motion—along with responsive adaptations (`1920px` → `360px`) and Next.js 16 `<Activity>` state-reset rules—is aligned to `docs/architecture/approved-architecture.md` and documented in `docs/architecture/motion-placement-map.md`.
- **Phase 08 Motion-Ready Design System Foundations (`2026-12-30`, amended `2026-12-31`)**: `app/globals.css` establishes `--ease-editorial: cubic-bezier(0.2, 0.7, 0.1, 1)`, micro-interaction durations (`--duration-fast` / `--duration-base` / `--duration-editorial`), layering scale (`--z-base`..`--z-skip`), and a global `@media (prefers-reduced-motion: reduce)` CSS guardrail while keeping all SSR content visible at `opacity: 1`. All Phase 08 primitives (`Container`, `Section` with light-only `surface="light | soft"`, `EditorialGrid`, `Heading`, `Text`, `Button`, `TextLink`, `MediaFrame`) forward React 19 `ref` props cleanly for `useGSAP({ scope })` integration (`docs/design-system/`).
- **Phase 09 Implemented GSAP Motion Design System (`2026-12-30`, monochromatic & `DEC-026` updates `2026-12-31`)**: Authoritative motion architecture documented in `docs/motion-system/` (`lib/motion/*`, `hooks/motion/*`, `components/motion/*`, and dev-only `/motion-playground`). All interactive motion elements use Pure Black and greyscale tokens with zero orange or dark-theme surfaces; `HairlineDraw` and animated decorative section-intro strokes are retired under `DEC-026`. All future animations MUST consume `lib/motion/{tokens,easings,presets}` and modular registration helpers, animate `opacity`/`transform` (never `visibility: hidden` / `autoAlpha: 0` on public scroll-revealed content), include `allowMotion` in every `gsap.matchMedia()` conditions map, invoke `contextSafe()` inside event handlers (React 19 `react-hooks/refs` compliant), and isolate `<ScrollRefreshCoordinator>` strictly to motion-bearing routes so zero-motion blog/legal routes remain 100% free of `ScrollTrigger` and `SplitText`.
- **Phase 10 Implemented Production Navigation Motion (`2026-12-30`, light-only update `2026-12-31`)**: `hooks/motion/use-navigation-motion.ts` drives the global light-only mobile editorial sheet and desktop Services descriptor panel using lean core GSAP only (`lib/motion/gsap.ts` + `CustomEase` `"bwEditorial"` — zero `ScrollTrigger` or `SplitText` bundled into global layout), with single paused reversible timelines, same-frame interruption safety, synchronous visibility flips before focus transfer, and live `useMotionPreference()` reduced-motion snapping (`docs/navigation/navigation-motion-system.md`).
- Every animation must clarify hierarchy, guide attention, or strengthen narrative storytelling. Do not animate an element simply because GSAP is installed.
