---
trigger: glob
globs: "*.ts, **/*.ts, **/*.tsx, **/*.css, tsconfig.json, eslint.config.mjs"
description: "Strict TypeScript, Tailwind CSS v4, module boundaries, and folder organization conventions."
---

# Frontend Architecture & TypeScript Rules

Apply these standards alongside `docs/frontend-architecture.md` whenever editing TypeScript, TSX, CSS, or compiler/linter configs.

## Directory & Module Discipline

- Keep the root-level `app/` directory; never introduce a `src/` folder or relocate existing files arbitrarily.
- Create target directories (`components/ui/`, `components/layout/`, `components/sections/`, `components/motion/`, `hooks/`, `lib/`, `data/`, `types/`, `public/*`) incrementally only when actual files require them.
- Keep components single-responsibility: separate shared chrome (`components/layout/`) from page sections (`components/sections/`), motion wrappers (`components/motion/`), and structured content (`data/`).
- Extract reusable primitives into `components/ui/` only when genuine reuse exists; avoid premature abstractions and speculative wrapper layers.
- Do not add UI frameworks, CSS libraries, or competing tooling without explicit approval.

## Strict TypeScript

- Respect `strict: true` in `tsconfig.json`; keep `npx --no-install tsc --noEmit` passing with zero errors.
- Avoid `any`; use `unknown` with runtime narrowing or explicit domain types.
- Explicitly type exported component props, shared data structures, and utility signatures.
- Consolidate reusable cross-file interfaces and domain types in `types/` rather than duplicating type definitions.
- Use the configured `@/*` → `./*` alias for cross-directory imports and relative paths for sibling modules.

## Tailwind CSS v4 (`@tailwindcss/turbopack`)

- Rely on the existing Tailwind CSS `4.3.3` Turbopack loader in `next.config.ts` and `@import "tailwindcss";` in `app/globals.css`; do not add a conflicting PostCSS or Tailwind v3 config unless explicitly required.
- Use established Tailwind scale values and approved `@theme` design tokens once defined—including typography tokens `--font-display` (Belleza, Regular `400` only; never synthesise unsupported weights—use Montserrat for stronger emphasis), `--font-heading` (Montserrat), and `--font-body` (Inter); avoid arbitrary bracket values when a design token exists.
- Avoid duplicating long, identical utility lists across repeated elements—extract focused components or small semantic patterns where genuine repetition occurs.
- Author responsive classes mobile-first (`base` → `sm:` → `md:` → `lg:` → `xl:`) with consistent container and spacing rhythm.
