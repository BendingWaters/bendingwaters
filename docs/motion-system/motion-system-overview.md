# Motion System Overview — Bending Waters Africa

- **Phase**: Phase 09 — GSAP Motion Design System and Animation Architecture
- **Date**: `2026-12-30` *(Monochromatic Visual Tokens Updated `2026-12-31` under `DEC-025`)*
- **Status**: **IMPLEMENTED, AMENDED FOR LIGHT-ONLY MONOCHROME & BUILD-VERIFIED** *(see [motion-system-verification.md](motion-system-verification.md))*
- **Authoritative Creative Reference for Motion & Signature Animation**: **WAAW Design** (`https://waaw.design/`), implemented originally using **GSAP `3.15.1`**, **`@gsap/react` `2.1.2`**, **`ScrollTrigger`**, **`SplitText`**, **`CustomEase`**, and native CSS transitions.

---

## 1. Motion Philosophy

Motion on Bending Waters Africa is an editorial storytelling instrument—never decorative noise. Translated from verified Phase 05 WAAW Design research (`cubic-bezier(0.2, 0.7, 0.1, 1)` deceleration, architectural `clip-path` reveals, SVG hairline drawing, full-card keyboard/pointer micro-choreography, and universal reduced-motion parity) into Bending Waters Africa's light-only monochromatic palette (`#FFFFFF`, `#F5F5F5`, `#E5E5E5`, `#525252`, `#171717`, `#000000` — `DEC-025`):
- **Fluid & Refined**: Swift initial intent settling into composed deceleration (`bwEditorial` = `0.2, 0.7, 0.1, 1`)—zero arbitrary bounce or elastic overshoot.
- **Intentional & Editorial**: Clarifies typographic hierarchy, paces long B2B pages, and elevates verified work without delaying reading or conversion.
- **Progressive Enhancement First**: 100% of public copy, headings, links, and media render immediately visible in SSR HTML at `opacity: 1`. Scroll reveals animate `opacity` and `transform` (never `visibility: hidden` on public page content), preserving keyboard `Tab` order, screen readers, and `Ctrl+F`.
- **Responsive & Accessible**: Partitioned via `gsap.matchMedia()` across desktop (`≥ 1024px`), compact/mobile (`< 1024px`), fine-pointer devices, and `prefers-reduced-motion: reduce`.

---

## 2. Three-Tier Motion Hierarchy

| Level | Scope | Implementation Engine | Examples |
| --- | --- | --- | --- |
| **Level 01 — Functional Motion** | Buttons, links, focus rings, disclosures, dropdowns, scrolled header border | **Native CSS Transitions** (`app/globals.css`, Phase 08 primitives) + optional isolated desktop `MagneticCta` (`≤ 5px`) | `240ms` Black↔Charcoal/White monochromatic button hover transitions, arrow glides, `grid-template-rows` FAQ disclosures, transparent→solid white header transition. |
| **Level 02 — Editorial Motion** | Section entrances, masked typography, architectural image curtains, staggers, restrained desktop parallax *(no animated decorative section-intro lines — `DEC-026`)* | **GSAP + `@gsap/react` (`useGSAP`) + `ScrollTrigger` / `SplitText`** | `<Reveal>`, `<TextReveal>`, `<ImageReveal>`, `<StaggerReveal>`, `<Parallax>`, `<InteractiveCardMotion>`. |
| **Level 03 — Signature Motion** | Rare flagship storytelling moments (`1–2` per site, never every section) | **Coordinated GSAP Timelines + `useGSAP` + `gsap.matchMedia()`** | Prototype 01 (*Kinetic Five-Node Conduit & Plate Unveil*) & Prototype 02 (*Coordinated Typographic & Monograph Curtain Sequence*). |

---

## 3. Architecture & Module Boundaries

The motion architecture cleanly separates pure serializable tokens from modular client-only GSAP entrypoints so Server Components and zero-motion routes (such as `/blog/[slug]` prose and legal pages) incur **zero GSAP bundle weight**:

```text
lib/motion/
  types.ts             # Pure TypeScript interfaces (SSR-safe)
  tokens.ts            # Durations, staggers, distances, media queries, caps (SSR-safe)
  easings.ts           # Semantic easing dictionary + bwEditorial bezier (SSR-safe)
  presets.ts           # Pure reveal/clip-path/parallax overscan factories (SSR-safe)
  gsap.ts              # "use client" core registration (gsap + useGSAP + CustomEase)
  scroll-trigger.ts    # "use client" ScrollTrigger registration + coalesced refresh
  split-text.ts        # "use client" SplitText registration (isolated bundle)

hooks/motion/          # "use client" scoped lifecycle hooks (useReveal, useStaggerReveal,
                       # useTextReveal, useImageReveal, useParallax, useMotionPreference)

components/motion/     # Thin leaf wrappers composable inside React Server Components
                       # (+ pure RSC StaggerItem marker)
```

---

## 4. Explicit Exclusions (By Design)

Per approved technical constraints and Phase 05 feasibility findings, the motion system deliberately excludes:
- Third-party smooth-scroll hijacking (`Lenis`, `Locomotive Scroll`, WAAW `smooth.js`, GSAP `ScrollSmoother`).
- Competing animation engines (`Framer Motion`, `Motion`, `Anime.js`, `Lottie`, `AOS`).
- WebGL/3D shaders (`Three.js`, `React Three Fiber`, WAAW `illo.js`/`landscape.js`).
- Global custom cursors, scroll-pinned mobile traps, SSR `opacity: 0` hero preloaders, and scroll animations inside long-form `/blog/[slug]` article prose.
