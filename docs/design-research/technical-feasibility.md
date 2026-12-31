# Technical Feasibility Analysis — Approved Next.js & GSAP Stack

- **Research Date**: 2026-12-30
- **Approved Stack (Verified in Phase 01 — Do Not Replace or Expand Without Approval)**:
  - **Next.js** `16.5.3` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`, root-level `app/` preserved — NO `src/`)
  - **React** `19.3.1` (React Server Components by default; leaf `"use client"` boundaries only)
  - **TypeScript** `5.9.3` (`strict: true`, `@/*` → `./*`)
  - **Tailwind CSS** `4.3.3` (`@tailwindcss/turbopack`, CSS-first `@theme` tokens)
  - **GSAP** `3.15.1` + **`@gsap/react`** `2.1.2` + built-in **`ScrollTrigger`**
  - **Native Web Platform**: CSS Grid, Flexbox, CSS custom properties, `clamp()`, Container Queries (`cqw`), `clip-path`, CSS masking, native CSS transitions, `next/image`, `next/font/google`, Next.js Metadata API.
- **Explicitly Disallowed Without Separate User Approval**: WebGL, Three.js, React Three Fiber, Lenis (or any smooth-scrolling library), Framer Motion, Lottie, UI component frameworks (MUI/Chakra/etc.), or custom scroll-hijacking scripts.

---

## 1. Architecture Boundaries: React Server Components vs. Leaf Client Motion

To preserve Phase 04 SEO crawlability, Next.js 16 `cacheComponents` benefits, and fast hydration on African mobile networks:

1. **Default to Server Components (`app/**/page.tsx`, sections, data fetching, copy, headings, metadata, JSON-LD)**:
   - Every page layout, semantic `<section>`, heading (`H1`–`H4`), editorial paragraph, `next/image`, `next/link`, and structured data script renders on the server with **zero client JS overhead**.
2. **Isolate Interactivity & GSAP Strictly at Leaf `"use client"` Boundaries (`components/motion/*` & interactive controls)**:
   - Pass server-rendered JSX seamlessly as `children` into tiny leaf motion wrappers (e.g., `<Reveal>`, `<MaskFrame>`, `<NavThemeObserver>`, `<InteractiveFaq>`, `<MobileNavSheet>`).
   - Register GSAP plugins exclusively inside client modules (`if (typeof window !== "undefined") { gsap.registerPlugin(ScrollTrigger); }` or inside module scope of `"use client"` leaf files).
3. **Hydration & Cleanup Safety (`useGSAP` + `gsap.matchMedia`)**:
   - Always bind animations inside `useGSAP(() => { ... }, { scope: containerRef })` from `@gsap/react`, which automatically reverts inline styles, tweens, and `ScrollTrigger` instances on unmount and React 19 Strict Mode double-invocation.
   - Avoid reading `window` or `matchMedia` during initial render (causes hydration mismatches); always initiate responsive/reduced-motion animation logic inside `useGSAP()` via `gsap.matchMedia()` so initial SSR HTML and first client render match byte-for-byte.
   - **Never set initial `opacity: 0` in SSR CSS on above-the-fold LCP elements**; for below-the-fold reveals, prefer `gsap.from()` executed inside `useGSAP()` (or progressive enhancement scoped strictly to hydrated reduced-motion-safe wrappers) so no-JS crawlers and fast initial paints always see content cleanly.

---

## 2. Technique-by-Technique Feasibility & Complexity Matrix

| Technique / Pattern | Target Stack Layer | Complexity Classification | Technical Feasibility Notes (Next.js 16 / React 19 / Tailwind v4 / GSAP 3.15) | Key Technical Risks & Mitigations | Prototype Needed Before Build? |
| --- | --- | --- | --- | --- | --- |
| **Fluid Typography & Spacing System (`Belleza`, `Montserrat`, `Inter` + `clamp()`)** | `next/font/google` + Tailwind CSS v4 `@theme` + CSS custom properties | **Low complexity** | 100% native. Bind `belleza.variable`, `montserrat.variable`, `inter.variable` on `<html>` in `app/layout.tsx` and map `--font-display`, `--font-heading`, `--font-body` inside `app/globals.css`. | Guard against faux-bold synthesis on Belleza (`font-weight: 400` only) and ensure `rem`-inclusive `clamp()` scales with 200% browser zoom. | No |
| **Asymmetric Editorial Grids, Container Queries (`cqw`) & Inset Monograph Panels (`.panel`)** | Server Components + Tailwind CSS v4 + Native CSS Grid | **Low complexity** | 100% native CSS (`grid-template-columns`, `@container`, `clamp()`, scoped dark/soft CSS custom properties). Zero runtime JS cost. | Verify `min(100%, 300px)` floors so 360px viewports never trigger horizontal overflow. Note: `corner-shape: squircle` (observed on WAAW) has limited cross-browser support today—use standard `border-radius` cleanly as baseline with progressive enhancement only if desired. | No |
| **3-Track Crawlable Header + Services Dropdown + Numbered Mobile Sheet** | Server-rendered links + Leaf `"use client"` interaction controller | **Low complexity** | Clean App Router pattern; all `<Link>` destinations exist in SSR HTML; CSS transitions handle dropdown/sheet reveal; `aria-expanded`, `Escape`, and focus management run in small client leaf. | Prevent body scroll-lock layout shift (`scrollbar-gutter: stable` or safe lock) and ensure sheet closes cleanly on Next.js route transition (`usePathname()`). | No |
| **Scroll-Adaptive Header Contrast (`data-nav-theme`)** | Leaf `"use client"` `ScrollTrigger.create()` watcher + CSS `transition-colors` | **Medium complexity** | Highly feasible using `ScrollTrigger.create()` triggered on `[data-nav-theme]` elements inside `useGSAP()`, updating a single header `data-theme` attribute cleanly without re-rendering page sections. | Next.js client-side route transitions must trigger `ScrollTrigger.refresh()` (handled cleanly via `usePathname()` dependency in `useGSAP`). Verify contrast during boundary scroll. | No *(straightforward standard ScrollTrigger)* |
| **Editorial Staggered Scroll Reveals (`transform` + `opacity`)** | Leaf `"use client"` `<Reveal>` + `useGSAP()` + `ScrollTrigger` + `gsap.matchMedia()` | **Low complexity** | Core GSAP strength. Use `once: true`, `start: "top 86%"`, GPU-composited `y` & `opacity` only (explicitly omitting WAAW's `filter: blur`). | Never wrap above-the-fold LCP hero elements in `opacity: 0` hides; verify smooth cleanup on App Router navigation. | No |
| **Architectural `clip-path: inset(...)` Image Curtain Unveils + Subtle Scale** | Leaf `"use client"` `<MaskReveal>` + `gsap.timeline()` + `next/image` | **Medium complexity** | Smoothly composited in modern Chromium/WebKit/Firefox when animating `clip-path: inset(0% 0% 100% 0%)` → `inset(0% 0% 0% 0%)` paired with inner `scale: 1.06 → 1` on fixed aspect-ratio containers. | Must reserve exact aspect ratio (`aspect-[4/3]` / `aspect-[16/9]`) before load so `CLS = 0`; disable `clip-path` wipe under `prefers-reduced-motion: reduce`. | No |
| **Hairline SVG Stroke Drawing (`stroke-dashoffset`)** | Inline SVG + Leaf `useGSAP()` + `ScrollTrigger` | **Low–Medium complexity** *(classified Medium)* | Standard `pathLength="1"` SVG attribute (`stroke-dasharray: 1`, `stroke-dashoffset: 1 → 0`) allows crisp GSAP hairline drawing with **zero paid `DrawSVGPlugin` dependency**! | Keep decorative connectors `aria-hidden="true"`; render complete (`stroke-dashoffset: 0`) instantly under `prefers-reduced-motion`. | No |
| **Smooth CSS Grid-Rows FAQ Accordion & Reduced-Motion Static Logo Marquee** | Native CSS (`grid-template-rows`, `@keyframes`, `@media (prefers-reduced-motion: reduce)`) + tiny `<button>` state toggle | **Low complexity** | Zero GSAP needed; reproduces WAAW's exact smooth disclosure and reduced-motion static wrapping logo grid natively in Tailwind/CSS. | Mark duplicate logo track `aria-hidden="true"`, pause marquee on `:hover` & `:focus-within`. | No |
| **Full-Card Mouse + Keyboard (`focusin`) SVG Icon Micro-Choreography** | Inline layered SVG + Leaf `useGSAP()` micro-timeline | **Medium complexity** | Cleanly reproducible in GSAP (`ease: "back.out(1.7)"`) triggered on parent card `onPointerEnter` AND `onFocus`, respecting `gsap.matchMedia()` reduced-motion gates. | Keep custom inline SVG icon geometry simple (<10 paths) and verify rapid hover/focus re-triggers call `.restart()` cleanly without overlap glitches. | Optional small prototype during Design System phase |
| **Magnetic Pointer-Pull Pill CTA (WAAW `goo.js` adaptation)** | Leaf `"use client"` `<MagneticButton>` + `gsap.quickTo("x" / "y")` | **Medium complexity** *(behavioural feel requires tuning)* | Clean `transform`-only `gsap.quickTo()` avoids WAAW's heavy dynamic border-radius vertex math while preserving restrained desktop pointer magnetism. | Risk of feeling gimmicky or hurting touch/accessibility if travel exceeds `4–6px`. Strictly gate behind `(hover: hover) and (pointer: fine)` and `(prefers-reduced-motion: no-preference)`. | **Yes — Experimental or requiring a prototype** before committing sitewide |
| **Editorial Masked Line-by-Line Headline Reveal** | Leaf `useGSAP()` + CSS masked line wrappers *(or `SplitText` ONLY if confirmed included/licensed in installed GSAP 3.15.1)* | **Medium–High complexity** | Note: GSAP 3.13+ made former Club plugins free under standard GSAP licensing (verify actual module export & bundle/a11y impact inside installed `node_modules/gsap` before ever importing `SplitText`). Even when available, manual semantic line wrappers or whole-block reveals avoid DOM-splitting risks on `<h1>`! | Line-wrapping changes on viewport resize/font load can break split text cleanly unless re-split carefully after `document.fonts.ready` + `ResizeObserver`, and split spans harm screen readers without `aria-label` guards. | **Yes — Experimental or requiring a prototype** *(verify `SplitText` vs pure semantic line masks before adoption)* |
| **Case Study Monograph Multi-Image Galleries & Optimised Media** | Next.js `next/image` (WebP/AVIF) + App Router RSC + `generateStaticParams` / `cacheComponents` | **Low–Medium complexity** | Native Next.js 16 strength. Replaces existing `10–24k px` PNGs and `51.9 MB` videos with right-sized responsive assets. | Requires `next.config.ts` `images.remotePatterns` if loading Sanity CDN assets later, plus curated source crops from Bending Waters Africa. | No |

---

## 3. Non-Approved Reference Technologies & Approved-Stack Alternatives

| Reference Feature | Reference Tech Observed | Why Excluded From Bending Waters Africa | Approved-Stack Replacement |
| --- | --- | --- | --- |
| **3D Raymarched Interactive Icons** | WAAW `illo.js` (`74.9 KB` custom WebGL GLSL SDF renderer) | WebGL/Three.js disallowed without explicit approval; poor battery/GPU profile on mid-tier African mobile devices. | Bespoke minimal 2D vector SVG illustrations with subtle GSAP layered micro-motion (`pointerenter` + `focusin`). |
| **Animated 3D Blender Footer Skyline** | WAAW `landscape.js` (`42.1 KB` Canvas + Blender renders + sprite sheet) | Heavy 3D production pipeline, zero SEO value in Canvas, unnecessary runtime asset overhead. | Editorial typographic footer enhanced optionally with a crisp, lightweight inline architectural hairline SVG accent (`< 5 KB`). |
| **Custom Wheel-Glide Smooth Scrolling** | WAAW `smooth.js` (`5.5 KB` wheel interceptor) | Smooth-scrolling libraries (e.g., Lenis) and scroll-hijacking are explicitly prohibited without approval; risks INP & native trackpad/accessibility friction. | Native browser scroll + refined GSAP `ScrollTrigger` reveals (`once: true`) + native CSS scroll behaviour respecting reduced motion. |
| **Lottie Vector Animations** | Bending Spoons Lottie player | Introduces a redundant competing animation runtime alongside GSAP. | Native SVG + GSAP `useGSAP()` or pure CSS `@keyframes`. |

---

## 4. Technical Feasibility Verdict

**High Feasibility (Zero New Dependencies Required):** Every high-value visual, layout, navigation, typography, SEO, and editorial motion principle required to achieve a WAAW-calibre experience with Bending Spoons corporate credibility is **100% achievable using the already-installed approved stack** (`Next.js 16.5.3`, `React 19.3.1`, `TypeScript 5.9.3`, `Tailwind CSS 4.3.3`, `GSAP 3.15.1`, `@gsap/react 2.1.2`, and native CSS). Only two optional micro-polish ideas—**magnetic CTA pull** and **line-split editorial reveals**—warrant small isolated prototypes before adoption.
