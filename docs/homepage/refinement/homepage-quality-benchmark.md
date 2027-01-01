# Homepage Quality Benchmark — Guiding Phase 13 (`HP-02`–`HP-08`)

- **Established**: Phase 12 (`2026-12-31`) from the project-owner-approved & refined Homepage Hero (`HP-01`) and Global Header (`GL-HEADER`)
- **Purpose**: Define concrete, reusable visual, typographic, spacing, media, CTA, motion, and engineering quality standards that **Phase 13 — Remaining Homepage Sections Development** (`HP-02` through `HP-08`) MUST maintain.
- **Anti-Monotony Mandate**: Maintain visual consistency and editorial calm across the homepage **without** forcing every section to repeat the hero's centered layout. Vary compositions purposefully (`4:8` asymmetric splits, framed `#F5F5F5` inset panels, hairline numbered ledgers, `1.3fr : 1fr` editorial spreads) per [docs/architecture/homepage-blueprint.md](../../architecture/homepage-blueprint.md).

---

## 1. Typography Proportions & Restraint

- **Preserve Approved Roles (`DEC-006`)**:
  - **Belleza (`font-display`, Regular `400` ONLY — `font-synthesis-weight: none`)**: Section `<h2>` titles, editorial display statements, proper business unit names (`BW Marketing Collective`, `BW Media`, `BW Labs`, `BW Academy`, `BW Ventures`), and flagship case study headlines.
  - **Montserrat (`font-heading`, `500–600`)**: Tracked uppercase `SectionLabel` eyebrows (`text-label`, `01 / ...`), tabular indices, structural `<h3>`/`<h4>` titles where weight contrast is required, and inline `<HeadingEmphasis>`.
  - **Inter (`font-body`, `400–600`)**: Body paragraphs (`text-body` / `text-body-sm`), descriptions, interface metadata (`text-caption`), buttons, and links.
- **Calibrated Scale Hierarchy (No Oversized Corporate Shouting)**:
  - Hero `<h1>` is calibrated at `text-hero-editorial` (`36px → 60px`). Subsequent homepage section `<h2>` headings should step harmoniously **at or below** the hero's visual weight — typically `text-h2` (`30px → 56px`) or `text-subdisplay` (`26px → 40px`) rather than exceeding the `<h1>` (`text-hero` `100px` should NOT overpower `HP-01` on the same page).
- **Measure & Wrapping Discipline**:
  - Cap centered/editorial headings with font-proportional or balanced measures (`text-balance`, e.g., `max-w-[12.5em]`–`max-w-[16em]`) so `768px` tablet never collapses headlines awkwardly or creates lone orphan words.
  - Keep body copy measures strictly **`≤ 66ch`** (`measure-narrow` `48ch`, `max-w-[34rem]` `544px`, or `measure-prose` `66ch`), avoiding wide full-container paragraphs.
- **Content Density**: Write crisp, anti-jargon B2B copy. One headline + one concise thesis sentence + structured scannable proof beats dense multi-paragraph corporate walls.

---

## 2. Page Gutters, Vertical Rhythm & Surface Alternation

- **Universal Horizontal Spine**: Every section MUST align its left and right content boundaries to `<Container size="standard">` (`max-w-page` `1320px` + `px-gutter`), and any full-bleed horizontal rail or edge-bleeding showcase MUST use `px-bleed-align` + `scroll-px-bleed-align` so media aligns `0.0px` flush with the header wordmark across `1920px–320px`.
- **Light-Only Surface Rhythm (`DEC-025`)**: Alternate subtly between **Pure White (`surface="light"`, `#FFFFFF`)** and **Framed Off-White Inset (`surface="soft" inset`, `#F5F5F5` + `rounded-panel` + `#E5E5E5` hairline border)** per `homepage-blueprint.md` — **zero dark sections**, **zero orange accents**, **zero gradients**, **zero glassmorphism (`backdrop-blur`)**.
- **Section Vertical Cadence**: Use Phase 08 spacing tokens (`spacing="default"` `py-section` for standard chapters, `spacing="compact"` `py-section-compact` for transitional or inset-adjacent chapters) rather than arbitrary pixel heights or trapped `100vh` blocks.
- **Structural Separation Over Boxes**: Use whitespace and clean 1px structural `<Divider />` / `border-divider` rules to organise rows and editorial columns — avoid repetitive rounded card grids around every piece of text.

---

## 3. Decorative Restraint (`DEC-026` — Strictly Enforced)

