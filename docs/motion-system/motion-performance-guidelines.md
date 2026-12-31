# Motion Performance Guidelines — Bending Waters Africa

- **Project Targets**: `LCP ≤ 2.5s`, `INP ≤ 200ms`, `CLS ≤ 0.1`, Lighthouse Performance `≥ 90`, SEO `≥ 95`.
- **Verification Disclosure**: Build-time bundle footprint and static architecture checks are verified below; live Chrome DevTools FPS traces and field Core Web Vitals remain **unverified** pending Chrome remote debugging and production deployment (never claim guaranteed 60 FPS or production CWV compliance from dev-only prototypes).

---

## 1. Compositor-Friendly Animation Properties

- **Allowed Primary Properties**: `transform` (`x`, `y`, `scale`, `rotation`, `yPercent`), `opacity`, bounded rectangular `clip-path: inset(...)`, and lightweight inline SVG `stroke-dashoffset` (`pathLength="1"`).
- **Explicitly Avoided**:
  - Layout-triggering properties (`width`, `height`, `top`, `left`, `margin`, `padding`).
  - Paint-heavy `filter: blur(...)` reveals (explicitly omitted despite WAAW CSS usage, protecting mid-tier African mobile GPUs).
  - Permanent `will-change` declarations across large DOM trees.
  - Per-frame `getBoundingClientRect()` inside `pointermove` handlers (`MagneticCta` caches stationary outer wrapper bounds once on `pointerenter`).

---

## 2. Modular Bundle Splitting & RSC Isolation

Verified directly against `.next/` production build artifacts:
- **Zero-Motion Routes Ship 0 KB of GSAP**: Inspected `.next/server/app/index.html` — zero references to `gsap`, `ScrollTrigger`, `SplitText`, or `CustomEase`. Future long-form `/blog/[slug]` articles and legal routes stay 100% GSAP-free.
- **Modular Plugin Entrypoints**:
  - `lib/motion/tokens.ts`, `easings.ts`, `presets.ts`, `types.ts`: pure SSR-safe modules (zero GSAP import).
  - `lib/motion/gsap.ts`: core `gsap` + `@gsap/react` + `CustomEase` only (used by lightweight hover/click components).
  - `lib/motion/scroll-trigger.ts`: adds `ScrollTrigger` only where scroll hooks are imported.
  - `lib/motion/split-text.ts`: adds `SplitText` only where `<TextReveal>` is imported.
  - *(Reference measurement: the dev-only `/motion-playground` route, which intentionally loads ALL three plugins plus every prototype simultaneously, compiles into one `196.3 KB` uncompressed minified client chunk `1r3xajfrjdyn7.js` — never bundled into production pages because `/motion-playground` returns `404`.)*
- **Pure RSC Child Marker**: `StaggerItem` (`components/motion/stagger-item.tsx`) has no `"use client"` directive so staggered list items keep server-rendered subtrees lean.

---

## 3. ScrollTrigger, Stagger & Layout Stability Safeguards

1. **Self-Cleaning One-Shot Triggers**: `once: true` defaults automatically kill ScrollTriggers and clear inline styles (`clearProps`) after elements enter the viewport, keeping active scroll watchers minimal.
2. **Stagger Capping**: `MAX_STAGGER_TOTAL = 0.48s` prevents large lists from blocking perceived responsiveness or creating prolonged multi-element animation waves.
3. **Coalesced Refreshes**: `scheduleScrollTriggerRefresh()` debounces into a single `requestAnimationFrame` refresh; `ScrollTrigger.config({ ignoreMobileResize: true })` eliminates mobile URL-bar jitter.
4. **Zero CLS & Zero LCP Blocking**:
   - `<MediaFrame>` reserves exact aspect ratios before hydration (`CLS = 0`).
   - Primary hero `<h1>` and LCP media render at `opacity: 1` in SSR HTML—never wrapped in delayed scroll reveals or preloaders.
5. **Mobile Damping**: Compact viewports (`< 1024px`) automatically apply `× 0.78` duration, `× 0.62` distance (`≤ 12px` horizontal cap), `× 0.72` stagger, simplify `chars → words` and horizontal wipes → scale, and disable parallax & magnetic pull by default.

---

## 4. Known Performance Risks to Monitor During Phases 10–12

- **Simultaneous `clip-path` Unveils on Large Viewports**: Limit large concurrent `ImageReveal` curtains to 2–3 frames per viewport (`HP-05` / `/work`).
- **Mounting `<ScrollRefreshCoordinator>` Globally**: Do **not** mount `<ScrollRefreshCoordinator>` in root `app/layout.tsx` (which would import `ScrollTrigger` on zero-motion blog/legal routes); mount it only inside motion-bearing route shells or layouts.
- **Unoptimised Client Media**: Large uncropped Sanity PNGs (`DEC-013`) must be replaced with `< 180 KB` WebP/AVIF plates before combining with `ImageReveal` or `Parallax`.
