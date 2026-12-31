# Motion Intelligence & Interaction Inventory

- **Research Date**: 2026-12-30
- **Primary Motion Reference**: WAAW Design (`https://waaw.design/`)
- **Secondary Reference**: Bending Spoons (`https://bendingspoons.com/`)
- **Evidence Basis**: **Verified observations** extracted directly from WAAW's `site.css` (`226,969` B — 50 `@keyframes`, 25 `prefers-reduced-motion` blocks, transition & `clip-path` rules) and 6 JS modules (`site.js`, `glass-motion.js`, `goo.js`, `smooth.js`, `illo.js`, `landscape.js`), plus Bending Spoons' HTML (`data-nav-theme`, class attributes) and compiled CSS chunks (3 `@keyframes`).
- **Important Disclosure**: Live animated frame feel, runtime smoothness, and screen recordings are **Unverified (Chrome remote debugging unavailable)**; all durations, curves, triggers, and mechanisms reported below come verbatim from verified public CSS/JS source rather than guesswork. **Proposed GSAP approaches are implementation proposals for Bending Waters Africa—not claims about the reference websites' underlying libraries (neither WAAW Design nor Bending Spoons uses GSAP).**

---

## 1. Verified Reference Motion Architecture Summary

- **WAAW Design (`https://waaw.design/`)**:
  - **Core Motion Philosophy**: Tactile, restrained, physics-informed choreography with **zero third-party animation dependencies** (`/* WAAW Design — v3 site behaviour. No dependencies. */`).
  - **Verified Easing Signatures**:
    - Primary decelerating editorial curve: `--ease: cubic-bezier(0.2, 0.7, 0.1, 1)` (fast crisp intent, long velvet settle — analogous to GSAP `power3.out` / `expo.out` hybrid).
    - Soft state/surface curve: `--ease-soft: cubic-bezier(0.4, 0, 0.2, 1)` (material ease-in-out for theme/opacity/colour transitions).
  - **Accessibility Maturity**: **25 dedicated `@media (prefers-reduced-motion: reduce)` blocks** in CSS plus explicit reduced-motion gates in every interactive JS module (`glass-motion.js`, `smooth.js`, `goo.js`, `illo.js`, `landscape.js`, `site.js`).
- **Bending Spoons (`https://bendingspoons.com/`)**:
  - **Core Motion Philosophy**: Minimal, restrained institutional polish (`rotateY-infinite`, `spin`, `pulse` CSS keyframes; scroll-tracked header contrast via `data-nav-theme`; Lottie illustrations on subpages).
  - **Identified Risk to Avoid**: Shipping `<h1>` with `opacity-0` in SSR HTML delays perceived text readiness if JS/hydration stalls.

---

## 2. Detailed Motion Intelligence Inventory

### M01 — Staggered Editorial Scroll Reveal (`data-reveal`)
- **Reference & URL**: WAAW Design (`https://waaw.design/`, all pages)
- **Trigger**: `IntersectionObserver` (`threshold: 0.12` to `0.6` in `site.js`)
- **Animated Elements**: Section headings, editorial paragraphs, cards, proof rows
- **Starting → Ending State**: Subtle offset + lower opacity/softness → settled resting position (`opacity: 1`, `transform: none`, `filter: none`), staggered by custom CSS delay `var(--d, 0ms)`
- **Movement Direction**: Upward / vertical settle
- **Verified Timing & Easing**: `opacity 1s var(--ease) var(--d, 0ms), transform 1.1s var(--ease) var(--d, 0ms), filter 1s var(--ease) var(--d, 0ms)`
- **Scroll Relationship**: One-shot viewport entrance (not scroll-scrubbed)
- **Responsive & Reduced-Motion**: Preserved across viewports; disabled cleanly under `prefers-reduced-motion: reduce`
- **UX Purpose**: Paces reading rhythm and adds editorial poise without blocking scannability
- **Perf / A11y Note**: **Caution on `filter: blur(...)` animation**—animating `filter` triggers expensive repaints on lower-end mobile devices; omit `filter` in Bending Waters Africa's build and animate strictly GPU-composited `transform` + `opacity`. Also ensure above-the-fold LCP elements are visible immediately (never hidden waiting for JS).
- **Proposed GSAP Approach**: Scoped leaf Client Component using `useGSAP()`, `gsap.from()` with `y: 24, opacity: 0`, `duration: 0.85`, `ease: "power3.out"`, `stagger: 0.08`, `ScrollTrigger` (`once: true`, `start: "top 86%"`), wrapped inside `gsap.matchMedia()` so `prefers-reduced-motion: reduce` skips transforms entirely.
- **Complexity**: Low

---

