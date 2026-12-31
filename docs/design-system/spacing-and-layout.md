# Spacing & Layout System — Bending Waters Africa

- **Layout Reference**: **WAAW Design** (editorial asymmetry, generous whitespace, framed inset contrast panels, tight curated gallery gutters)
- **Implementation**: `app/globals.css`, `components/layout/container.tsx`, `components/layout/section.tsx`, `components/layout/editorial-grid.tsx`

---

## 1. Spacing Architecture

Tailwind CSS v4's native `0.25rem` (`4px`) unit handles standard atomic increments (`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160px` via `1`–`40`). Semantic fluid tokens in `@theme` govern recurring editorial rhythms so mobile screens stay tight while desktop screens breathe generously:

| Semantic Token | Tailwind Utility Examples | Fluid Formula | Range (`360px` → `1920px`) | Editorial Role |
| --- | --- | --- | :---: | --- |
| `--spacing-media` | `gap-media` | `clamp(0.375rem, 0.25rem + 0.35vw, 0.5rem)` | `6px` → `8px` | Tight WAAW monograph & case study gallery gutters. |
| `--spacing-component` | `gap-component`, `p-component` | `clamp(0.75rem, 0.65rem + 0.4vw, 1rem)` | `12px` → `16px` | Tight UI component clustering & dense grid gaps. |
| `--spacing-content` | `gap-content`, `space-y-content` | `clamp(1.25rem, 1rem + 0.8vw, 1.75rem)` | `20px` → `28px` | Heading-to-paragraph & internal narrative rhythm. |
| `--spacing-grid` | `gap-grid` | `clamp(1rem, 0.7rem + 1.25vw, 2rem)` | `16px` → `32px` | Standard column and row grid gaps. |
| `--spacing-editorial` | `gap-editorial`, `space-y-editorial` | `clamp(2rem, 1.4rem + 2vw, 3.5rem)` | `32px` → `56px` | Major column splits & section header-to-body spacing. |
| `--spacing-gutter` | `px-gutter` | `clamp(1rem, 0.25rem + 3.75vw, 5rem)` | `16px` → `80px` | Fluid horizontal page margins (`16px` @ 320px, `20px` @ 390px, `36px` @ 768px, `56px` @ 1280px, `64px` @ 1440px, `80px` @ 1920px). |
| `--spacing-inset` | `mx-inset` | `clamp(0.625rem, 0.25rem + 1.5vw, 1.5rem)` | `10px` → `24px` | Horizontal outer pull for WAAW framed inset contrast panels. |
| `--spacing-section-compact` | `py-section-compact` | `clamp(3rem, 2.2rem + 3vw, 5rem)` | `48px` → `80px` | Compact utility bands & secondary transition rows. |
| `--spacing-section` | `py-section` | `clamp(4.5rem, 3rem + 5.5vw, 7.5rem)` | `72px` → `120px` | Default vertical cadence for primary page chapters. |
| `--spacing-section-spacious` | `py-section-spacious` | `clamp(5.5rem, 3.2rem + 7.5vw, 10rem)` | `88px` → `160px` | Major brand chapters, mastheads, and closing CTAs. |

---

## 2. Container Width System (`<Container>`)

| `size` Prop | CSS Token / Utility | Max Width | Horizontal Padding | Intended Use |
| --- | --- | :---: | :---: | --- |
| `"narrow"` | `--container-narrow` (`max-w-narrow`) | `48rem` (`768px`) | `px-gutter` | Long-form `/blog/[slug]` articles, legal pages, focused reading columns. |
| `"standard"` *(default)* | `--container-page` (`max-w-page`) | `82.5rem` (`1320px`) | `px-gutter` | Default editorial page container across marketing, services, and case study pages. |
| `"wide"` | `--container-wide` (`max-w-wide`) | `96rem` (`1536px`) | `px-gutter` | Large-format portfolio indices and expansive multi-column spreads. |
| `"full"` | `w-full` | `100%` | `px-gutter` | Full-viewport-width layouts maintaining aligned page margins. |
| `"bleed"` | `w-full` | `100%` | `0` | Edge-to-edge full-bleed bands, hero media, or horizontal bands. |

> **Implementation Note**: The standard container token is explicitly named `--container-page` (`max-w-page`) rather than `--container-editorial` to avoid a Tailwind CSS v4 namespace collision with `--spacing-editorial`.

---

## 3. Light-Only Section Surfaces & Framed Inset Panels (`<Section>`)

`<Section>` orchestrates three architectural duties without enforcing redundant DOM wrappers *(amended `2026-12-31` under `DEC-025`, removing obsolete dark/black/charcoal surfaces and `data-nav-theme`)*:
1. **Light Surface Differentiation (`surface`)**: `"light"` (`#FFFFFF`, default) and `"soft"` (`#F5F5F5`) — emits `data-surface={surface}` for clean tonal differentiation across all public pages.
2. **Vertical Rhythm (`spacing`)**: `"none"`, `"compact"`, `"default"`, `"spacious"`.
3. **WAAW Framed Inset Panels (`inset={true}`)**: Applies `mx-inset rounded-panel overflow-x-clip`, pulling light tonal showcase panels (`#F5F5F5` on `#FFFFFF`) inward by `10px–24px` with restrained `20px` corners.

---

## 4. Editorial Grid Patterns (`<EditorialGrid>` & `<GridItem>`)

All grids are native CSS Grid with `min-w-0` overflow protection and logical mobile-first single-column stacking:

| `variant` Prop | Mobile (`< 768px`) | Tablet (`768px+`) | Desktop (`1024px+`) | Primary Use Case |
| --- | --- | --- | --- | --- |
| `"12"` | `4` columns | `8` columns | `12` columns | Asymmetric column spans and offset tracks via `<GridItem>`. |
| `"2-col"` | `1` column | `2` columns | `2` columns | Paired light/dark comparisons, split forms, 2-up galleries. |
| `"3-col"` | `1` column | `2` columns | `3` columns | Three-stage growth arc, related articles, 3-up media strips. |
| `"asymmetric-4-8"` | `1` column | `1` column | `4fr : 8fr` | Narrow section label / sticky rail paired with wide headline & narrative. |
| `"asymmetric-5-7"` | `1` column | `1` column | `5fr : 7fr` | Ecosystem overview, service intros, balanced editorial splits. |
| `"asymmetric-13-10"` | `1` column | `1` column | `1.3fr : 1fr` | WAAW featured magazine lead & alternating portfolio pairs. |
| `"index-split"` | `1` column | `56px / 1fr` | `56px / 5fr / 9fr` | Numbered hairline capability ledgers (`01`–`06`) replacing boxed cards. |
| `"split-screen"` | `1` column | `1` column | `50% : 50%` | Full-height split image and narrative compositions. |
| `"auto-fit"` | Intrinsic `min(100%, 18rem)` | Intrinsic | Intrinsic | Orphan-free fluid swatch, tag, or card grids without extra breakpoints. |

---

## 5. Restrained Border Radii & Layering Scale

- **Border Radii**: `rounded-none` (`0px`, tight monograph spreads), `rounded-subtle` (`4px`, buttons, inputs, badges), `rounded-frame` (`8px`, media plates & clean containers), `rounded-panel` (`20px`, WAAW framed inset panels).
- **Layering (`:root`)**: `--z-base: 0`, `--z-elevated: 10`, `--z-sticky: 20`, `--z-header: 40`, `--z-overlay: 50`, `--z-modal: 60`, `--z-skip: 100`.
