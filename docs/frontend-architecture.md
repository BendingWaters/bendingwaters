# Frontend Architecture — Bending Waters Africa

## 1. Next.js 16 App Router Conventions

This project runs **Next.js `16.5.3`** with Turbopack, `cacheComponents: true`, and `partialPrefetching: true` configured in `next.config.ts`.

- **Always verify against bundled docs**: Read relevant guides in `node_modules/next/dist/docs/` before adopting new APIs or routing patterns.
- **App Router & Typed Helpers**: Use root-level `app/` file conventions (`layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `sitemap.ts`, `robots.ts`) and Next.js 16 global route helpers (`LayoutProps<"/...">`, `PageProps<"/...">`) where appropriate.
- **Cache Components & Partial Prerendering**:
  - Keep public marketing and editorial pages statically prerenderable by default.
  - Use `"use cache"` paired with `cacheLife()` / `cacheTag()` for shared cacheable async reads when dynamic data is introduced.
  - Wrap uncached async reads or runtime APIs (`cookies()`, `headers()`, `searchParams`, dynamic `params`) in `<Suspense>` boundaries so routes preserve static shells and instant navigation.
- **Metadata & Assets**: Use the Next.js Metadata API (`metadata` / `generateMetadata`), `next/image`, `next/font/google` (for the approved `Belleza`, `Montserrat`, and `Inter` font families during the global design system phase), and `next/link` rather than raw HTML equivalents.
- **Linting**: Next.js 16 removed `next lint`. Run ESLint directly via `npm run lint` (`eslint` with `eslint.config.mjs`).

## 2. Server and Client Component Principles

- **Server Components by Default**: All routes, layouts, sections, and content presentation components should be React Server Components unless browser interactivity or APIs are required.
- **Leaf-Level Client Boundaries**: Add `"use client"` only to the smallest component boundary that needs React state/effects, DOM event handlers, browser APIs, or GSAP animations.
- **No Unnecessary Client Fetching**: Load public page and blog content on the server so search engines and users receive full HTML on first paint without client-side loading waterfalls.
- **Hydration Safety**: Avoid non-deterministic values (`Date.now()`, `Math.random()`, `window` dimensions) during initial render; defer browser-only logic to effects or `useGSAP()`.

## 3. React Component Conventions

- **Single Responsibility**: Keep each component focused on one clear job; split overly large files when responsibilities diverge.
- **Genuine Reuse Only**: Extract shared UI primitives into `components/ui/` only when genuine reuse exists; avoid premature abstractions or speculative wrappers.
- **Clear Separation of Concerns**:
  - Shared chrome (header, navigation, footer, page shells) → `components/layout/`.
  - Page-specific narrative blocks (hero, capabilities, case studies, CTA bands) → `components/sections/`.
  - Scoped animation wrappers and motion primitives → `components/motion/`.
  - Structured static/typed content separate from presentation → `data/`.
- **Semantic HTML**: Use proper landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), one `<h1>` per page, logical heading order, and native `<button>`/`<a>` elements.

## 4. TypeScript Standards

- **Strict Mode**: `tsconfig.json` enforces `strict: true` and `noEmit: true`. Keep `npx --no-install tsc --noEmit` passing with zero errors.
- **No Unnecessary `any`**: Use `unknown` with type narrowing or explicit domain types instead of `any`.
- **Shared Domain Types**: Place reusable cross-module domain interfaces/types in `types/` rather than duplicating identical type definitions across files.
- **Explicit Boundaries**: Explicitly type exported component props, utility inputs/outputs, and structured data models.
- **Import Aliases**: Use the configured `@/*` alias (mapped to `./*`) consistently for cross-directory imports, and relative imports for sibling files.

## 5. Tailwind-First Styling Architecture (`Tailwind CSS v4`)

Authoritative specification: **[docs/design-system/tailwind-styling-conventions.md](design-system/tailwind-styling-conventions.md)**.

- **Primary Styling Solution**: Tailwind CSS `4.3.3` runs via `@tailwindcss/turbopack` configured in `next.config.ts`, imported via `@import "tailwindcss";` in `app/globals.css` (no `postcss.config.*` or `tailwind.config.*`). Tailwind utility classes are mandatory as the primary styling mechanism across all pages, layouts, sections, and primitives. Do **not** add separate per-page/component CSS files, CSS Modules, Sass, styled-components, Emotion, or competing CSS frameworks without explicit approval.
- **7-Step Styling Decision Hierarchy**:
  1. Existing native Tailwind utilities (`flex`, `grid`, `h-0.5`, `tracking-tight`, `sr-only`).
  2. Existing `@theme` / `@theme inline` tokens and `@utility` rules in `app/globals.css` (`bg-background`, `text-foreground`, `bg-surface`, `text-text-primary`, `text-text-secondary`, `text-text-muted`, `border-border`, `border-border-strong`, `bg-divider`, `bg-action-primary`, `px-gutter`, `py-section`, `max-w-page`, `measure-narrow|prose|wide`, `lg:grid-asymmetric-*`, `grid-header-3track`, `h-header`, `pt-header`, `top-header`, `aspect-editorial|photo|portrait|portrait-tall|panorama`, `duration-fast|base|editorial`, `z-elevated..z-skip`, `split-line-mask`).
  3. Tailwind responsive, state, and media modifiers (`sm:`..`xl:`, `hover:`, `focus-visible:`, `active:`, `disabled:`, `group-hover:`, `peer-*`, `motion-reduce:`).
  4. Reusable React components when both markup and styling repeat.
  5. New custom Tailwind v4 `@utility` rules only for genuinely repeated non-trivial styling patterns (never trivial 1:1 renames or single-use abstractions).
  6. `@layer components` with `@apply` strictly for recurring semantic contracts (`.skip-link`, `.editorial-prose`), never to recreate traditional BEM/CSS architecture.
  7. Minimal vanilla CSS *only* for technically justified exceptions (`[data-surface="light | soft"]` custom-property tonal scoping, `color-scheme: only light`, `font-synthesis-weight: none` on Belleza, global `@media (prefers-reduced-motion)` / `forced-colors` guardrails, and GSAP runtime inline transforms).
- **Token Discipline, Light-Only & Collision Guardrails (`DEC-025`, `2026-12-31`)**: Single-source `@theme` / `@theme inline` tokens and light-only `[data-surface="light | soft"]` contexts enforce the approved monochromatic palette (`#FFFFFF`, `#F5F5F5`, `#E5E5E5`, `#A3A3A3`, `#525252`, `#171717`, `#000000` + WCAG AA helpers `#666666`, `#737373`, `#262626`), retiring `#FF5722`/`#FF5500`/`#C85C2A` and disabling default Tailwind `orange-*`. Never add `dark:` variants, `prefers-color-scheme: dark` overrides, or dark section surfaces; `app/layout.tsx` exports `viewport = { colorScheme: "only light", themeColor: "#ffffff" }`. Typography roles remain `--font-display` (`Belleza 400`), `--font-heading` (`Montserrat`), `--font-body` (`Inter`), fluid scales, and containers (`max-w-narrow`, `max-w-page`, `max-w-wide` — avoiding `--container-*`/`--spacing-*` suffix collisions in Tailwind v4). Promote recurring arbitrary bracket values into tokens and keep Tailwind static/Level 1 transitions cleanly separated from GSAP-animated properties.
- **Mobile-First Breakpoints**: Write base styles for mobile first and layer responsive overrides (`sm:`, `md:`, `lg:`, `xl:`) consistently.

## 6. Folder Organisation

Preserve the root-level `app/` directory and **never** introduce a `src/` directory. Grow into the following structure incrementally — create folders only when files are actually needed:

```text
bendingwaters/
├── app/                 # App Router routes, layouts, metadata files, globals.css
├── components/
│   ├── ui/              # Reusable UI primitives (Button/ButtonLink, TextLink, Divider, SectionLabel, VisuallyHidden)
│   ├── layout/          # Layout primitives (Container, Section, EditorialGrid) + future shared footer
│   ├── navigation/      # Production global header & navigation (SiteHeader, pure-RSC SiteHeaderStaticFallback, NavigationBrand, MenuTrigger, NavigationLink, ServicesDropdown, NavigationMenu)
│   ├── typography/      # Typography primitives (Heading/HeadingEmphasis, Text)
│   ├── media/           # Media presentation primitives (MediaFrame using Next.js 16 preload semantics)
│   ├── sections/        # Future page sections and editorial modules
│   └── motion/          # Client-side GSAP motion wrappers (Reveal, TextReveal, ImageReveal, StaggerReveal, Parallax, HairlineDraw, InteractiveCardMotion, MagneticCta, ScrollRefreshCoordinator) + pure RSC StaggerItem
├── hooks/
│   ├── use-scroll-lock.ts # CLS-free modal overlay scroll locking with scrollbar compensation
│   └── motion/          # Scoped GSAP lifecycle & capability hooks (useMotionPreference, useNavigationMotion, useReveal, useStaggerReveal, useTextReveal, useImageReveal, useParallax)
├── lib/                 # Fonts (fonts.ts), pure utilities (utils.ts), motion architecture (lib/motion/*), future metadata/data/SEO helpers
├── data/                # Structured content definitions separate from UI (navigation.ts)
├── types/               # Shared TypeScript interfaces and domain types (navigation.ts)
├── public/
│   ├── images/          # Static imagery
│   ├── videos/          # Optimised video assets
│   ├── fonts/           # Optional; approved brand fonts load via next/font/google
│   └── icons/           # Verified brand/UI icons
├── docs/                # Persistent architecture, strategy, and decision docs
├── .agents/rules/       # Antigravity scoped project rules
├── AGENTS.md            # Always-active workspace instructions
├── next.config.ts
├── tsconfig.json
└── eslint.config.mjs
```

## 7. Phase 07 Approved Route, Component & Content Layer Specs (`2026-12-30`)

Approved pre-implementation architecture blueprints for Next.js `16.5.3` (`cacheComponents: true`, `partialPrefetching: true`, `"use cache"`, `cacheLife`, `cacheTag`, `PageProps`/`LayoutProps`, `<Activity>` nav reset, narrow `"use client"` leaves, and `<Suspense>` around `/contact` query params) are consolidated in `docs/architecture/approved-architecture.md` (with pending operational/migration confirmations tracked in `docs/project-decisions.md`):

- `docs/architecture/approved-architecture.md` — Authoritative approved architecture reference for Phase 08+.
- `docs/architecture/nextjs-route-architecture.md` — Approved root `app/` route tree, rendering/caching matrix, RSC/Client boundaries, and CMS-agnostic `lib/content/` boundary.
- `docs/architecture/component-inventory.md` — Planned reusable layout, UI, section, and motion primitives (without premature abstractions).
- `docs/architecture/content-model.md` — CMS-agnostic entity schema, field validation rules, and relationships.
- `docs/design-system/` — Phase 08 implemented design system tokens, fluid typography/spacing scales, RSC primitives (`components/{layout,typography,ui,media}/`), Next.js 16 `MediaFrame` (`preload` replacing deprecated `priority`), accessibility foundations, and dev-only `/design-system` verification report.
- `docs/motion-system/` — Phase 09 implemented GSAP `3.15.1` motion tokens, modular plugin entrypoints (`lib/motion/*`), lifecycle hooks (`hooks/motion/*`), composable RSC-friendly motion wrappers (`components/motion/*`), isolated navigation/signature prototypes, Next.js 16 page transition guidance, and dev-only `/motion-playground` verification report.
- `docs/navigation/` — Phase 10 implemented global header & navigation architecture (`components/navigation/*`, `data/navigation.ts`, `types/navigation.ts`, `hooks/use-scroll-lock.ts`, `hooks/motion/use-navigation-motion.ts`), root `<Suspense>` integration for `cacheComponents: true`, dev-preview isolation, and verification report.