### M02 — Architectural `clip-path` Image & Panel Mask Reveals
- **Reference & URL**: WAAW Design (`https://waaw.design/work`, `/work/baseline-case-study`, `/work/roots-by-hanan-case-study`, `/web-design-dubai`)
- **Trigger**: Scroll viewport entrance / interactive reveal state
- **Animated Elements**: Editorial photography frames, case-study panels, comparison wipes
- **Starting → Ending State**: `clip-path: inset(0 0 100% 0)` → `clip-path: inset(0 0 0 0)` (vertical curtain unveil), or horizontal wipe `clip-path: inset(0 calc(100% - var(--wipe)) 0 0)` / `inset(0 100% 0 0)`
- **Movement Direction**: Top-to-bottom curtain reveal or left-to-right architectural wipe
- **Verified Timing & Easing**: `clip-path 0.7s var(--ease)` (paired with subtle inner image scale `transform 0.8s–1.2s var(--ease)`)
- **Scroll Relationship**: One-shot entrance on scroll; paired optionally with restrained image counter-scale
- **Responsive & Reduced-Motion**: Works reliably on all viewports; simplified to instant visibility or fast opacity fade under `prefers-reduced-motion`
- **UX Purpose**: Evokes an architectural print spread unveiling photography—far more distinctive than generic fade-in cards
- **Perf / A11y Note**: `clip-path: inset(...)` is composited smoothly on modern browsers and does not cause CLS because the image container reserves its exact aspect ratio upfront.
- **Proposed GSAP Approach**: `gsap.timeline({ scrollTrigger: { trigger, start: "top 82%", once: true } })` combining `fromTo(frame, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.85, ease: "power3.out" })` and subtle inner image `from(img, { scale: 1.08, duration: 1.1, ease: "power3.out" }, 0)` via `useGSAP()` + `gsap.matchMedia()`.
- **Complexity**: Low–Medium

---

### M03 — Case Study Monograph Opening Sequence (`.cs-intro` / `data-cs-intro`)
- **Reference & URL**: WAAW Design (`/work/roots-by-hanan-case-study`, `/work/southtip-case-study`, `/work/baseline-case-study`)
- **Trigger**: Initial page load + scroll cue on case study pages
- **Animated Elements**: Monograph title lockup, opening hero frame, scroll cue indicator
- **Verified Keyframes**: `@keyframes cs-intro-in`, `@keyframes cs-intro-up`, `@keyframes cs-cue`
- **Movement Direction**: Subtle upward entrance + pulsing/gliding scroll cue
- **Scroll Relationship**: Immediate page entrance transitioning into smooth monograph scroll
- **Responsive & Reduced-Motion**: Simplified entrance on compact viewports; reduced-motion disables continuous cue loop
- **UX Purpose**: Establishes immediate gallery prestige on portfolio detail pages before diving into deliverables
- **Perf / A11y Note**: Must keep the visible `<h1>` and primary hero `next/image` (`priority`) immediately present in SSR HTML without `opacity: 0` trap or `sr-only`-only visible title.
- **Proposed GSAP Approach**: Mount timeline inside `useGSAP()` running subtle `y` stagger on secondary metadata/scroll cue while keeping `<h1>` and LCP image immediately visible for `< 2.5s` LCP.
- **Complexity**: Low–Medium

---

### M04 — Full-Card Spring Icon Micro-Choreography (`glass-motion.js`)
- **Reference & URL**: WAAW Design (`https://waaw.design/`, service cards & process rows)
- **Trigger**: `pointerenter` **AND** `focusin` on the parent card/row (so the entire card triggers the icon—not just hovering a tiny 24px glyph)
- **Animated Elements**: Multi-layer inline SVG parts (`data-rig-layer`), staggered across neighbouring cards via `data-glass-delay`
- **Starting → Ending State**: Resting icon layers → coordinated spring push, tilt/swing, and elastic settle
- **Verified Technical Behaviour**: Built with Web Animations API keyframes in `glass-motion.js` (`2.2 KB`); *"With reduced motion on, nothing moves."*
- **Responsive & Reduced-Motion**: Desktop pointer hover + keyboard `focusin` anywhere; skipped on touch-only hover (`@media (hover: hover)`) and disabled under `prefers-reduced-motion`
- **UX Purpose**: Rewards curiosity and makes service cards feel handcrafted while giving keyboard users the exact same tactile feedback as mouse users!
- **Perf / A11y Note**: Zero layout impact (`transform`-only on small SVG groups); exemplary keyboard parity (`focusin`).
- **Proposed GSAP Approach**: Scoped `useGSAP()` hook on interactive cards firing lightweight `gsap.timeline()` with `ease: "back.out(1.7)"` or `elastic.out(1, 0.5)` on SVG sub-layers upon `onPointerEnter` / `onFocus`, gated by `gsap.matchMedia()` (`(prefers-reduced-motion: no-preference)`).
- **Complexity**: Medium

