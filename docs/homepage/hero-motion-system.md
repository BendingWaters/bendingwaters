# Homepage Hero GSAP Motion System — Phase 11 (`DEC-027`)

- **Hook**: `hooks/motion/use-hero-motion.ts`
- **Client Boundaries**: `components/sections/home-hero-motion.tsx`, `components/sections/home-hero-work-strip.tsx`, `components/motion/magnetic-cta.tsx`, `components/motion/scroll-refresh-coordinator.tsx`
- **Shared Motion Reused**: `lib/motion/gsap.ts` (`CustomEase` `"bwEditorial"`), `lib/motion/scroll-trigger.ts`, `lib/motion/easings.ts`, `lib/motion/tokens.ts`
- **Primary Motion Reference**: **WAAW Design** (`cubic-bezier(0.2, 0.7, 0.1, 1)`)

---

## 1. Core Performance, LCP & Non-Competition Invariants

1. **Strict LCP Visibility (`opacity: 1` Invariant)**: Both `[data-hero-headline]` (`<h1>`) and `[data-hero-tile-primary]` (Tile 1 — `Ama-Zuma Group`, `preload` + `fetchPriority="high"`) ship visible at `opacity: 1` in SSR HTML and **never** animate from `opacity: 0`, `visibility: hidden`, or hidden clip masks.
2. **Zero `SplitText` Overhead**: The redesigned hero keeps `SplitText` 100% excluded from `/` production chunks (`SplitText in home JS chunks: False`), preserving crisp Belleza kerning and lightweight hydration.
3. **Zero CSS vs. GSAP Transform Competition**:
   - GSAP animates strictly outer layout wrappers (`[data-hero-actions]`, `[data-hero-tile-primary]`, `[data-hero-tile-secondary]`, `[data-hero-tile-even]`).
   - Tailwind CSS owns all Level 1 interactive transitions on child controls: `<ButtonLink>` hover/active states, `<Image>` smooth `scale-[1.03]` hover/focus zoom, and non-glassmorphic caption pill `transition-[opacity,translate]` reveals.
4. **Native Scrolling Preserved**: Zero scroll-jacking (`smooth.js`/Lenis) and zero scroll-pinning (`pin: true`). The work showcase uses a native horizontal scroll rail (`scroll-px-bleed-align`) paired with smooth, focus-preserving button stepping.

---

## 2. Coordinated Choreography Breakdown

### A. One-Shot Coordinated Entrance (`mm.add({ allowMotion, reduceMotion })`)
Isolated from width breakpoints and guarded by `hasEnteredRef` (set inside `onComplete` so React 19 Strict Mode double-mount still runs cleanly while resizing across `1024px` never replays the entrance from `opacity: 0`):

| Step | Target Selector | Motion (`bwEditorial`) | Start & Duration | Cleanup |
| :---: | --- | --- | :---: | --- |
| **1** | `[data-hero-headline]` (`<h1>`) | Transform-only `y: 12px → 0` (`7px` compact); **`opacity: 1`** | `0.00s` · `0.78s` (`0.61s` compact) | `clearProps: "transform"` |
| **2** | `[data-hero-copy]` | `opacity: 0 → 1`, `y: 14px → 0` (`8px` compact) | `0.08s` · `0.57s` (`0.44s` compact) | `clearProps: "transform,opacity"` |
| **3** | `[data-hero-actions]` | `opacity: 0 → 1`, `y: 12px → 0` (`7px` compact) | `0.15s` · `0.57s` (`0.44s` compact) | `clearProps: "transform,opacity"` |
| **4** | `[data-hero-tile-primary]` *(Tile 1)* | Transform-only `y: 17px → 0` (`10px` compact); **`opacity: 1`** | `0.18s` · `0.78s` (`0.61s` compact) | `clearProps: "transform"` |
| **5** | `[data-hero-tile-secondary]` *(Tiles 2–4)* | `opacity: 0 → 1`, `y: 22px → 0`, `stagger: 0.085s` (`0.061s` compact) | `0.24s` · `0.78s` (`0.61s` compact) | `clearProps: "transform,opacity"` |
| **6** | `[data-hero-strip-meta]` | `opacity: 0 → 1`, `y: 8px → 0` | `0.36s` · `0.57s` | `clearProps: "transform,opacity"` |

Calls `scheduleScrollTriggerRefresh(0)` in `onComplete` so desktop scroll bounds sync cleanly after entrance transforms clear.

### B. Desktop-Only Vertical Counter-Drift (`mm.add({ allowMotion, isDesktop, reduceMotion })`)
- Active exclusively at `≥ 1024px` under `prefers-reduced-motion: no-preference`.
- Applies restrained `±14px` vertical scrub (`y: +14px → -14px`, `scrub: 0.6`, linear ease) to staggered even tiles (`[data-hero-tile-even]`) as the visitor scrolls past `[data-hero-strip]` — creating tactile WAAW depth between odd and even showcase tiles while `overflow-y-hidden pt-5 pb-10` eliminates any vertical clipping or 2D scroll slack.

### C. Restrained Tactile Primary Pill Pull (`<MagneticCta strength={4}>`)
- Reuses Phase 09's stationary-bounds `gsap.quickTo` wrapper (`≤ 4px`) strictly on desktop fine-pointer (`mouse`) interactions; automatically inactive on touch devices, `< 1024px`, and reduced motion.

---

## 3. Reduced-Motion & React 19 Cleanup Parity

- Both `gsap.matchMedia()` blocks include `allowMotion` and `reduceMotion` and exit immediately under `prefers-reduced-motion: reduce`.
- Caption pill vertical slide is gated with `motion-safe:translate-y-1.5` inside `[@media(hover:hover)_and_(pointer:fine)]` so reduced-motion mouse users experience pure static opacity reveals with zero vertical jump.
- Horizontal step buttons switch automatically to `behavior: "auto"` under reduced motion.
- Managed via `useGSAP({ scope: containerRef, dependencies: [], revertOnUpdate: true })` so route unmount cleanly reverts all timelines, `MatchMedia` instances, and `ScrollTrigger` hooks.
