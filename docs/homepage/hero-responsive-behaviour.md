# Homepage Hero Responsive Behaviour (`1920px` → `360px`) — Phase 11

- **Reference Benchmark**: **WAAW Design** (`https://waaw.design/`, `DEC-027`)
- **Responsive Utilities Used**: `text-hero-editorial`, `px-bleed-align`, `scroll-px-bleed-align`, `@custom-variant short-desktop` (`max-height: 820px` at `≥ 64rem`), native mobile-first Tailwind breakpoints (`sm:`, `md:`, `lg:`, `xl:`).

---

## 1. Viewport-by-Viewport Composition & Typography Matrix

| Viewport | `<h1>` (`text-hero-editorial`) | Supporting Copy (`text-body`) | Pill CTAs (`shape="pill"`) | Work Strip Tile Width (`3:2`) & Stagger | Above-the-Fold Experience |
| --- | :---: | :---: | --- | --- | --- |
| **`1920×1080`** *(Large Desktop)* | **`60.0px`** (2 balanced lines in `max-w-xl`) | **`18.0px`** (2 lines) | Centered single row (`44px` height, `12px` gap) | `620×413px` · `32px` even stagger · Tile 1 aligned at `376px` left (`px-bleed-align`) matching header wordmark | Full headline, copy, pill CTAs, entire `3:2` portfolio strip + gallery footer bar comfortably visible above fold. |
| **`1440×900`** *(Standard Desktop)* | **`56.3px`** (2 balanced lines) | **`17.6px`** (2 lines) | Centered single row | `620×413px` · `32px` even stagger · Tile 1 aligned at `118px` left | Headline, copy, CTAs, and ~`360–400px` (~90%) of Tile 1 + Tile 2 + edge of Tile 3 visible above fold. |
| **`1280×720`** *(13" Laptop — `short-desktop` active)* | **`52.6px`** (2 balanced lines) | **`17.2px`** (2 lines) | Centered single row | `563×375px` · `32px` even stagger · Tile 1 aligned at `52px` left | `short-desktop:pt-8` & `short-desktop:mt-8` bring headline, copy, CTAs, and ~`270–310px` (>70%) of staggered portfolio tiles cleanly above the fold. |
| **`1024×768`** *(Tablet Landscape / Compact Laptop)* | **`46.8px`** (2 balanced lines) | **`16.9px`** (2 lines) | Centered single row | `450×300px` · `32px` even stagger · Tile 1 aligned at `42.4px` left | Desktop header + centered copy stage + full staggered portfolio tiles visible cleanly above fold. |
| **`768×1024`** *(Tablet Portrait)* | **`40.9px`** (2 balanced lines) | **`16.6px`** (2–3 lines) | Centered single row | `460×307px` (`64vw` max `460px`) · `24px` even stagger · Tile 1 aligned at `32.8px` left | Compact header + `Menu` trigger, balanced typography, full work tiles + swipe peek cleanly above fold. |
| **`390×844`** *(Standard Mobile)* | **`36.0px`** (2 balanced lines) | **`16.1px`** (3 lines) | Centered compact pills (`flex-wrap justify-center`, `44px` touch height) | `320×213px` (`82vw` max `330px`) · `20px` even stagger · Tile 1 aligned at `18.6px` left, Tile 2 peeking right | Full headline, copy, both CTAs, full Tile 1 + peeking Tile 2, and gallery controls visible above the fold with zero horizontal page overflow. |
| **`360×800`** *(Small Android Mobile)* | **`36.0px`** (2 balanced lines) | **`16.0px`** (3 lines) | Clean centered wrap (`gap-3`, `44px` height, zero clipping) | `295×197px` (`82vw`) · `20px` even stagger · Tile 1 aligned at `17.5px` left | Zero horizontal overflow (`scrollWidth === innerWidth`); full typography, CTAs, and staggered portfolio showcase readable in Lagos daylight contrast (`21:1` / `7.81:1`). |

---

## 2. Mobile-First Ergonomics & Overflow Guarantees

- **Zero Page-Level Horizontal Scroll**: `<Section className="overflow-x-clip">` contains the full-bleed horizontal rail (`w-full overflow-x-auto overflow-y-hidden`), ensuring `document.documentElement.scrollWidth <= window.innerWidth` down to `360px`.
- **Exact Gutter Snap Alignment**: `scroll-px-bleed-align` matches `px-bleed-align` identically so `snap-x snap-mandatory` on mobile/tablet lands Tile 1 cleanly at `scrollLeft = 0` aligned with the mobile header wordmark rather than snapping flush against `x = 0`.
- **Touch Caption Visibility**: Solid monochromatic project caption pills (`Client` + `Discipline`) remain cleanly visible at rest on touch/coarse-pointer devices (never requiring hover to identify work), while revealing smoothly on hover or keyboard `:focus-visible` on fine-pointer desktop screens.
- **No Fixed `100vh` Traps**: Hero uses natural `auto` content height with deliberate WAAW spacing (`pt-header pb-section-compact`), avoiding empty viewport voids across tall or short screens.
