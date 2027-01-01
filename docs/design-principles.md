# Design Principles — Bending Waters Africa

## 1. Design Direction

The redesigned Bending Waters Africa website must combine executive corporate authority with distinctive creative craft. Every screen should feel:

- Premium, confident, and contemporary.
- Creative, editorial, and visually distinctive.
- Intelligent, technologically progressive, and business-oriented.

Every layout, typographic, colour, and motion decision must serve a clear communication or usability purpose.

## 2. Reference Website Principles & Approved Creative Direction Matrix (`2026-12-30`, Amended `2026-12-31` under `DEC-025`)

The reference websites serve as structured conceptual inspiration only—neither is a template to clone or apply indiscriminately. On `2026-12-30`, the project owner established an authoritative category-by-category assignment, amended on `2026-12-31` (`DEC-025`) to adopt a **Light-Only Monochromatic Design System** inspired primarily by WAAW Design ([docs/creative-direction/approved-creative-direction.md](creative-direction/approved-creative-direction.md)):

| Design Category | Approved Reference |
| --- | --- |
| **Brand identity & authentic assets** | **Bending Waters Africa** *(Verified facts, official logo artwork preserved untouched; distinguished from the amended website UI palette)* |
| **Monochromatic visual treatment, Light backgrounds, Editorial composition, Typography relationships, Whitespace, Layout philosophy, Homepage hero (composition, layout, typography sizing, CTAs, media, motion, responsiveness — `DEC-027`), Motion personality, Signature animation, Navigation, Portfolio, Real estate marketing, Blog editorial direction** | **WAAW Design** (`https://waaw.design/`) |
| **Photography direction, Typographic treatment, Graphic language, Corporate credibility** *(Bending Spoons hero composition superseded by WAAW Design under `DEC-027`, `2026-12-31`)* | **Bending Spoons** (`https://bendingspoons.com/`, adapted to the approved light-only monochromatic palette) |
| **Business ecosystem presentation** | **Bending Spoons, adapted using WAAW Design's layout principles & light-only monochromatic palette** *(supporting recommendation)* |

