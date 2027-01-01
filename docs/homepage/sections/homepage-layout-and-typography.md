# Homepage Layout, Typography & Tailwind-First Design System — Phase 13

- **Governing Benchmark**: [homepage-quality-benchmark.md](../refinement/homepage-quality-benchmark.md) · [tailwind-styling-conventions.md](../../design-system/tailwind-styling-conventions.md)
- **Palette Enforcement (`DEC-025`)**: Strictly light-only monochromatic (`#FFFFFF` White canvas, `#F5F5F5` Off-White framed insets & mats, `#E5E5E5` / `#D4D4D4` structural dividers, `#A3A3A3` decorative only, `#666666` muted metadata, `#525252` secondary copy, `#171717` body ink, `#000000` Pure Black headings & primary pills). Verified `backdropBlurCount: 0`, `osDarkModeBg: rgb(255, 255, 255)`, `color-scheme: only light`.
- **Decorative Restraint (`DEC-026`)**: Zero decorative horizontal dashes, bars, strokes, dots, or geometric markers beside any section label, index, eyebrow, or heading.

---

## 1. Typography Hierarchy & Measured Computed Scale (`1440×900` Production)

All three approved font families (`Belleza 400`, `Montserrat` variable, `Inter` variable) are reused directly from `lib/fonts.ts` with zero new font families:

| Role | Element & Usage | Font Family | Computed Desktop Size (`1440px`) | Restraint & Proportion Note |
| --- | --- | --- | :---: | --- |
| **Hero Primary Title** | `HP-01` `<h1>` (`text-hero-editorial`) | **Belleza `400`** | `56.32px` | Preserved untouched as the single visual peak of the homepage. |
| **Thesis & Closing Statements** | `HP-02` & `HP-08` `<h2>` (`text-h2`) | **Belleza `400`** | `51.68px` | Steps cleanly beneath `<h1>` (`56.32px`) to anchor narrative start and conversion close. |
| **Chapter Headings** | `HP-03`–`HP-07` `<h2>` (`text-subdisplay`) & `HP-02` secondary thesis clause | **Belleza `400`** | `40.00px` | Mirrors WAAW's restrained dual-tone section headers (`#000000` primary clause + `#525252` secondary clause). |
| **Editorial Entities & Monographs** | `HP-02` stages, `HP-03` business units, `HP-04` disciplines, `HP-05` featured clients, `HP-07` featured playbook (`text-h3`) | **Belleza `400`** | `32.08px` | Celebrates proper names and major showcase items without faux-bold synthesis (`font-synthesis-weight: none`). |
| **Structural Subheadings** | `HP-04` buyer stage headings & `HP-06` real estate pillars (`text-h4`), `HP-07` right-column articles (`text-h5`) | **Montserrat `600`** | `24.00px` / `20.00px` | Introduces intentional typographic contrast between editorial display names (Belleza) and compact structural subheadings (Montserrat). |
| **Body & Supporting Copy** | Paragraphs across `HP-02`–`HP-08` (`text-body-lg`, `text-body`, `text-body-sm`) | **Inter `400`** | `15px–19px` | Capped strictly via `measure-narrow` (`48ch`) and `measure-prose` (`66ch`) for reading comfort. |
| **Labels, Indices & Metadata** | `SectionLabel` eyebrows, tabular indices (`01`–`05`), captions (`text-label`, `text-meta`, `text-caption`) | **Montserrat `600`** / **Inter `400–500`** | `12px–13px` | Uppercase tracked labels (`tracking-kicker` / `tracking-label`) with tabular numerals; WCAG AA contrast `≥ 5.27:1`. |

---

## 2. Editorial Layout Variation Across All Eight Sections

Every section aligns pixel-for-pixel to the `<Container size="standard">` (`max-w-page` `1320px` + `px-gutter`) horizontal spine while avoiding repetitive card templates:

1. **`HP-01`**: Centered minimal copy + full-bleed `px-bleed-align` staggered `3:2` horizontal work strip.
2. **`HP-02`**: `asymmetric-4-8` manifesto split above an internal `#F5F5F5` 3-column progression track (`01 → 02 → 03`).
3. **`HP-03`**: Framed `#F5F5F5` inset panel (`mx-inset rounded-panel`) housing an `asymmetric-5-7` interactive ledger, geometric conduit, and Pure White specification plate.
4. **`HP-04`**: Full-width open 5-column hairline numbered ledger (`3rem / 2.75rem / 4.5fr / 6fr / auto`) + open 3-column hairline stage band + compact `#F5F5F5` custom-brief banner.
5. **`HP-05`**: Alternating museum-catalogue spreads (`16:9` full-width lead → `asymmetric-13-10` staggered pair → reversed `asymmetric-5-7` horizontal feature → 4-column hairline archive ledger).
6. **`HP-06`**: Framed `#F5F5F5` inset `7:5` vertical spotlight (narrative + hairline pillars + pill CTAs left; Pure White architectural schematic & transferable proof right).
7. **`HP-07`**: `asymmetric-13-10` editorial magazine spread (monochrome AEO/GEO cover lead left; hairline-divided 3-article index right).
8. **`HP-08`**: Centered framed `#F5F5F5` inset conversion statement with bottom hairline verified-contact bar (`mb-section-compact`).

---

## 3. Tailwind-First Compliance Verification

- **Zero new CSS files**, zero CSS Modules, zero CSS-in-JS, and **zero modifications required to `app/globals.css`** — every token, grid template (`grid-asymmetric-4-8`, `grid-asymmetric-5-7`, `grid-asymmetric-13-10`), measure (`measure-narrow`, `measure-prose`), aspect ratio (`aspect-video`, `aspect-editorial`, `aspect-photo`), radius (`rounded-panel`, `rounded-frame`, `rounded-subtle`), and custom variant (`hover-fine`) was consumed directly from Phase 08–12 foundations.
- **Zero hardcoded HEX colours** in any Phase 13 component; inline SVGs reference semantic CSS custom properties (`var(--color-foreground)`, `var(--color-border)`, `var(--color-pure-white)`, `var(--color-off-white)`, `var(--color-pure-black)`).
- **Zero competing Tailwind/GSAP transitions**: GSAP animates outer wrappers (`[data-motion-media-inner]`, `<Reveal>`, `<Parallax>`, `[data-eco-stage-card]`), while Tailwind handles static hover/focus state transitions on `<Image>`, `<Link>`, and `<ButtonLink>`.
