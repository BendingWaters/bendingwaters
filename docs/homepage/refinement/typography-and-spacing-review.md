# Typography, Spacing & Layout Review — Phase 12

- **Phase**: Phase 12 — Homepage Visual Review and Creative Refinement
- **Date**: `2026-12-31`
- **Preserved Global Fonts**: **Belleza** (`400` Regular only, `font-synthesis-weight: none`), **Montserrat** (variable `100–900`), **Inter** (variable `100–900`) — all verified loaded (`document.fonts` status `"loaded"`, `93.3 KB` total across 3 `.woff2` files)
- **Global Design System Guardrail**: Zero global Phase 08 heading tokens (`--text-hero`..`--text-label`) or spacing tokens (`--spacing-gutter`, `--spacing-section*`) were modified. All hero refinements remain cleanly scoped.

---

## 1. Final Verified Hero & Header Typography Proportions

Measured directly from rendered Chromium DOM (`after-report.json`) across all 10 viewports:

| Element | Font Role & Weight | `1920px` | `1440px` | `1280px` | `1024px` | `768px` | `430px` | `390px` | `360px` | `320px` | Line Count & Behaviour |
| --- | --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | --- |
| **Hero `<h1>`** (`text-hero-editorial`) | Belleza `400` (`lh: 1.08`, `-0.025em`) | `60.0px` | `56.3px` | `52.6px` | `46.8px` | `40.9px` | `36.0px` | `36.0px` | `36.0px` | `36.0px` | **2 balanced lines at ALL 10 viewports** (`max-w-[12.5em]`, `text-balance`) |
| **Supporting Copy** (`text-body`) | Inter `400` (`lh: 1.65`) | `18.0px` | `17.4px` | `17.2px` | `16.9px` | `16.6px` | `16.1px` | `16.1px` | `16.05px` | `16.0px` | **3 balanced lines** on `768–1920px` (`max-w-[34rem]`, `text-balance`, `< 66ch`); 4 lines on `360–430px`; 5 lines on `320px` |
| **Primary & Secondary Pills** (`shape="pill" size="sm"`) | Inter `600` (`tracking-subtle`) | `15.0px` | `15.0px` | `14.96px` | `14.7px` | `14.45px` | `14.11px` | `14.07px` | `14.04px` | `14.0px` | Single horizontal row from **`1920px` down through `360px`**; clean centered stack at `320px` |
| **Desktop Nav Links** (`text-body-sm`) | Inter `500` (`600` active) | `15.0px` | `15.0px` | `14.96px` | `14.7px` | — | — | — | — | — | 6 single-line links, centered track, **`6px`** `Services ⌄` optical gap |
| **Gallery Caption & Link** (`text-caption` / `text-body-sm`) | Inter `400` / `500` | `13px / 15px` | `13px / 15px` | `13px / 15px` | `13px / 14.7px` | `13px / 14.4px` | `13px / 14.1px` | `13px / 14.1px` | `13px / 14.0px` | `13px / 14.0px` | Single row on `md+`; crisp 2-row grid on mobile (`View all case studies` left, `[<] [>]` right) |

