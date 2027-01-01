# Phase 11 Redesigned Hero — Visual Comparison & Screenshot Checklist (`DEC-027`)

- **Status**: **Pending Live Chrome Connection** (`DevToolsActivePort` missing at `C:\Users\USER\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`).
- **Policy**: Zero fabricated screenshots or recordings. Enable Chrome remote debugging at `chrome://inspect/#remote-debugging`, start `npm run dev` (or `npm run build && npm run start`), and run the visual comparison checklist below against `/` and `https://waaw.design/`.

## Visual Comparison & Capture Checklist

1. **Reference Captures (`https://waaw.design/`)**:
   - `waaw-reference-desktop-1440x900.png` & `waaw-reference-mobile-390x844.png` — compare headline proportions, copy density, whitespace, pill CTAs, and staggered `3:2` showcase rhythm.
2. **Bending Waters Africa Redesigned Hero Captures (`/`)**:
   - `hero-v2-desktop-1920x1080.png` — Verify `60px` 2-line Belleza `<h1>`, `18px` copy, slim pills, and `376px` left-aligned staggered portfolio strip.
   - `hero-v2-desktop-1440x900.png` — Verify `56px` 2-line `<h1>`, `118px` left-aligned Tile 1 (`Ama-Zuma Group`), Tile 2 (`NIDC Foundation`) offset `32px` down, and Tile 3 peeking right.
   - `hero-v2-laptop-1280x720.png` — Verify `short-desktop` spacing keeps headline, copy, CTAs, and >70% of Tile 1 cleanly above the fold.
   - `hero-v2-desktop-1024x768.png` & `hero-v2-tablet-768x1024.png` — Verify responsive transitions, header menu pivot, and clean `scroll-px-bleed-align` snap alignment.
   - `hero-v2-mobile-390x844.png` & `hero-v2-mobile-360x800.png` — Verify `36px` 2-line `<h1>`, `16px` copy, centered pill CTAs, `82vw` Tile 1 + peeking Tile 2 above the fold, visible touch caption pills, and `document.documentElement.scrollWidth <= window.innerWidth`.
3. **Interactive, Motion & Accessibility Verification**:
   - Confirm zero console errors, zero React hydration mismatches, and zero Next.js image quality warnings.
   - Test horizontal rail swipe/trackpad scroll and Previous/Next circular buttons (confirming focus stays on button at `aria-disabled="true"` endpoints).
   - Test desktop tile hover/focus caption pill reveal (`transition-[opacity,translate]`) and image `scale-[1.03]` zoom.
   - Scroll vertically past the hero to confirm transparent → solid white header with `#E5E5E5` bottom divider and subtle `±14px` vertical counter-drift on even tiles (`NIDC Foundation`, `Exepath`).
   - Resize across `1024px` to confirm hero copy never flashes back to `opacity: 0`.
   - Reload with DevTools `prefers-reduced-motion: reduce` to confirm instant static rendering with zero vertical drift, zero hover vertical jump, and instant rail stepping.
