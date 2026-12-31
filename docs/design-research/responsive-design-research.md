# Responsive Design Research (1920px to 360px)

- **Research Date**: 2026-12-30
- **Primary Reference**: WAAW Design (`https://waaw.design/`)
- **Secondary Reference**: Bending Spoons (`https://bendingspoons.com/`)
- **Important Evidence Limitation**: Live visual rendering and interactive touch checks at each viewport (`1920px`, `1440px`, `1280px`, `1024px`, `768px`, `390px`, `360px`) are **Unverified (Chrome remote debugging unavailable)** — see [screenshots/README.md](screenshots/README.md). All breakpoint thresholds, fluid `clamp()` formulas, container-query variables, grid collapse rules, and hover/reduced-motion media queries below are **Verified observations** extracted directly from both references' live stylesheets (`site.css` and Bending Spoons' Tailwind CSS chunks).

---

## 1. Verified Breakpoint Architectures

### WAAW Design (`site.css` — 19 `@media` Queries + 71 `clamp()` + `cqw`)
WAAW Design does **not** treat mobile as a shrunken desktop layout; it combines **intrinsic fluid mathematics** (`71` CSS `clamp()` rules + `repeat(auto-fit, minmax(min(100%, 300px), 1fr))` + container-query units `cqw`) with surgical content-driven breakpoints:
- **Large / Standard Desktop (`> 1080px` / `1000px`)**: Full `--wrap: 1200px` container, `--gutter: 40px`, `--section: 120px`, asymmetric multi-column splits (`56px 5fr 9fr`, `4fr 8fr`, `0.85fr 1.15fr`, `1.3fr 1fr`), 3-column desktop header (`1fr auto 1fr`), full pointer-hover effects (`@media (hover: hover)`).
- **Small Desktop / Tablet Landscape (`901px–1080px` & `761px–1000px` & `761px–900px`)**: Dedicated mid-range `@media (min-width: 721px) and (max-width: 1080px)`, `(min-width: 761px) and (max-width: 1000px)`, `(max-width: 1000px)`, `(max-width: 900px)`, `(max-width: 860px)` adjust asymmetric ratios and multi-column grids gracefully before collapsing to single column.
- **Tablet Portrait / Compact Threshold (`760px` / `720px`)**: Core navigation switch (`@media (max-width: 760px)` vs `(min-width: 761px)`) transitions from desktop 3-column bar + Services dropdown into mobile top bar + full-screen numbered sheet (`data-sheet`).
- **Short-Viewport Guard (`max-height: 760px` & `(min-width: 768px) and (min-height: 700px)`)**: Explicitly protects hero and full-screen overlays on 13-inch laptops (`1280×720` / `1440×760`) so headlines and CTAs are never clipped vertically.
- **Mobile & Small Mobile (`640px`, `600px`, `560px`, `520px`, down to `360px`)**: Progressive refinement of gutters (`clamp(16px, 4vw, 40px)` → `16px`), section spacing (`72px`), display headings (`42px` floor), inset panel margins (`10px`), and tight touch ergonomics.

### Bending Spoons (Compiled Tailwind CSS — 9 `@media` Queries)
- Uses structured utility breakpoints: `40rem` (`640px`), `48rem` (`768px`), `64rem` (`1024px` + explicit `1024px`), `80rem` (`1280px`), `1440px`, inverse ranges `not all and (min-width: 48rem)` / `not all and (min-width: 64rem)`, and `@media (hover: hover)`.
- Typography steps discretely across mobile → desktop (e.g. `text-36 md:text-67`, `text-45 md:text-heading-1`, `text-20 md:text-28`) rather than WAAW's continuous fluid `clamp()`.

---

## 2. Viewport-by-Viewport Adaptation Matrix (`1920px` → `360px`)

*Note: CSS rules are Verified; visual layout verification in a live browser at each pixel width remains `Unverified (Chrome unavailable)` until live testing in Phase 06+/implementation.*