---

### M05 — Tactile Pill / CTA Magnetic Edge Pull (`goo.js`)
- **Reference & URL**: WAAW Design (`https://waaw.design/` pill buttons)
- **Trigger**: `pointerover`, `pointermove`, `pointerout`, `pointerdown`, `pointerup`
- **Animated Elements**: Primary CTA pills and interactive chips
- **Verified Technical Behaviour**: Tracks pointer proximity (`-1..1`) and velocity (`px/ms`) along button edges; pushes nearest edge slightly outward toward cursor and softens corner curve, settling back elastically on exit (`goo.js`, `7.5 KB`)
- **Responsive & Reduced-Motion**: Pointer-only (`@media (hover: hover) and (pointer: fine)`); disabled on touch screens and under `prefers-reduced-motion`
- **UX Purpose**: Gives high-value conversion buttons (*"Start a Project"*, *"Book a Consultation"*) unmistakable tactile luxury without distracting from reading
- **Perf / A11y Note**: Use `gsap.quickTo()` on `x`/`y` transforms (never mutate border-radius/layout properties every frame) to keep INP well under `200ms` and prevent main-thread jank.
- **Proposed GSAP Approach**: Lightweight reusable `<MagneticButton>` leaf component using `useGSAP()` + `gsap.quickTo(el, "x", { duration: 0.4, ease: "power3.out" })` / `"y"` restricted to `min-width: 1024px` + fine pointer + `no-preference` reduced motion via `gsap.matchMedia()`.
- **Complexity**: Medium *(Explore through a future prototype)*

---

### M06 — Smooth CSS Grid-Rows Accordion & Disclosure (`.faq`)
- **Reference & URL**: WAAW Design (`/`, `/branding-dubai`, `/web-design-dubai`)
- **Trigger**: Click / Enter / Space on FAQ button trigger
- **Animated Elements**: FAQ answer wrapper + icon rotation (`transform 0.3s–0.45s var(--ease)`)
- **Verified Timing & Easing**: `grid-template-rows 0.55s var(--ease)` + `opacity 0.4s var(--ease)`
- **Scroll Relationship**: User-triggered interaction (independent of scroll)
- **Responsive & Reduced-Motion**: Identical reliability on mobile & desktop; instant open/close when reduced motion is enabled
- **UX Purpose**: Silky height expansion without brittle `max-height` hacks or JS height measurement
- **Perf / A11y Note**: All FAQ copy remains in crawlable HTML (`aria-expanded`, `aria-controls`); pure CSS avoids unnecessary GSAP overhead.
- **Proposed Implementation Approach**: Native CSS `grid-template-rows: 0fr → 1fr` + Tailwind transition (no GSAP required for simple UI disclosure per project motion guidelines).
- **Complexity**: Low

---

### M07 — Precision Hairline SVG Line & Stroke Drawing
- **Reference & URL**: WAAW Design (`site.css` — process diagrams, editorial dividers, squiggle emphasis)
- **Trigger**: Scroll viewport entrance (`IntersectionObserver`)
- **Animated Elements**: Inline SVG vector strokes, process connectors, subtle underline accents
- **Verified Timing & Easing**: `stroke-dashoffset 1.8s var(--ease) var(--d, 0ms)` (long diagram draw) and `0.35s var(--ease)` (interactive icon ticks)
- **Scroll Relationship**: One-shot scroll reveal or subtle scroll-linked progress
- **Responsive & Reduced-Motion**: Scales cleanly at any DPI; immediately rendered complete (`stroke-dashoffset: 0`) under `prefers-reduced-motion`
- **UX Purpose**: Communicates precision, system thinking, and editorial craftsmanship—especially suited to Bending Waters Africa's 3-stage framework (*Foundation → Process → Flight*) and 5-unit flywheel diagram
- **Proposed GSAP Approach**: Native `stroke-dasharray` / `stroke-dashoffset` animated cleanly via `gsap.fromTo()` + `ScrollTrigger` inside `useGSAP()` (no paid `DrawSVGPlugin` needed for clean hairline paths).
- **Complexity**: Low–Medium

---

