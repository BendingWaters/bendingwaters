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

## 5. Tailwind CSS v4 Conventions

- **Installed Setup**: Tailwind CSS `4.3.3` runs via `@tailwindcss/turbopack` configured in `next.config.ts`, imported via `@import "tailwindcss";` in `app/globals.css` (no `postcss.config.*` or `tailwind.config.*`).
- **Token-Driven Styling**: Define approved brand tokens via Tailwind v4 `@theme` / CSS custom properties once the design system is established—including the approved typography tokens `--font-display` (Belleza, Regular `400` only; do not synthesise bold weights), `--font-heading` (Montserrat), and `--font-body` (Inter) integrated via `next/font/google`. Avoid arbitrary bracket values (e.g., `text-[17px]`, `mt-[37px]`) when an established token or scale step exists.
- **Maintainable Utilities**: Avoid excessive duplicated long utility strings across siblings; extract reusable components or minimal semantic classes where genuine repetition emerges.
- **Mobile-First Breakpoints**: Write base styles for mobile first and layer responsive overrides (`sm:`, `md:`, `lg:`, `xl:`) consistently.

## 6. Folder Organisation

Preserve the root-level `app/` directory and **never** introduce a `src/` directory. Grow into the following structure incrementally — create folders only when files are actually needed:

```text
bendingwaters/
├── app/                 # App Router routes, layouts, metadata files, globals.css
├── components/
│   ├── ui/              # Reusable low-level UI primitives
│   ├── layout/          # Shared site chrome (header, navigation, footer)
│   ├── sections/        # Page sections and editorial modules
│   └── motion/          # Client-side GSAP animation wrappers
├── hooks/               # Custom React hooks (client-side)
├── lib/                 # Pure utilities, metadata helpers, data/SEO helpers
├── data/                # Structured content definitions separate from UI
├── types/               # Shared TypeScript interfaces and domain types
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
