---
trigger: glob
globs: "*.ts, **/*.ts, **/*.tsx, **/*.css, tsconfig.json, eslint.config.mjs"
description: "Strict TypeScript, Tailwind CSS v4, module boundaries, and folder organization conventions."
---

# Frontend Architecture & TypeScript Rules

Apply these standards alongside `docs/frontend-architecture.md` whenever editing TypeScript, TSX, CSS, or compiler/linter configs.

## Directory & Module Discipline

- Keep the root-level `app/` directory; never introduce a `src/` folder or relocate existing files arbitrarily.
- Create remaining target directories (`components/sections/`, `public/*`) incrementally only when actual files require them; reuse existing Phase 08 primitives (`components/{layout,typography,ui,media}/`, `lib/{fonts,utils}.ts`), Phase 09 motion modules (`lib/motion/`, `hooks/motion/`, `components/motion/`), and Phase 10 global navigation (`components/navigation/`, `data/navigation.ts`, `types/navigation.ts`, `hooks/use-scroll-lock.ts`).
- Keep components single-responsibility: separate shared chrome & layout primitives (`components/layout/`), typography (`components/typography/`), UI primitives (`components/ui/`), media (`components/media/`), page sections (`components/sections/`), motion wrappers (`components/motion/`), and structured content (`data/`).
- Extract reusable primitives into `components/ui/` only when genuine reuse exists; avoid premature abstractions and speculative wrapper layers.
- Do not add UI frameworks, CSS libraries, or competing tooling without explicit approval.

## Strict TypeScript

- Respect `strict: true` in `tsconfig.json`; keep `npx --no-install tsc --noEmit` passing with zero errors.
- Avoid `any`; use `unknown` with runtime narrowing or explicit domain types.
- Explicitly type exported component props, shared data structures, and utility signatures.
- Consolidate reusable cross-file interfaces and domain types in `types/` rather than duplicating type definitions.
- Use the configured `@/*` → `./*` alias for cross-directory imports and relative paths for sibling modules.

## Tailwind-First Styling Architecture (`@tailwindcss/turbopack` `4.3.3`)

Apply alongside `docs/design-system/tailwind-styling-conventions.md` across all pages, components, sections, and motion wrappers.

- **Primary Styling Solution**: Rely on Tailwind CSS `4.3.3` via `@tailwindcss/turbopack` in `next.config.ts` and `@import "tailwindcss";` in `app/globals.css`. Do **not** create per-page/component CSS files, CSS Modules, Sass, styled-components, Emotion, or a conflicting PostCSS / Tailwind v3 config without explicit approval.
- **Follow the 7-Step Styling Decision Hierarchy**:
  1. Existing native Tailwind utilities (`flex`, `grid`, `h-0.5`, `tracking-tight`, `sr-only`).
  2. Existing `@theme` / `@theme inline` tokens and `@utility` / `@custom-variant` rules in `app/globals.css` (`bg-background`, `text-foreground`, `bg-surface`, `text-text-primary`, `text-text-secondary`, `text-text-muted`, `border-border`, `border-border-strong`, `bg-divider`, `bg-action-primary`, `px-gutter`, `py-section`, `max-w-page`, `measure-prose`, `lg:grid-asymmetric-*`, `grid-header-3track`, `h-header`, `pt-header`, `top-header`, `text-hero-editorial`, `px-bleed-align`, `scroll-px-bleed-align`, `short-desktop:`, `aspect-editorial`, `duration-base`, `z-header`, `split-line-mask`).
  3. Tailwind responsive, state, and media modifiers (`sm:`..`xl:`, `hover:`, `focus-visible:`, `active:`, `disabled:`, `group-hover:`, `peer-*`, `motion-reduce:`).
  4. Reusable React components when markup and styling repeat together.
  5. New custom Tailwind v4 `@utility` rules only for genuinely repeated non-trivial styling patterns (never trivial 1:1 renames or single-use abstractions).
  6. `@layer components` with `@apply` strictly for recurring semantic contracts (`.skip-link`, `.editorial-prose`), never to recreate traditional CSS stylesheets.
  7. Minimal vanilla CSS only when Steps 1–6 cannot reasonably solve the requirement (e.g., `[data-surface="light | soft"]` custom-property scoping, `color-scheme: only light`, `font-synthesis-weight: none`, `@media (prefers-reduced-motion)` / `forced-colors` baselines).
- **Token, Light-Only & Typographic Label Guardrails**: Never hardcode HEX values when semantic tokens exist. `#FF5722`, `#FF5500`, `#C85C2A`, and Tailwind default `orange-*` are retired/disabled from UI (`DEC-025`). Never add `dark:` theme variants, `prefers-color-scheme: dark` theme switching, or dark full-width website sections. Never add short decorative horizontal lines, bars, strokes, dots, squares, or animated decorative lines before, beside, or after section labels, eyebrows, section numbers, subtitles, headings, or section introductions (`DEC-026`); rely on typography, spacing, and alignment while preserving functional borders, meaningful underlines, menu icons, form boundaries, accessibility indicators, and necessary structural dividers. Promote repeated arbitrary bracket values into `@theme` or `@utility`. Never give a Tailwind v4 `--container-*` token the same suffix as any `--spacing-*` token (use `max-w-page`, `max-w-narrow`, `max-w-wide`).
- **Mobile-First & Non-Competing Motion**: Author responsive classes mobile-first (`base` → `sm:` → `md:` → `lg:` → `xl:`). Keep Tailwind responsible for static layout/styling and Level 1 CSS micro-interactions, and do not pair competing Tailwind `transition-transform` / `transition-opacity` classes on elements actively tweened by GSAP.
