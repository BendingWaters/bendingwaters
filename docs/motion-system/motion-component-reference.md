# Motion Component & Hook Reference — Bending Waters Africa

All hooks and client wrappers use strict TypeScript (`strict: true`, zero `any`), scoped `useGSAP()` cleanup, `gsap.matchMedia()` responsiveness, and live `prefers-reduced-motion` parity.

---

## 1. Hooks (`hooks/motion/`)

| Hook | Signature | Responsibility & Cleanup |
| --- | --- | --- |
| **`useMotionPreference`** | `() => boolean` | Hydration-safe live subscription to `(prefers-reduced-motion: reduce)` via stable module-level `useSyncExternalStore`. |
| **`useMotionCapabilities`** | `() => MotionCapabilities` | Returns `{ prefersReducedMotion, isFinePointer, isDesktop }` safely after hydration with zero listener churn. |
| **`useReveal`** | `(ref, options?: RevealOptions) => void` | Single-element `fade \| up \| down \| left \| right \| scale` reveal (`opacity`-based, mobile-damped, `clearProps` on `once: true`). Auto-reverts via `useGSAP`. |
| **`useStaggerReveal`** | `(containerRef, options?: StaggerRevealOptions) => void` | Scoped group stagger targeting `[data-motion-item]` (or custom `itemSelector`) capped at `maxTotalStagger` (`0.48s`). Auto-reverts via `useGSAP`. |
| **`useTextReveal`** | `(containerRef, options?: TextRevealOptions) => void` | GSAP `3.15.1` `SplitText` (`lines \| words \| chars \| block`), `aria: "auto"`, `deepSlice: true`, descender-safe masks, auto-reverts DOM on `once: true` completion and unmount. |
| **`useImageReveal`** | `(containerRef, options?: ImageRevealOptions) => void` | WAAW `clip-path` curtains (`curtain-down \| curtain-up \| wipe-left \| wipe-right \| scale \| layered`), inner scale counter-settle, and synchronized `<figcaption>` reveal. |
| **`useParallax`** | `(containerRef, options?: ParallaxOptions) => void` | Bounded native-scroll parallax (`scrub: 0.6`, `distance ≤ 64px`) with dynamic `onRefresh` overscan scale. Disabled on `< 1024px` by default and under reduced motion. |

---

## 2. Composable Components (`components/motion/`)

### `<Reveal>` (`components/motion/reveal.tsx`)
- **Boundary**: `"use client"` leaf accepting Server Component `children`.
- **Props**: `as?: "div" | "article" | "section" | "li" | "aside"`, `direction`, `distance`, `duration`, `delay`, `ease`, `start`, `once`, `immediate`, `disabled`, `intensity`, `simulateReducedMotion`, `markers`, `className`.

### `<TextReveal>` (`components/motion/text-reveal.tsx`)
- **Boundary**: `"use client"` leaf wrapping `<Heading>` (with optional `<HeadingEmphasis>`) or `<Text>`.
- **Props**: `mode?: "lines" | "words" | "chars" | "block"`, `duration`, `delay`, `stagger`, `maxTotalStagger`, `ease`, `start`, `once`, `immediate`, `disabled`, `intensity`, `simulateReducedMotion`, `markers`, `targetSelector`, `className`.

### `<ImageReveal>` (`components/motion/image-reveal.tsx`)
- **Boundary**: `"use client"` leaf designed around Phase 08's `<MediaFrame>` (`data-motion-media-frame`).
- **Props**: `variant?: "curtain-down" | "curtain-up" | "wipe-left" | "wipe-right" | "scale" | "layered"`, `initialScale`, `revealCaption`, `duration`, `delay`, `ease`, `start`, `once`, `immediate`, `disabled`, `intensity`, `simulateReducedMotion`, `markers`, `className`.

### `<StaggerReveal>` & `<StaggerItem>` (`stagger-reveal.tsx` + `stagger-item.tsx`)
- **Boundary**: `<StaggerReveal>` is `"use client"`; `<StaggerItem>` (`components/motion/stagger-item.tsx`) is a **pure React Server Component** emitting `data-motion-item=""`.
- **Props (`StaggerReveal`)**: `as?: "div" | "ul" | "ol" | "section"`, `itemSelector`, `direction`, `distance`, `stagger`, `maxTotalStagger`, `duration`, `delay`, `ease`, `start`, `once`, `immediate`, `disabled`, `intensity`, `simulateReducedMotion`, `markers`.

### `<Parallax>` (`components/motion/parallax.tsx`)
- **Boundary**: `"use client"` overflow-clipped container wrapping inner visual media.
- **Props**: `distance`, `scrub`, `start`, `end`, `enableOnMobile`, `disabled`, `simulateReducedMotion`, `markers`, `className`.

### `<HairlineDraw>` (`components/motion/hairline-draw.tsx`)
- **Boundary**: `"use client"` `aria-hidden` monochromatic SVG hairline (`pathLength="1"`).
- **Props**: `tone?: "accent" | "subtle" | "strong"` (`"accent"` = Pure Black `text-foreground`, `"subtle"` = `text-divider`, `"strong"` = `text-border-strong`), `duration`, `delay`, `ease`, `start`, `once`, `immediate`, `disabled`, `simulateReducedMotion`, `markers`, `className`.

### `<InteractiveCardMotion>` (`components/motion/interactive-card-motion.tsx`)
- **Boundary**: `"use client"` lean core-GSAP wrapper animating descendant `[data-rig-layer]` SVG parts on mouse `pointerenter` and keyboard focus entry.
- **Props**: `disabled`, `simulateReducedMotion`, `className`, `children`.

### `<MagneticCta>` (`components/motion/magnetic-cta.tsx`)
- **Boundary**: `"use client"` lean core-GSAP wrapper (`≤ 5px` stationary-bounds `gsap.quickTo` pull on desktop fine pointers only).
- **Props**: `strength`, `disabled`, `simulateReducedMotion`, `className`, `children`.

### `<ScrollRefreshCoordinator>` (`components/motion/scroll-refresh-coordinator.tsx`)
- **Boundary**: `"use client"` route-scoped helper calling coalesced `scheduleScrollTriggerRefresh()` after `document.fonts.ready` and `usePathname()` changes. Mount only on motion-bearing routes.
