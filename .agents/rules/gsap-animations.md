---
trigger: model_decision
description: "Apply when implementing, modifying, or reviewing animations, motion choreography, GSAP tweens/timelines, @gsap/react useGSAP(), ScrollTrigger, SplitText, or CSS transitions."
---

# GSAP & Motion Implementation Rules

Apply these rules alongside `docs/motion-guidelines.md` for all animation and interactive motion work.

## Approved Motion Stack

- Use `gsap` (`3.15.1`), `@gsap/react` (`2.1.2`), and `gsap/ScrollTrigger` for complex or scroll-driven motion.
- Use `SplitText` only after confirming its licensing and availability in the installed package.
- Use lightweight native CSS transitions for simple UI micro-interactions (hover, focus, subtle border/opacity changes).
- Do not introduce competing animation libraries or third-party smooth-scrolling libraries without explicit approval.

## React Lifecycle & Scoping

- Author GSAP code exclusively inside `"use client"` leaf components (prefer `components/motion/` for reusable motion wrappers).
- Register GSAP plugins (`gsap.registerPlugin(ScrollTrigger)`) only in client-side contexts.
- Manage animations with `useGSAP(() => { ... }, { scope: containerRef })` so selectors stay scoped and tweens/ScrollTriggers revert cleanly on unmount and navigation.
- Wrap event-driven GSAP calls (clicks, hover timelines, menu toggles) with `contextSafe()` from `useGSAP()`.
- Avoid creating unnecessary global animation stores or premature global motion abstractions.

## Accessibility, Responsiveness & Performance

- Wrap motion setups in `gsap.matchMedia()` to handle responsive breakpoints and honour `(prefers-reduced-motion: no-preference)`.
- Ensure all essential headlines, text, links, and media remain fully visible and accessible when reduced motion is active or JavaScript is unavailable—never leave SSR content permanently hidden at `opacity: 0`.
- Prefer compositor-friendly `transform` (`x`, `y`, `scale`, `rotation`) and `opacity`; avoid animating layout-triggering properties (`width`, `height`, `top`, `left`, `margin`, `padding`).
- Avoid excessive scroll pinning, layout shifts (CLS), or heavy entrance timelines that delay Largest Contentful Paint (LCP).
- Every animation must clarify visual hierarchy, narrative flow, or usability—never animate gratuitously.
