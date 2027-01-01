# Design System Overview — Bending Waters Africa

- **Phase**: Phase 08 — Global Design System and Typography Implementation
- **Date**: `2026-12-30` *(Amended `2026-12-31` under **`DEC-025` — Light-Only Monochromatic Design System**)*
- **Status**: **IMPLEMENTED & AMENDED (`2026-12-31`)** *(see [design-system-verification.md](design-system-verification.md) for latest technical and browser verification results)*
- **Authoritative Creative & Architectural Inputs**:
  - [approved-creative-direction.md](../creative-direction/approved-creative-direction.md)
  - [approved-architecture.md](../architecture/approved-architecture.md)
  - [project-decisions.md](../project-decisions.md)

---

## 1. Objectives

The Bending Waters Africa Global Design System establishes the single authoritative visual, typographic, layout, and accessibility foundation for all upcoming website phases (Phase 09 GSAP Motion Architecture, Phase 10 Core Pages & Real Estate Marketing Pillar, Phase 11 Insights & Forms, and Phase 12 Launch QA).

It is intentionally engineered as a **focused light-only monochromatic editorial foundation** rather than a generic SaaS component library:
- Expresses a refined **Light-Only Monochromatic Visual Identity** (`#FFFFFF` White primary canvas, `#F5F5F5` Off White, `#E5E5E5` Light Grey, `#A3A3A3` Medium Grey decorative/inactive only, `#525252` Dark Grey, `#171717` Near Black, `#000000` Pure Black primary visual accent — `DEC-025`), communicating hierarchy through typography, whitespace, editorial composition, imagery, and refined motion rather than coloured UI accents.
- Translates **Bending Spoons'** typographic contrast, graphic precision, and corporate credibility into **Belleza**, **Montserrat**, and **Inter**.
- Delivers **WAAW Design's** monochromatic visual restraint, asymmetric editorial layouts, fluid whitespace pacing, tight curated media grids (`6px–8px`), and framed light tonal inset panels.
- Enforces **WCAG 2.2 AA** accessibility, permanent light-only enforcement (`color-scheme: only light`), **React Server Component** defaults, **Tailwind CSS v4** CSS-first tokens, and **Phase 09 GSAP motion readiness**.

---

## 2. Approved Creative Direction Alignment

| Design Category | Authoritative Reference | Design System Realisation |
| --- | --- | --- |
| **Brand identity & authentic assets** | Bending Waters Africa | Verified business facts & preserved company logo files (distinguished from website UI palette). |
| **Light-only monochromatic palette** | WAAW Design (`DEC-025`) | Locked `#FFFFFF`..`#000000` tokens in `app/globals.css` (`color-scheme: only light`); retired `#FF5722`, `#FF5500`, `#C85C2A`, Tailwind `orange-*`, dark mode, and dark sections. |
| **Typographic treatment** | Bending Spoons | Dramatic scale contrast (`44px–100px` hero vs. `16px–18px` body) in `Belleza 400`, `Montserrat` variable, and `Inter` variable via `next/font/google`. |
| **Graphic language** | Bending Spoons | Clean `1px` greyscale structural dividers (`Divider`), pure typographic section labels (`SectionLabel` — zero decorative bars/dots/shapes under `DEC-026`), restrained corners (`0px`, `4px`, `8px`, `20px`), zero decorative gradients or drop shadows. |
| **Photography & Media framing** | Bending Spoons + WAAW | `MediaFrame` enforcing explicit aspect ratios (`16/9`, `4/3`, `4/5`, `1/1`), light studio mats (`#F5F5F5`/`#EBEBEB`), optional non-destructive `tone="monochrome"`, and CLS-safe `next/image`. |
| **Layout philosophy** | WAAW Design | `Container`, `Section` (light-only `surface="light | soft"` + `inset` framed panels), and `EditorialGrid` (`4:8`, `5:7`, `1.3:1`, `56px / 5fr / 9fr`, `12`-col). |
| **Editorial reading direction** | WAAW Design | Dedicated `.editorial-prose` typography system (`66ch` measure, `Inter` `17–18px`, `1.72` leading) for future `/blog/[slug]` articles. |

---

## 3. Architecture Overview

The system follows a strict three-layer model with zero unapproved third-party UI or CSS helper dependencies:

1. **Foundation Tokens & Custom Utilities (`app/globals.css` + `lib/fonts.ts` + `app/layout.tsx`)**:
   - Single authoritative CSS-first Tailwind CSS v4 `@theme`, `@theme inline`, `@utility`, and `@layer components` configuration loaded through `@tailwindcss/turbopack@4.3.3` (see [tailwind-styling-conventions.md](tailwind-styling-conventions.md)).
   - Permanent light-only enforcement via `color-scheme: only light` in `app/globals.css` and `viewport = { colorScheme: "only light", themeColor: "#ffffff" }` in `app/layout.tsx`.
   - Self-hosted Google Fonts (`Belleza 400`, `Montserrat` variable, `Inter` variable) attached once on `<html>`.
2. **Light-Only Surface Differentiation (`[data-surface="light | soft"]`)**:
   - Subtle tonal separation between Pure White (`#FFFFFF`) and Off White (`#F5F5F5`) with automatically calibrated nested surfaces and borders — zero dark sections and zero theme switching.
3. **Reusable RSC Primitives (`components/{layout,typography,ui,media}/`)**:
   - Eleven Server Component primitives forwarding React 19 refs cleanly for GSAP scoping without modifying core layout markup.

---

## 4. Usage Conventions

- **Follow the Mandatory Tailwind-First Styling Standard ([tailwind-styling-conventions.md](tailwind-styling-conventions.md))**: Prioritise native Tailwind utilities, design tokens (`bg-background`, `text-foreground`, `bg-surface`, `text-text-primary`, `text-text-secondary`, `text-text-muted`, `border-border`, `border-border-strong`, `bg-divider`, `bg-action-primary`, `px-gutter`, `py-section`, `max-w-page`), custom `@utility` rules, and reusable React primitives over vanilla CSS.
- **Never scatter hardcoded colours** or reintroduce retired orange tokens (`#FF5722`, `#FF5500`, `#C85C2A`, `orange-*`), dark sections, or `dark:` theme switches.
- **No decorative label lines or markers (`DEC-026`)**: Never place short horizontal strokes, bars, dots, squares, icons, or animated decorative lines before, beside, or after section labels, eyebrows, section numbers, subtitles, headings, or section introductions. Preserve functional borders, meaningful underlines, menu icons, form boundaries, accessibility indicators, and necessary 1px structural dividers.
- **Keep components Server Components by default**: do not add `"use client"` to design system primitives; wrap them in narrow client leaves only when interactivity or GSAP motion is required.
- **Preserve semantic HTML separation**: decouple heading levels (`as="h1".."h6"`) from visual sizes (`size="hero".."h6"`), use `<Button>` for actions, and use `<ButtonLink>` / `<TextLink>` for navigation.
- **Never hide content globally**: keep all SSR content visible at `opacity: 1` so future Phase 09 GSAP sequences progressively enhance rather than gate content.

---

## 5. Documentation Map

- [tailwind-styling-conventions.md](tailwind-styling-conventions.md) — Mandatory Tailwind-first styling standard, 7-step decision hierarchy, `@utility` / `@layer components` rules, vanilla CSS exceptions, and Tailwind/GSAP boundaries.
- [colour-tokens.md](colour-tokens.md) — Brand palette, supporting neutrals, semantic tokens, light/dark contexts, and WCAG 2.2 AA contrast audit.
- [typography-system.md](typography-system.md) — `next/font/google` configuration, role discipline, fluid scale, mixed-font headings, and `.editorial-prose`.
- [spacing-and-layout.md](spacing-and-layout.md) — Fluid gutters, section rhythm, container ceilings, and WAAW editorial grid patterns.
- [component-primitives.md](component-primitives.md) — Props, examples, and accessibility standards for all 11 primitives.
- [accessibility-foundations.md](accessibility-foundations.md) — WCAG 2.2 AA contrast, focus rings, touch targets, reduced motion, and 200% zoom rules.
- [media-guidelines.md](media-guidelines.md) — `MediaFrame` ratios, studio mats, Next.js 16 `preload` semantics, captions, and asset authenticity rules.
- [design-system-verification.md](design-system-verification.md) — Build, lint, typecheck, compiled CSS/font checks, and browser verification status.
- [design-system-summary.md](design-system-summary.md) — Executive summary, inventory of changes, and Phase 09 readiness.