### M08 — Continuous Client / Partner Marquee with Reduced-Motion Grid Fallback (`.brand-loop`)
- **Reference & URL**: WAAW Design (`/`)
- **Trigger**: Continuous loop on load (`@keyframes brand-loop`)
- **Animated Elements**: Horizontal client logo strip (with `aria-hidden` duplicated track for seamless loop)
- **Verified Reduced-Motion Behaviour**: **Exemplary CSS pattern**: `@media (prefers-reduced-motion: reduce)` removes edge mask, stops animation (`animation: none`), wraps `.brand-logos` into a clean static multi-row grid (`flex-wrap: wrap; row-gap: 24px`), and hides the duplicate track (`[aria-hidden] { display: none }`)!
- **UX Purpose**: Conveys verified client breadth calmly without demanding vertical screen height
- **Proposed Implementation Approach**: Pure CSS keyframe loop + pause-on-hover/focus + exact WAAW reduced-motion static grid fallback (zero JS needed; avoids Bending Waters' current triple-duplicated DOM mess).
- **Complexity**: Low

---

### M09 — Editorial Surface & Scroll-Adaptive Navigation Theme Transitions
- **Reference & URL**: WAAW Design (`body` surface transition `0.4s var(--ease-soft)`) + Bending Spoons (`data-nav-theme="dark" | "light" | "green"`)
- **Trigger**: Scroll entering a section with an inverted background tone (light canvas ↔ dark inset panel)
- **Animated Elements**: Fixed/sticky header text, logo polarity, border hairline, and CTA contrast
- **Verified Timing & Easing**: `background-color 0.4s var(--ease-soft), color 0.4s var(--ease-soft)`
- **UX Purpose**: Guarantees WCAG AA header legibility across light editorial spreads and dark portfolio chapters without slapping a heavy opaque bar over everything
- **Proposed GSAP Approach**: `ScrollTrigger.create()` watchers on `[data-nav-theme]` sections toggling a lightweight React state or `data-theme` attribute on `<header>` inside `useGSAP()`, smoothly transitioned via CSS `transition-colors duration-300`.
- **Complexity**: Low–Medium

---

### M10 — Reference Techniques Explicitly Flagged as Non-Standard / Avoid Without Approval

| Reference Module | Source | Verified Mechanism | Why Flagged for Bending Waters Africa | Approved-Stack Alternative |
| --- | --- | --- | --- | --- |
| **Custom Wheel-Glide Smooth Scroll (`smooth.js`)** | WAAW Design (`5.5 KB`) | Intercepts `wheel` events to interpolate scroll momentum | Project rules explicitly prohibit adding smooth-scrolling libraries (e.g., Lenis) or scroll-hijacking without approval; custom wheel interceptors risk mobile/trackpad friction and INP issues. | Use native browser scrolling + crisp `ScrollTrigger` choreography (`scrub: 0.6` only on isolated decorative parallax if approved) and native `scroll-behavior` respecting reduced motion. |
| **WebGL 3D SDF Icon Raymarching (`illo.js`)** | WAAW Design (`74.9 KB`) | Real-time GLSL raymarched 3D icons (`webglcontextlost`, `pointermove`) | Project rules prohibit WebGL/Three.js without explicit approval; high GPU/battery cost on mid-tier African Android devices. | Crisp vector SVG illustrations + subtle GSAP 2D transform/layered parallax (`glass-motion`-style choreography). |
| **3D Blender Canvas Footer Scene (`landscape.js`)** | WAAW Design (`42.1 KB`) | Canvas + Blender skyline renders + camel sprite sheet | Heavy custom 3D production dependency + canvas-only artwork offers zero SEO value and high maintenance cost. | Refined typographic footer with subtle hairline African/Lagos architectural SVG motif (lightweight, crisp at all DPIs). |
| **Lottie Runtime Animations** | Bending Spoons (`/`, `/careers`) | JSON vector player | Adds an unnecessary competing animation runtime alongside GSAP. | Native SVG + GSAP `useGSAP()` timelines or pure CSS animations. |
| **SSR `opacity-0` Hero `<h1>`** | Bending Spoons (`/`) | Ships hero `<h1>` invisible in initial HTML | Hurts LCP and risks invisible text if JS fails/delays. | Always ship hero `<h1>` visible in initial SSR HTML; animate secondary entrance polish safely without hiding primary copy. |

---

## 3. Core GSAP Governance Reminders for Future Phases

Every interaction selected in Phase 06+ must obey `.agents/rules/gsap-animations.md` and `docs/motion-guidelines.md`:
1. Scope all GSAP code inside small leaf `"use client"` wrappers using `useGSAP({ scope: containerRef })` — never convert entire pages or layouts into client components.
2. Register `ScrollTrigger` in client contexts only (`gsap.registerPlugin(ScrollTrigger)`).
3. Wrap responsive & accessibility branches inside `gsap.matchMedia()` so mobile viewports receive simplified, battery-friendly choreography and `prefers-reduced-motion: reduce` disables non-essential motion completely.
4. Keep **100% of core text, headings, links, and structured data** present and readable in server-rendered HTML with zero JavaScript.