### Conflict Resolution Hierarchy *(Approved `2026-12-30`)*
1. Approved Bending Waters Africa brand requirements.
2. Explicit project owner decisions in `docs/creative-direction/approved-creative-direction.md`.
3. Business objectives, SEO, accessibility (WCAG 2.2 AA), and performance requirements.
4. The assigned reference for the specific design category *(WAAW Design's general primary status NEVER overrides categories explicitly assigned to Bending Spoons)*.
5. WAAW Design as the general primary creative reference.
6. Bending Spoons as the general supporting corporate reference.

### Strict Non-Cloning Boundary

- Never copy exact page layouts, proprietary visuals, icons, copy, brand tokens (`#1500b0`, `#c7ff9f`), font families (`General Sans`, `Instrument Serif`), or source code from either reference site.
- Synthesise the category-assigned strengths of **WAAW Design** and **Bending Spoons** into an original light-only monochromatic digital experience built around **Bending Waters Africa's** authentic brand identity, verified business facts, and fixed Belleza/Montserrat/Inter typography.

## 3. Brand Identity Requirements

- Bending Waters Africa's authentic brand identity is non-negotiable *(Verified brand requirement)*.
- Use approved brand assets, logos, imagery, colour palettes, and verified business copy.
- Do **not** invent an unapproved colour palette or rebrand prior to leadership sign-off.
- Where brand assets or guidelines are unavailable, use clearly labelled neutral placeholders and request confirmation.

### Approved Light-Only Monochromatic Interface Palette & Hero Polarity Record (`DEC-025`, `2026-12-31`)

Authoritative specifications: **[docs/creative-direction/approved-creative-direction.md](creative-direction/approved-creative-direction.md)** & **[docs/design-system/colour-tokens.md](design-system/colour-tokens.md)** *(amend and supersede the `2026-12-30` Orange `#FF5722` UI accent, Deep Black `#0A0A0A` Hero, and alternating light/dark section rules while preserving historical brand research and official logo files)*.
- **Approved Light-Only Monochromatic Interface Palette (`DEC-025`)**: **White `#FFFFFF`** (primary background & approved Homepage Hero background), **Off White `#F5F5F5`** (supporting sections & subtle surface differentiation), **Light Grey `#E5E5E5`** (borders & dividers), **Medium Grey `#A3A3A3`** (decorative details & inactive states ONLY — never essential text), **Dark Grey `#525252`** (supporting copy), **Near Black `#171717`** (primary body text & selected elements), and **Pure Black `#000000`** (primary visual accent, major headings, primary actions, focus indicators). Subordinate WCAG 2.2 AA greyscale helpers: `#666666` muted text (`≥ 4.82:1` AA across all light surfaces), `#737373` interactive control borders (`≥ 4.35:1`), `#262626` primary button hover (`15.13:1` AAA), `#D4D4D4` soft dividers, `#EBEBEB` muted surfaces.
- **Strictly Light-Only Enforcement**: Never implement dark mode, automatic dark mode (`prefers-color-scheme: dark`), theme switching, dark full-width sections, dark hero backgrounds, or dark navigation overlays. `color-scheme: only light` keeps browser controls consistent even when the OS prefers dark mode.
- **Retired UI Colour Variations**: Previously approved `#FF5722` UI accent, legacy `#FF5500`/`#C85C2A`, and Tailwind `orange-*` utilities are retired and disabled at the theme level (`--color-orange-*: initial;`). Functional status feedback remains monochromatic by default (request approval before introducing non-greyscale status accents).
- **Photography & Media Authenticity**: Apply monochromatic/B&W photographic treatments selectively (`MediaFrame tone="monochrome"`) only where they strengthen art direction; preserve original colours for company/client logos, case studies, portfolio work, and colour-dependent imagery without altering source files.
- **Brand Naming & Logo Artwork (`DEC-008`, `DEC-009`)**: Provisional public-facing name **`Bending Waters Africa`** (`Bending Waters` short-form); preserve existing logo artwork (do not redesign); verified black wordmark `public/logo_black.png` active provisionally until clean vector SVGs arrive.

## 4. Typography & Layout Philosophy

### Implemented Typography System (`docs/design-system/typography-system.md`)

The three approved font families are self-hosted via `next/font/google` in `lib/fonts.ts` and exposed via `@theme inline` in `app/globals.css` with a `rem`-inclusive fluid `clamp()` scale and `.editorial-prose` reading foundation:

| Token | Font Family | Role | Weight Guidance |
| --- | --- | --- | --- |
| `--font-display` | **Belleza** | Primary display and heading typography | Available in **Regular (`400`)** only. Never artificially synthesise unsupported font weights (no faux bold). |
| `--font-heading` | **Montserrat** | Secondary headings and selected typographic emphasis | Use when stronger typographic weight or contrast is required alongside Belleza. |
| `--font-body` | **Inter** | Body text and interface typography | Use across prose, metadata, controls, and UI copy for high legibility. |

### Layout Principles

- **Editorial Hierarchy & Pure Typographic Labels (`DEC-026`, `2026-12-31`)**: Use deliberate scale contrast, line height, measure, weight, spacing, and alignment to establish immediate visual scanning order from eyebrow label to headline to supporting narrative to action. **Never** add short decorative horizontal lines, bars, strokes, dots, squares, icons, or animated decorative lines before, beside, or after section labels, eyebrows, section numbers, subtitles, headings, or section introductions. Preserve functional borders, meaningful link underlines, menu icons, form boundaries, accessibility indicators, and necessary 1px structural dividers.
- **Whitespace as Structure**: Use generous, rhythmic spacing rather than heavy boxes or borders to separate ideas and elevate perceived quality.
- **Compositional Variety**: Vary section rhythm intentionally to match narrative content (e.g., editorial statements, structured capability grids, case-study storytelling) while keeping an underlying grid discipline.
- **Mobile-First Clarity**: Design layouts to read cleanly on narrow screens first, expanding gracefully across tablet and desktop breakpoints without awkward crowding or horizontal overflow.

## 5. Visual Consistency

- **Phase 08 Implemented & Amended Global Design System (`2026-12-30`, amended `2026-12-31` under `DEC-025`)**: The authoritative light-only monochromatic visual tokens, fluid typography/spacing scales, Tailwind CSS v4 `@utility` / `@layer components` helpers, `[data-surface="light | soft"]` tonal contexts, `.editorial-prose` reading styles, and 11 RSC primitives (`components/{layout,typography,ui,media}/`) are implemented in `app/globals.css` and documented in `docs/design-system/` (mandatory styling standards in `docs/design-system/tailwind-styling-conventions.md`).
- **Phase 09 Implemented & Amended GSAP Motion Design System (`2026-12-30`, updated `2026-12-31`)**: Authoritative WAAW-informed motion tokens (`bwEditorial` = `0.2, 0.7, 0.1, 1`), modular GSAP `3.15.1` registration (`lib/motion/*`), lifecycle hooks (`hooks/motion/*`), composable wrappers (`components/motion/*`), and two isolated monochromatic signature prototypes are documented in `docs/motion-system/`.
- **Phase 10 Implemented & Amended Production Navigation & Header System (`2026-12-30`, updated `2026-12-31` to Light-Only Monochrome)**: Authoritative WAAW-inspired persistent light-only global header (`components/navigation/*`, `data/navigation.ts`, `docs/navigation/`): symmetrical 3-track desktop bar (`xl:grid-header-3track`) with `1024px–1279px` flex spacing, transparent-over-white to crisp solid `#FFFFFF` + `#E5E5E5` scrolled transition, crawlable inline 3-zone Services descriptor panel with Off-White `/real-estate-marketing` spotlight, full-screen white numbered mobile/tablet sheet (`01`–`06`), and verified Pure Black wordmark artwork (`public/logo_black.png`).
- Maintain consistent section padding, container widths, heading scales, and interactive state styling across all routes.
- Ensure every interactive element has clear hover, active, and keyboard focus states aligned with the monochromatic visual language.
- **Phase 11–13 Complete Production Homepage (`HP-01`–`HP-08`, `DEC-025`/`DEC-026`/`DEC-027`, `2026-12-31`–`2027-01-01`)**: Preserves the approved WAAW-led Pure White `#FFFFFF` Hero (`HP-01`, `docs/homepage/` & `docs/homepage/refinement/`) intact and completes `HP-02`–`HP-08` (`docs/homepage/sections/`) following [homepage-quality-benchmark.md](homepage/refinement/homepage-quality-benchmark.md): alternating Pure White (`#FFFFFF`) open layouts and framed Off-White (`#F5F5F5`, `rounded-panel`) inset chapters (`HP-03`, `HP-06`, `HP-08`), WAAW dual-tone Belleza `400` chapter headings paired with Montserrat `600` structural subheadings and Inter `400` prose (`≤ 66ch`), zero decorative label strokes, zero stock imagery misrepresented as deliverables, stretched-link portfolio/insights monographs, and zero-CSS-additions Tailwind-first execution.

## 6. Design Restrictions (Anti-Patterns to Avoid)

Explicitly avoid:
- Generic corporate website templates or cookie-cutter SaaS landing page patterns.
- Unnecessary background gradients or glowing decorative effects.
- Excessive rounded cards wrapping every piece of content.
- Random decorative shapes, stickers, or visual clutter without narrative purpose.
- Gratuitous animations that delay reading or distract from content.
- Overcrowded sections with competing focal points.
- Inconsistent spacing, misaligned grids, or repetitive identical card bands down an entire page.
- Sacrificing contrast, legibility, accessibility, or Core Web Vitals for visual novelty.