- **Zero Decorative Label Strokes**: Never add short horizontal dashes, bars, animated strokes, dots, or geometric squares before, beside, or after `SectionLabel`, section indices, eyebrows, or headings. (`SectionLabel` relies purely on Montserrat tracking, tabular numerals, and monochromatic ink contrast.)
- **Permitted Functional Graphics Only**: 1px full-width/column structural dividers, meaningful link underlines (`TextLink`), clean `1.5px` geometric icons, interactive state borders (`border-foreground`), and functional architectural SVG connectors (such as `HP-03`'s 5-unit flywheel diagram).

---

## 4. CTA & Link Hierarchy

- **Unified Pill Vocabulary for Primary/Secondary Actions**:
  - **Primary Action**: `<ButtonLink variant="primary" shape="pill" size="sm" | "md">` — Pure Black `#000000` fill, Pure White `#FFFFFF` ink (`21:1`), `#262626` hover, natural sentence case (`"Book a consultation"`, `"Explore real estate marketing"`), `min-h-11` (`44px+`).
  - **Secondary Action**: `<ButtonLink variant="outline" shape="pill" size="sm" | "md">` — Transparent fill, `#737373` border → `#000000` border + `#F5F5F5` fill on hover.
  - **Editorial / Tertiary Action**: `<TextLink variant="editorial" showArrow>` — Underlined `#000000` link with clean directional arrow glide (used for `"View all case studies →"`, `"Explore all insights →"`, `"Read our story →"`).
- **One Clear Conversion Focus per Section**: Never crowd a section with 3+ competing solid black pills; pair at most one primary pill with one outline pill or editorial text link.

---

## 5. Imagery & Portfolio Presentation

- **Authentic Full Colour for Client Work**: Always display verified Bending Waters Africa client work (`Ama-Zuma`, `Okpako & Company`, `WaterHouse Analytics`, `OaksPlace Montessori`, `NIDC Foundation`, `Exepath`, etc.) in their genuine original colours inside crisp `rounded-frame` (`8px`) `border-border` neutral mats (`bg-surface`). Never force grayscale onto client brand collateral or fabricate projects/metrics (`DEC-010`, `DEC-013`, `DEC-014`).
- **Standardised Aspect Ratios & `next/image` Discipline**: Use tokenised ratios (`aspect-photo` `3:2`, `aspect-editorial` `4:3`, `aspect-video` `16:9`, `aspect-portrait` `4:5`), exact CSS-matched `sizes` strings, `loading="lazy"` on all below-the-fold media (only `HP-01` Tile 1 uses `preload` + `fetchPriority="high"`), and `quality={75}` WebP/AVIF.
- **Accessible Interactive Captions**: If an image card displays visible text overlay/caption pills, ensure client/entity names never truncate on `320–360px`, maintain high edge contrast over light imagery (`border-soft-border shadow-xs`), gate hover-only transitions with `@custom-variant hover-fine`, and align link `aria-label` with visible text (WCAG 2.5.3).

---

## 6. GSAP Motion Timing & Lifecycle Discipline

- **Reuse Phase 09 Primitives & Tokens**: Import exclusively from `lib/motion/*`, `hooks/motion/*`, and `components/motion/*` (`Reveal`, `ImageReveal`, `StaggerReveal` + pure-RSC `StaggerItem`, `Parallax`, `InteractiveCardMotion`, `MagneticCta`).
- **WAAW Motion Feel**: Default curve `"bwEditorial"` (`cubic-bezier(0.2, 0.7, 0.1, 1)`), composed durations (`0.45s–0.78s` Level 2 reveals; `0.06s–0.085s` staggers capped at `0.48s`), short travel (`10–24px`), `once: true` for content reveals.
- **Zero Hydration Jump & Zero Competing Transitions**:
  - Never allow a `ScrollTrigger` scrubbing an initially visible element to start with non-zero offset at `scrollY = 0`.
  - Never animate `visibility: hidden` / `autoAlpha: 0` on public scroll-revealed copy (use `opacity` + `transform` only so keyboard `Tab`, screen readers, and `Ctrl+F` always reach content).
  - Never place Tailwind `transition-transform`/`transition-opacity` on an element actively tweened by GSAP.
  - Reserve Level 3 signature motion strictly for **1–2 flagship moments** across the entire homepage (specifically **`HP-03` Five-Unit Ecosystem** interactive showcase per `homepage-blueprint.md`).
  - Always gate responsive/reduced motion via `gsap.matchMedia()` with `allowMotion: "(prefers-reduced-motion: no-preference)"` and wrap route-level `<ScrollRefreshCoordinator />` inside `<Suspense fallback={null}>`.

---

## 7. Responsive, Accessibility & Tailwind-First Engineering Gates

- **Zero Horizontal Overflow**: Verify `document.documentElement.scrollWidth <= window.innerWidth` across `1920, 1440, 1280, 1024, 768, 430, 390, 360, 320`, landscape (`844×390`), and 200% zoom (`640px`).
- **RSC-First Architecture**: Author every homepage section (`HP-02`–`HP-08`) as a **React Server Component** receiving structured typed data from `data/`, pushing `"use client"` strictly into minimal motion or interactive leaves.
- **Tailwind-First Styling**: Consume `@theme` tokens, `@custom-variant` (`short-desktop`, `short-landscape`, `hover-fine`), and `@utility` helpers (`px-bleed-align`, `pr-scrollbar-safe`, `grid-asymmetric-*`) directly in TSX; zero inline styles for static CSS custom properties, zero CSS Modules, zero new libraries.
- **Strict Factual & Placeholder Honesty**: Flag any section awaiting confirmed client proof, company metrics, WhatsApp URL, or licensed architectural imagery (`DEC-011`–`DEC-014`, `DEC-020`) transparently without fabricating claims or reintroducing NP Digital remnants (`DEC-010`).
