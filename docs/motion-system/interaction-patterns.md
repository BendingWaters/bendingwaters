# Interaction Patterns, Navigation Motion & Page Transitions

---

## 1. Level 01 Functional Interactions (CSS First)

Simple micro-interactions stay in native CSS (`app/globals.css` & Phase 08 primitives) with zero GSAP overhead:
- **Buttons (`Button` / `ButtonLink`)**: `240ms` `--ease-editorial` monochromatic transitions (Pure Black `#000000` ↔ Hover Black `#262626` with `#FFFFFF` text; White secondary button ↔ Pure Black inversion), `translate-y-px` active press feedback, `1.5px` directional arrow glide (`translate-x-1`), and `≥ 44px` (`48px` default) touch targets.
- **Links (`TextLink`)**: Always underlined in inline prose (Pure Black `#000000`, `21:1` AAA), `160–240ms` greyscale colour/decoration glides, and visible Pure Black `:focus-visible` outlines (`2px solid`, `3px` offset).
- **FAQ Disclosures**: Native CSS `grid-template-rows: 0fr → 1fr` (`300ms` `--ease-editorial`) keeping all answers in crawlable SSR HTML.
- **Touch Parity**: Never require hover to reveal essential text, links, or controls.

---

## 2. GSAP-Enhanced Tactile Patterns (Opt-In)

### A. Full-Card Icon Micro-Choreography (`<InteractiveCardMotion>`)
- **Inspiration**: WAAW Design's `glass-motion.js` (`pointerenter` + keyboard `focusin` parity).
- **Mechanics**: Uses lean core GSAP (`lib/motion/gsap.ts`, zero ScrollTrigger/SplitText). Hovering anywhere on the card with a mouse (`pointerType === "mouse"`) **or** moving keyboard focus into a real focusable control inside the card triggers a coordinated timeline across `[data-rig-layer]` inline SVG sub-elements, clearing inline transforms on settle.
- **Accessibility**: Disabled automatically under `prefers-reduced-motion: reduce`; intra-card focus moves do not spuriously re-trigger.

### B. Isolated Magnetic CTA Prototype (`<MagneticCta>`)
- **Inspiration**: WAAW Design's `goo.js` adapted safely to `transform`-only `gsap.quickTo("x" | "y")` (never mutating `border-radius` or layout).
- **Safeguards**:
  - Measures a stationary outer bounds wrapper (cached on `onPointerEnter`) while transforming an inner child (`≤ 5px` hard cap), preventing per-frame layout reads and hover-edge oscillation.
  - Gated strictly to `isDesktop && isFinePointer && !prefersReducedMotion`; resets cleanly on `pointerleave`, `pointercancel`, and `blur`.
  - Preserves native browser cursor—**no global custom cursor**.
- **Recommendation**: Keep opt-in strictly for 1 flagship primary CTA per viewport (e.g., Hero / Final CTA) pending project owner review on `/motion-playground`.

---

## 3. Phase 10 Navigation Motion Foundations

Validated via `app/motion-playground/_prototypes/navigation-timeline-prototype.tsx` (strictly isolated — NOT production navigation):
1. **Single Paused Reversible Timeline**: Build one paused timeline (`tl.play()` to open, `tl.timeScale(1.25).reverse()` to close) so rapid interrupted open/close clicks reverse smoothly from the exact current progress without creating conflicting tweens.
2. **Focus Timing & `aria-hidden` Safety**:
   - Flip sheet `visibility: "visible"` synchronously before focusing the first focusable control on open (preventing silent `.focus()` drops while `autoAlpha: 0`).
   - Restore focus synchronously to the menu trigger button *before* setting `aria-hidden="true"` on close (avoiding Chromium's blocked `aria-hidden` focus error).
   - Trap `Tab` / `Shift+Tab` inside `role="dialog" aria-modal="true"` and support `Escape` + backdrop dismissal.
3. **Next.js 16 `<Activity>` Route Reset**: Because `cacheComponents: true` preserves hidden route state via React `<Activity>`, Phase 10's production navigation controller must observe `usePathname()` and snap closed cleanly on route changes.
4. **Reduced Motion**: Set `tl.progress(isOpen ? 1 : 0).pause()` for instantaneous open/close parity.

---

## 4. Next.js 16 App Router Page Transition Strategy (Section 28)

### Architectural Recommendation: Non-Blocking Route-Entry Choreography (No Click-Intercepting Exit Curtains)
- **Installed Next.js `16.5.3` Reality**: With `partialPrefetching: true` and `cacheComponents: true`, App Router navigations prefetch static shells and swap routes near-instantly. Intercepting every `<Link>` click to delay navigation for a 500ms global exit curtain degrades **INP (`≤ 200ms`)**, conflicts with native browser back/forward bfcache and scroll restoration, and relies on fragile non-standard router wrapping.
- **Recommended Pattern for Phases 10–12**:
  1. Preserve native Next.js `<Link>` instant navigation, native scroll restoration, and browser back/forward behaviour.
  2. Keep every route's primary `<h1>` and LCP visual immediately visible at `opacity: 1` in SSR HTML.
  3. Apply crisp, non-blocking **secondary entry settles** (`0.42s–0.65s`, `bwEditorial`) on supporting metadata/hairlines/below-fold modules via `<Reveal>` / `<HairlineDraw>`, coordinated by `<ScrollRefreshCoordinator>` on motion-bearing routes.
  4. Provide zero-delay instant rendering under `prefers-reduced-motion: reduce`.