### Key Typographic Decisions Locked in Phase 12
1. **Why `max-w-[12.5em]` on `#hero-heading`**: `"We build brands and grow businesses."` measures `14.06em` on a single line in Belleza. Capping at `12.5em` (directly informed by WAAW's `12.5em` proportion) mathematically prevents both 1-line flattening at `768px` tablet (`40.9px`) and 3-line breaks on wide screens — keeping the sculpted 2-line silhouette consistent at every width.
2. **Why `max-w-[34rem]` (`544px`) + `text-balance` on Supporting Copy**: Because Belleza is optically narrower than wide geometric sans-serifs like WAAW's `General Sans`, widening the paragraph to `640px` would extend awkwardly past the headline edges. `544px` with `text-balance` keeps character measure comfortably under `66ch` across tablet and desktop while forming a calm centered editorial pyramid with zero short orphan tail.
3. **Why Sentence Case Across Header & Hero CTAs**: Unifying `"Book a consultation"` across desktop header, mobile sheet, and hero matches `"Explore our work"` and WAAW's understated, non-corporate studio voice.

---

## 2. Final Verified Spacing, Gutters & Vertical Rhythm

### Horizontal Alignment & Gutters
- **Shared Container Gutter (`--spacing-gutter`)**: `clamp(1rem, 0.25rem + 3.75vw, 5rem)` inside `max-w-page` (`82.5rem` = `1320px`).
- **Exact Header-to-Strip Optical Spine**:
  - `1920px`: Header wordmark `x = 376.0px` → Work Strip Tile 1 `x = 376.0px` (`0.0px` drift)
  - `1440px`: Header wordmark `x = 118.0px` → Work Strip Tile 1 `x = 118.0px` (`0.0px` drift)
  - `1280px`: Header wordmark `x = 52.0px` → Work Strip Tile 1 `x = 52.0px` (`0.0px` drift)
  - `1024px`: Header wordmark `x = 42.4px` → Work Strip Tile 1 `x = 42.4px` (`0.0px` drift)
  - `768px`: Header wordmark `x = 32.8px` → Work Strip Tile 1 `x = 32.8px` (`0.0px` drift)
  - `390px`: Header wordmark `x = 18.6px` → Work Strip Tile 1 `x = 18.6px` (`0.0px` drift)
  - `360px`: Header wordmark `x = 17.5px` → Work Strip Tile 1 `x = 17.5px` (`0.0px` drift)
  - `320px`: Header wordmark `x = 16.0px` → Work Strip Tile 1 `x = 16.0px` (`0.0px` drift)

### Vertical Spacing Cadence (`HP-01`)

| Vertical Interval | Standard Mobile (`< 640px`) | Tablet (`640–1023px`) | Desktop (`≥ 1024px`, tall) | Short Desktop (`max-h: 820px`, `≥ 1024px`) | Short Landscape (`max-h: 500px`, `< 1024px`) |
| --- | :---: | :---: | :---: | :---: | :---: |
| **Header Clearance (`pt-header`)** | `72px` | `72px` | `80px` | `80px` | `72px` |
| **Header-to-H1 Breathing Space** | `32px` (`pt-8`) | `40px` (`sm:pt-10`) | `48px` (`lg:pt-12 xl:pt-12`) | `28px` (`short-desktop:pt-7`) | `16px` (`short-landscape:pt-4`) |
| **H1-to-Copy Gap** | `16px` (`mt-4`) | `20px` (`sm:mt-5`) | `20px` (`sm:mt-5`) | `16px` (`short-desktop:mt-4`) | `12px` (`short-landscape:mt-3`) |
| **Copy-to-CTA Gap** | `24px` (`mt-6`) | `28px` (`sm:mt-7`) | `28px` (`sm:mt-7`) | `20px` (`short-desktop:mt-5`) | `16px` (`short-landscape:mt-4`) |
| **CTA-to-Work-Strip Top Margin** | `32px` (`mt-8`) | `40px` (`sm:mt-10`) | `44px` (`lg:mt-11`) | `24px` (`short-desktop:mt-6`) | `20px` (`short-landscape:mt-5`) |
| **Rail Internal Padding (`scrollerRef`)** | `pt-2 pb-6` (`8px / 24px`) | `pt-2 pb-6` | `pt-2 pb-6` | `pt-2 pb-6` | `pt-2 pb-6` |
| **Even-Tile Alternating Stagger** | `20px` (`mt-5`) | `24px` (`sm:mt-6`) | `32px` (`lg:mt-8`) | `32px` (`lg:mt-8`) | `24px` (`sm:mt-6`) |

### Above-the-Fold Balance Improvement (`1440×900` Before vs After)
- **Baseline**: Tile 1 top `y = 527.8px`, bottom `941.8px` (`41.8px` clipped below fold; hover caption pill clipped below `900px`).
- **After Refinement**: Tile 1 top `y = 479.8px`, bottom **`893.8px`** (`100%` of Tile 1 + hover caption pill at `bottom: 878.8px` cleanly visible above the `900px` fold while preserving airy WAAW whitespace above the headline!).

---

## 3. Header & CTA Integration Specs

- **Desktop Header (`h-header: 80px`, `xl:grid-header-3track` / `lg:flex`)**:
  - Wordmark (`NavigationBrand`): `116.4×40px` desktop (`104.7×36px` tablet, `93.1×32px` mobile), `min-h-11` link hit area.
  - Primary CTA (`ButtonLink shape="pill" size="sm"`): `187.6×44px` at `1440px`, `padding: 8px 22px`, `border-radius: 9999px`, Pure Black `#000000` fill / Pure White `#FFFFFF` ink (`21:1` AAA), hover `#262626` (`15.13:1` AAA). Matches Hero Primary CTA identically.
  - `Services` Dropdown Panel: Fixed `top-header`, `max-h-[calc(100dvh-var(--header-height))] overflow-y-auto`, `454px` tall at `1440px`, `468px` tall at `1024×580` (fits completely without clipping).
- **Mobile & Tablet Header (`h-header: 72px`)**:
  - `MenuTrigger`: `rounded-full px-4 py-2`, `min-h-11` (`44px`), `1px` `#737373` border → `#000000` hover, harmonising directly with Hero pill CTAs and Mobile Sheet full-width pill CTA (`Book a consultation`).
- **Hero Secondary CTA (`Explore our work`)**: `shape="pill" size="sm"`, `min-h-11` (`44px`), `px-4 min-[390px]:px-5.5`, transparent fill, `#737373` border (`4.74:1` AA UI boundary) → `#000000` hover border + `#F5F5F5` hover fill.
- **Work Strip Step Controls**: Circular `44×44px` (`h-11 w-11 rounded-full`) monochromatic arrows using focus-preserving `aria-disabled` (`#737373` active border → `#000000` hover; `#E5E5E5` border + `#F5F5F5` fill + `#737373` icon when disabled).
