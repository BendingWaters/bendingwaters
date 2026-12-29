# Motion Guidelines — GSAP & Animation Architecture

## 1. Approved Animation Stack

- **Primary Engine**: `gsap` (`3.15.1`) and `@gsap/react` (`2.1.2`).
- **Scroll Choreography**: `gsap/ScrollTrigger` (bundled with `gsap`).
- **Text Splitting**: `SplitText` only after licensing terms and local package availability are explicitly verified.
- **Simple Micro-Interactions**: Native CSS transitions (hover states, focus rings, subtle link underlines) where GSAP would be unnecessary overhead.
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
- **Approved Future Motion Vocabulary** *(apply selectively, never gratuitously)*:
  - Hero entrances and restrained text reveals.
  - Image masking and subtle parallax imagery.
  - Scroll-triggered section transitions and staggered content reveals.
  - Purposeful horizontal storytelling sequences (desktop-appropriate).
  - Interactive navigation transitions and tactile micro-interactions.
- Every animation must clarify hierarchy, guide attention, or strengthen narrative storytelling. Do not animate an element simply because GSAP is installed.