| Viewport Width | Category | WAAW Design CSS Mechanics *(Verified)* | Bending Spoons CSS Mechanics *(Verified)* | Recommended Bending Waters Africa Strategy *(Proposed)* |
| --- | --- | --- | --- | --- |
| **1920px** | Large Desktop | Caps editorial measure at `--wrap: 1200px` while inset `.panel` scales up to `24px` margin; `clamp()` caps display at `64px`, section gap at `120px`—preventing bloated ultrawide lines. | Expands past `1440px` breakpoint across full-bleed monochrome bands (`w-full`). | Cap reading container cleanly (`1200px–1320px` range to be finalised in Phase 06) while allowing inset panels and hero/portfolio frames to breathe gracefully on 1920px monitors. |
| **1440px** | Standard Desktop | Sweet spot of `--wrap: 1200px` + `40px` gutters; full asymmetric spreads (`4fr 8fr`, `56px 5fr 9fr`), 3-col service cards, fine-pointer hover micro-interactions active. | Activates `1440px` desktop typography and spacious `md:py-50` vertical padding. | Primary art-direction canvas for full asymmetric editorial spreads, `data-nav-theme` header transitions, and subtle desktop GSAP choreography. |
| **1280px** | Small Desktop / Laptop | Preserves desktop grid & 3-track nav; `max-height: 760px` guards hero vertical fit on 13-inch laptop screens! | Matches `80rem` (`1280px`) tier; full desktop heading scale active. | **Adopt WAAW's `max-height` laptop guard**: ensure the hero headline, positioning subcopy, and primary CTA remain comfortably visible above the fold on `1280×720` / `1280×800` laptops. |
| **1024px** | Tablet Landscape | Enters `721px–1080px` / `761px–1000px` transition bands; dense multi-column grids compress cleanly via `auto-fit` (`minmax(min(100%, 300px), 1fr)`). | Activates `64rem` / `1024px` breakpoint; desktop layout structure begins. | Maintain crisp 2-column asymmetric splits (`4:8` or `5:7`) while avoiding cramped 4-column card strips; keep touch targets `≥ 44×44px` for iPad landscape users. |
| **768px** | Tablet Portrait | Sits directly at the `760px`/`761px` navigation pivot; `761px–900px` rules refine spacing before full mobile stacking. | Pivots at `48rem` (`768px`) from mobile vertical stack to `md:` multi-column/larger type. | Transition cleanly to mobile numbered overlay navigation at or near `768px–1024px` (depending on final nav item count) and stack complex editorial grids into calm 1–2 column spreads. |
| **390px** | Standard Mobile | Mobile sheet nav (`01`–`06`), `16px` gutter floor, `72px` section spacing, `10px` inset panel margins, `17px` body type (`1.55` leading), hover-only effects gated off via `@media (hover: hover)`. | Mobile stack (`px-4`, `text-36` / `text-45` headings, `py-16`/`py-20` spacing). | **Critical market viewport for Nigeria & Africa (mobile-first majority)**: keep `Inter` body text comfortable (`16px–17px`), zero horizontal overflow, instant visible LCP hero, tap-friendly CTAs (including sticky/accessible WhatsApp & consultation pathways). |
| **360px** | Small Android Mobile | Refined by `max-width: 520px` rules + `clamp()` minimums (`42px` display floor, `16px` gutters) + `min(100%, 300px)` preventing any CSS grid overflow! | Stacks to single column with `px-4` padding; caution needed on long unbreakable words at `text-45`. | Guard **Belleza** display headlines against awkward wrapping or overflow at `360px` using responsive `clamp()` floors and `overflow-wrap: break-word` / `text-wrap: balance`; test every card and table for zero horizontal scroll. |

---

## 3. Responsive Image, Video & Media Adaptations

- **Curated Aspect Ratios Over Raw Uploads**: WAAW maintains disciplined gallery spacing (`--pic-gap: 6px–8px`) and crisp aspect ratios across breakpoints. Bending Waters Africa must replace existing `11,000px–24,000px`-tall vertical PNG portfolio dumps (Phase 03 finding) with art-directed `16:9` / `4:3` / `4:5` responsive crops via `next/image` (`sizes` attribute tuned accurately per grid column!).
- **Data-Conscious African Mobile Performance**:
  - **Reject WAAW's 28-video page pattern** (`/social-campaigns-dubai`) and **Bending Waters' existing 51.9 MB homepage videos**.
  - On mobile (`< 768px`) or `prefers-reduced-motion` / `save-data`, favour high-craft static WebP/AVIF editorial imagery (`< 150 KB`) over auto-playing background video so Nigerian 4G/mobile visitors hit **LCP ≤ 2.5s**.

---

## 4. Responsive Motion Simplification (`gsap.matchMedia()`)

Desktop choreography should **never** be cloned blindly onto touch devices. Based on WAAW's `@media (hover: hover)` + `prefers-reduced-motion` discipline, Bending Waters Africa should partition motion via `gsap.matchMedia()` into three clear tiers:

1. **Desktop Fine-Pointer (`(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)`)**:
   - Full editorial `clip-path` image unveils, subtle image counter-scale, hairline SVG stroke draws, card-triggered SVG icon micro-choreography, and optional restrained magnetic CTA pull (if prototyped and approved).
2. **Tablet & Mobile Touch (`(max-width: 1023px) and (prefers-reduced-motion: no-preference)`)**:
   - Disable pointer/hover-dependent effects (`goo`-style magnetic pull, hover image parallax) completely.
   - Simplify scroll entrances to lightweight, short-distance `opacity + translateY (16px)` reveals (`once: true`) with shorter durations (`0.5s–0.65s`) to keep mobile scroll responsive and battery-friendly.
   - Never use scroll-pinning (`pin: true`) on mobile touch viewports.
3. **Reduced Motion (`(prefers-reduced-motion: reduce)` across all viewports)**:
   - Disable scroll entrances, clip-path wipes, icon springs, and continuous marquees (converting logo marquees into a clean static wrapping grid just like WAAW's `.brand-loop` fallback).
