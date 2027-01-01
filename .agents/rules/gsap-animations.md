---
trigger: model_decision
description: "Apply when implementing, modifying, or reviewing animations, motion choreography, GSAP tweens/timelines, @gsap/react useGSAP(), ScrollTrigger, SplitText, or CSS transitions."
---

# GSAP & Motion Implementation Rules

Apply these rules alongside `docs/motion-guidelines.md` and `docs/motion-system/` for all animation and interactive motion work.

## Approved & Implemented Motion Stack (`lib/motion/`)

- Use `gsap` (`3.15.1`), `@gsap/react` (`2.1.2`), and the modular client-only Phase 09 entrypoints rather than direct global plugin calls:
  - `lib/motion/gsap.ts` (`ensureGsapCoreRegistered`) — core `gsap`, `useGSAP`, and `CustomEase` (`"bwEditorial"` matching CSS `--ease-editorial`).
  - `lib/motion/scroll-trigger.ts` (`ensureScrollTriggerRegistered`, `scheduleScrollTriggerRefresh`) — `ScrollTrigger` (`ignoreMobileResize: true`).
  - `lib/motion/split-text.ts` (`ensureSplitTextRegistered`) — GSAP `3.15.1` `SplitText` (`aria: "auto"`, `deepSlice: true`, `autoSplit: true`, reverting on `once: true` completion).
- Consume centralised tokens from `lib/motion/{tokens,easings,presets,types}.ts` and reuse existing hooks (`hooks/motion/*`) and wrappers (`components/motion/*`, keeping `StaggerItem` as a pure Server Component).
- **Tailwind vs. GSAP Boundary (`docs/design-system/tailwind-styling-conventions.md`)**: Use Tailwind utilities and lightweight CSS transitions (`duration-fast`, `duration-base`, `ease-editorial`, `motion-reduce:`) for static presentation, layout, responsive behaviour, and Level 1 micro-interactions; reserve GSAP for timelines, ScrollTrigger sequences, `SplitText`, image masking, parallax, and signature choreography. Do not recreate complex GSAP timelines with handwritten CSS `@keyframes`, and never put competing Tailwind `transition-transform` / `transition-opacity` / `transition-all` classes on elements actively animated by GSAP without explicit coordination. Do not introduce competing animation or smooth-scrolling libraries.

## React 19 Lifecycle & Scoping

- Author GSAP code exclusively inside `"use client"` leaf components/hooks (`components/motion/`, `hooks/motion/`). Global navigation (`hooks/motion/use-navigation-motion.ts`) uses strictly lean core `lib/motion/gsap.ts` (`gsap` + `CustomEase`), keeping `ScrollTrigger` and `SplitText` 100% excluded from global layout and zero-motion routes (such as `/blog/[slug]` and legal pages).
- Manage animations with `useGSAP(() => { ... }, { scope: containerRef, dependencies: [...], revertOnUpdate: true })`; never call `ScrollTrigger.killAll()` during individual component cleanup.
- Invoke `contextSafe(() => { ... })()` inside event handlers (never passing ref-reading callbacks to `contextSafe` during render, keeping React 19 `react-hooks/refs` clean).
- Avoid creating global animation stores or mutating `gsap.defaults()` globally.

## Accessibility, Responsiveness & Performance

- Follow the approved WAAW Design motion personality and signature direction (`docs/creative-direction/approved-creative-direction.md`, `docs/motion-system/`).
- Wrap responsive/reduced-motion setups in `gsap.matchMedia()` and **always include `allowMotion: "(prefers-reduced-motion: no-preference)"`** in conditions maps so desktop viewports match while reduced motion reverts automatically.
- Animate `opacity` and `transform` (never `visibility: hidden` / `autoAlpha: 0` on public scroll-revealed content) so off-screen copy, headings, and links remain reachable via keyboard `Tab`, screen readers, and `Ctrl+F` (`autoAlpha: 0` is strictly for closed modal/drawer overlays).
- Never hide SSR `<h1>` / LCP media behind entrance delays or preloaders; never pin on mobile (`< 1024px`); avoid `filter: blur`, layout-triggering properties, permanent `will-change`, per-frame `getBoundingClientRect()` inside `pointermove`, and animated decorative horizontal lines alongside section introductions or headings (`DEC-026`; `HairlineDraw` retired).
