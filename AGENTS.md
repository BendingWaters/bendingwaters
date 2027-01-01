# Bending Waters Africa — Project Instructions

Persistent always-active instructions for the **Bending Waters Africa Website Redesign** (`https://bendingwaters.africa/`).

## 1. Project Identity & Reference Boundaries

- **Objective**: Build a premium, distinctive, interactive, SEO-driven corporate website positioning Bending Waters Africa as a credible growth partner across Africa.
- **Design References (inspiration only — never clone layouts, copy, assets, or code)**:
  - **Original Brand Reference (Authoritative Brand Truth)**: `https://bendingwaters.africa/` (authentic brand identity, verified company facts, preserved official logo artwork — distinguished from the amended light-only monochromatic website interface palette).
  - **Primary Creative & Experiential Reference**: `https://waaw.design/` (explicitly approved for monochromatic visual treatment, light backgrounds, editorial composition, typography relationships, whitespace, layout philosophy, motion personality, signature animation experience, navigation visual concept, **homepage hero composition/layout/typography sizing/CTAs/media/motion/responsiveness (`DEC-027`, `2026-12-31`)**, portfolio presentation, real estate marketing art direction, and blog editorial direction).
  - **Secondary Corporate & Selected Visual Reference**: `https://bendingspoons.com/` (explicitly approved for general photography direction, typographic treatment, graphic language, corporate credibility, and—as a supporting recommendation adapted with WAAW layouts—business ecosystem presentation, all adapted to the approved light-only monochromatic palette; **superseded for homepage hero visual composition under `DEC-027`**).
- **Approved Creative Direction Amendment (`DEC-025`, `2026-12-31`) & Conflict Hierarchy**: Follow [approved-creative-direction.md](docs/creative-direction/approved-creative-direction.md) and [approved-architecture.md](docs/architecture/approved-architecture.md). The project owner has approved a **Light-Only Monochromatic Design System** (`#FFFFFF` White primary background, `#F5F5F5` Off White, `#E5E5E5` Light Grey, `#A3A3A3` Medium Grey decorative/inactive only, `#525252` Dark Grey, `#171717` Near Black, `#000000` Pure Black primary visual accent; subordinate WCAG AA helpers `#666666` muted text, `#737373` control borders, `#262626` primary hover). This supersedes earlier `#FF5722` orange UI accents, Deep Black `#0A0A0A` hero/dark section contexts, dark navigation overlays, and theme switching (`DEC-003`/`DEC-004`/`DEC-005` superseded; `#FF5722`/`#FF5500`/`#C85C2A` and Tailwind `orange-*` retired from UI). The site remains permanently light (`color-scheme: only light`) even when the OS prefers dark mode; functional status indicators remain monochromatic by default. Provisional canonical public name: **`Bending Waters Africa`** (`Bending Waters` short-form); preserve existing logo artwork (do not redesign). Permanently exclude all confirmed NP Digital / third-party template remnants (`docs/project-decisions.md`).

## 2. Approved Technology Stack & Constraints

- **Core**: Next.js `16.5.3` (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`), React `19.3.1`, TypeScript `5.9.3` (`strict: true`), Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`), GSAP `3.15.1`, `@gsap/react` `2.1.2`.
- **Tooling**: `npm` (`package-lock.json`), ESLint `10` flat config (`eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`), Git/GitHub.
- **Hard Constraints**:
  - Preserve root-level `app/`; do **not** introduce a `src/` directory.
  - Use `@/*` → `./*` import alias from `tsconfig.json`.
  - Do **not** reinstall existing dependencies unnecessarily, replace the approved stack, or add UI frameworks, smooth-scrolling libraries, or competing animation libraries without explicit approval.
  - Inspect actual repository files and `node_modules/next/dist/docs/` before writing code.

## 3. Architecture & Coding Principles

- Default to **React Server Components**; add `"use client"` only at leaf boundaries requiring interactivity, GSAP animations, or browser APIs.
- Keep components single-responsibility, separate page sections from shared layouts, and keep data separate from presentation.
- **Mandatory Tailwind-First Styling (`docs/design-system/tailwind-styling-conventions.md`)**: Use Tailwind CSS `4.3.3` utilities, `@theme`/`@theme inline` design tokens, and `@utility` / `@layer components` patterns in `app/globals.css` as the primary styling architecture across all phases. Follow the 7-step Styling Decision Hierarchy (native Tailwind utilities → project tokens & `@utility` → responsive/state modifiers → reusable React components → new `@utility` → `@layer components` + `@apply` → minimal vanilla CSS only when technically required). Never add per-page CSS files, CSS Modules, Sass, styled-components, Emotion, or competing CSS frameworks.
- Avoid premature abstractions and unnecessary directories. Reuse the implemented Phase 08 design system primitives (`components/{layout,typography,ui,media}`, `lib/{fonts,utils}.ts`, semantic tokens in `app/globals.css`), Phase 09 GSAP motion architecture (`lib/motion/`, `hooks/motion/`, `components/motion/`), Phase 10 production global navigation (`components/navigation/`, `data/navigation.ts`, `types/navigation.ts`, `hooks/use-scroll-lock.ts`), Phase 11–12 WAAW-inspired production homepage hero (`components/sections/home-hero*.tsx`, `hooks/motion/use-hero-motion.ts`, `data/home-hero.ts`, `types/home.ts`, `public/images/work/*.webp`), and Phase 13 complete remaining homepage sections (`components/sections/home/`, `data/home-sections.ts`), creating remaining folders (`public/{videos,fonts,icons}`) only when actually needed.
- Use strict TypeScript (no unnecessary `any`), semantic HTML, and framework-native `next/image`, `next/font`, and Metadata API.

## 4. Design Philosophy

- Aim for a premium, confident, editorial, contemporary, business-oriented aesthetic.
- **Implemented Typography & Global Design System** *(Phase 08 authoritative spec in `docs/design-system/` — `lib/fonts.ts` + `app/globals.css`)*:
  - `--font-display` (`font-display`): **Belleza** — primary display and heading typography (Regular `400` only; `font-synthesis-weight: none`; never artificially synthesise bold—use Montserrat where stronger emphasis is needed).
  - `--font-heading` (`font-heading`): **Montserrat** (variable font) — secondary headings, tracked uppercase labels, tabular indices, and inline `<HeadingEmphasis>`.
  - `--font-body` (`font-body`): **Inter** (variable font) — default body text, long-form `.editorial-prose`, and interface typography.
  - All future components MUST consume the implemented Tailwind-first light-only monochromatic semantic colour tokens (`bg-background`, `text-foreground`, `bg-surface`, `bg-surface-muted`, `text-text-primary`, `text-text-secondary`, `text-text-muted`, `border-border`, `border-border-strong`, `bg-divider`, `bg-action-primary`, `bg-action-primary-hover`, `text-action-primary-foreground`, `bg-action-secondary`, `outline-focus`, `disabled-*`, `[data-surface="light | soft"]`), fluid typography/spacing scales (`text-hero`..`text-label`, `px-gutter`, `py-section`, `max-w-page`), custom `@utility` tokens (`measure-*`, `grid-asymmetric-*`, `grid-header-3track`, `h-header`, `pt-header`, `top-header`, `aspect-*`, `duration-*`, `z-*`, `split-line-mask`), and reusable primitives (`Container`, `Section`, `EditorialGrid`, `Heading`, `Text`, `SectionLabel`, `Button`/`ButtonLink`, `TextLink`, `Divider`, `VisuallyHidden`, `MediaFrame`). Default Tailwind `orange-*` utilities are disabled, dark mode / `prefers-color-scheme: dark` / dark sections are prohibited, and hierarchy is communicated through typography, whitespace, editorial composition, imagery, and refined motion rather than coloured accents.
  - **No Decorative Label Lines or Label Markers (`DEC-026`, `2026-12-31`)**: Never place short decorative horizontal lines, strokes, bars, dots, squares, or animated decorative lines before, beside, or after section labels, eyebrow text, section numbers, subtitles, headings, or section introductions (`SectionLabel` is strictly typographic; `Divider` is strictly a clean 1px structural divider; `HairlineDraw` is retired). Preserve functional borders, meaningful link underlines, menu icons, form boundaries, accessibility indicators, and necessary structural dividers.
  - Keep Tailwind responsible for static layout/styling and Level 1 CSS micro-interactions, and GSAP responsible for complex dynamic animation without competing transitions on the same properties.
- Avoid generic corporate/SaaS templates, arbitrary gradients, excessive rounded cards, decorative clutter, inconsistent spacing, and repetitive layouts. Every visual and motion choice must serve hierarchy, storytelling, or usability.

## 5. GSAP & Motion Rules

- **Implemented Phase 09 GSAP Motion System** *(authoritative spec in `docs/motion-system/`)*:
  - Always import GSAP via modular client-only entrypoints in `lib/motion/` (`gsap.ts` for core + `CustomEase` `"bwEditorial"`, `scroll-trigger.ts` for `ScrollTrigger` + `scheduleScrollTriggerRefresh()`, `split-text.ts` for `SplitText`) and consume centralised tokens (`lib/motion/{tokens,easings,presets,types}.ts`), hooks (`hooks/motion/`), and RSC-compatible wrappers (`components/motion/`: `Reveal`, `TextReveal`, `ImageReveal`, `StaggerReveal`, pure-RSC `StaggerItem`, `Parallax`, `InteractiveCardMotion`, `MagneticCta`, `ScrollRefreshCoordinator`). Do not introduce animated decorative horizontal strokes alongside section introductions (`HairlineDraw` retired under `DEC-026`).
  - Use CSS transitions for simple Level 1 micro-interactions; reserve Level 3 signature motion for 1–2 rare flagship moments; zero motion inside long-form `/blog/[slug]` prose.
  - Manage React 19 lifecycle via scoped `useGSAP({ scope, revertOnUpdate: true })`, include `allowMotion` (`prefers-reduced-motion: no-preference`) in every `gsap.matchMedia()` map, animate `opacity`/`transform` (never `visibility: hidden` / `autoAlpha: 0` on public scroll-revealed copy), invoke `contextSafe()` inside event handlers (not during render), and never delay SSR `<h1>` / LCP visibility.

## 6. SEO, Real Estate Marketing Priority & Analytics

- **SEO-First**: Public content must be server-rendered/statically crawlable with Next.js Metadata API, unique titles/descriptions, canonical URLs, semantic headings, JSON-LD, XML sitemap, robots config, internal linking, and permanent redirects for migrated URLs.
- **Blog SEO**: Support structured metadata, intent-aligned topics, internal linking, related posts, and indexing controls without keyword stuffing or cannibalisation.
- **Real Estate Marketing Priority**: Architecture must support a dedicated `/real-estate-marketing` pillar page, supporting blog clusters, case studies, and lead conversions. Preliminary keywords must be validated through keyword, intent, and competitor research before page implementation.
- **Analytics**: Plan for future GA4, Google Search Console, Google Tag Manager, and Looker Studio integration with consistent, privacy-compliant event/conversion tracking. Never invent tracking IDs, verification codes, or credentials.

## 7. Performance & Accessibility

- Build mobile-first targeting **WCAG 2.2 AA** (semantic HTML, keyboard navigation, visible focus states, sufficient contrast, descriptive alt text, reduced-motion support).
- Target Core Web Vitals: **LCP ≤ 2.5s**, **INP ≤ 200ms**, **CLS ≤ 0.1**, and Lighthouse **Performance ≥ 90**, **SEO ≥ 95** where practical. Never trade accessibility or performance for visual effects.

## 8. Content Accuracy

- Bending Waters Africa's verified website and approved materials are the sole source of truth.
- Never fabricate company claims, services, statistics, case studies, testimonials, client relationships, or SEO search volumes/rankings. Use clearly marked placeholders or request clarification when information is missing.

## 9. Governance & Verification

- Follow the phased cycle: **RESEARCH → PLAN → APPROVE → IMPLEMENT → VERIFY → REFINE → DOCUMENT → CONTINUE**.
- Implement only the approved scope; do not overwrite working functionality without inspecting it first; do not commit, push, or deploy without explicit approval.
- Run relevant checks (`npm run lint`, `npx --no-install tsc --noEmit`, `npm run build`, and dev server / browser inspection when UI changes). Never report an unperformed check as passed; state clearly when a check is not verified.
- Record durable architectural, design, and strategic decisions in `docs/`.

## 10. Reference Documentation & Scoped Rules

Consult detailed specifications on demand (do not duplicate their full contents here):

- `docs/project-context.md` — Business context, goals, audiences, stack, constraints.
- `docs/design-principles.md` — Art direction, reference principles, brand boundaries, anti-patterns.
- `docs/frontend-architecture.md` — Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, structure.
- `docs/motion-guidelines.md` — GSAP, `@gsap/react`, ScrollTrigger, lifecycle, reduced motion, performance.
- `docs/seo-strategy.md` — Technical SEO, blog architecture, `/real-estate-marketing`, migration.
- `docs/analytics-strategy.md` — GA4, GSC, GTM, Looker Studio, event & conversion taxonomy.
- `docs/development-workflow.md` — Governance cycle, decision logging, verification, Git workflow.
- `docs/audit/` — Phase 03 existing website audit, business discovery, URL/blog/asset inventories, and real estate baseline.
- `docs/seo/` — Phase 04 technical SEO audit, keyword research, competitor analysis, `/real-estate-marketing` brief, migration plan, Next.js SEO & analytics specs.
- `docs/design-research/` — Phase 05 visual intelligence, WAAW Design & Bending Spoons analyses, motion inventory, pattern library, transfer matrix, and preliminary creative directions.
- `docs/project-decisions.md` — Authoritative outstanding decision & confirmation register (`DEC-001`–`DEC-027`, including `DEC-025` Light-Only Monochromatic Amendment, `DEC-026` No Decorative Label Lines, and `DEC-027` WAAW Design Primary Homepage Hero Reference Amendment superseding Bending Spoons hero composition), production launch blockers, and internal record of excluded third-party template remnants.
- `docs/creative-direction/` — Phase 06 creative direction suite governed by [approved-creative-direction.md](docs/creative-direction/approved-creative-direction.md) (`2026-12-30`, amended `2026-12-31` under `DEC-025`, `DEC-026`, `DEC-027`): Light-Only Monochromatic Design System (`#FFFFFF` White primary canvas, `#F5F5F5` Off White, `#E5E5E5` Light Grey, `#A3A3A3` Medium Grey decorative/inactive, `#525252` Dark Grey, `#171717` Near Black, `#000000` Pure Black primary visual accent; retiring `#FF5722`/`#FF5500`/`#C85C2A` UI accents and dark sections), **WAAW Design primary homepage hero direction on White (`#FFFFFF`)**, WAAW monochromatic treatment/layout/motion/signature/navigation/portfolio/real-estate/blog direction, and Bending Spoons general photography/typography/graphics/credibility adapted to monochrome.
- `docs/architecture/` — Phase 07 **approved** website IA and technical blueprint suite governed by **[approved-architecture.md](docs/architecture/approved-architecture.md)** (`2026-12-30`, amended `2026-12-31` for light-only monochromatic surfaces & `#FFFFFF` Hero): approved sitemap (`sitemap.md`), 8-section homepage sequence (`homepage-blueprint.md`), WAAW light-only navigation (`navigation-architecture.md`), retained `/blog` URL (`Insights` label), `/ecosystem` + rewritten `/ai`, Services × Stage × `/real-estate-marketing` separation, `page-blueprints/`, `nextjs-route-architecture.md`, `component-inventory.md`, `content-model.md`, `conversion-architecture.md`, `motion-placement-map.md`, and CSV inventories *(high-risk redirects & unconfirmed company facts remain gated in `docs/project-decisions.md`)*.
- `docs/design-system/` — Phase 08 **implemented & amended** Global Design System, Typography, and Mandatory Tailwind-First Styling documentation (`design-system-overview.md`, `tailwind-styling-conventions.md`, `colour-tokens.md`, `typography-system.md`, `spacing-and-layout.md`, `component-primitives.md`, `accessibility-foundations.md`, `media-guidelines.md`, `design-system-verification.md`, `design-system-summary.md`) governing `app/globals.css`, `lib/{fonts,utils}.ts`, `components/{layout,typography,ui,media}/`, and dev-only `/design-system` (`404` + `noindex` in production).
- `docs/motion-system/` — Phase 09 **implemented & amended** GSAP Motion Design System documentation (`motion-system-overview.md`, `motion-tokens.md`, `gsap-architecture.md`, `text-animation-system.md`, `media-animation-system.md`, `scrolltrigger-guidelines.md`, `interaction-patterns.md`, `signature-motion-concepts.md`, `accessibility-and-reduced-motion.md`, `motion-performance-guidelines.md`, `motion-component-reference.md`, `motion-system-verification.md`, `motion-system-summary.md`) governing `lib/motion/`, `hooks/motion/`, `components/motion/`, and dev-only `/motion-playground` (`404` + `noindex` in production).
- `docs/navigation/` — Phase 10 **implemented & amended** Production Global Header & Navigation documentation (`navigation-overview.md`, `navigation-component-architecture.md`, `navigation-motion-system.md`, `navigation-responsive-behaviour.md`, `navigation-accessibility.md`, `navigation-seo-and-routing.md`, `navigation-verification.md`, `navigation-summary.md`) governing light-only `components/navigation/` (`SiteHeader`, pure-RSC `SiteHeaderStaticFallback`, `NavigationBrand` using `logo_black.png`, `MenuTrigger`, `NavigationLink`, inline `ServicesDropdown`, full-screen light `NavigationMenu`), `data/navigation.ts`, `types/navigation.ts`, `hooks/use-scroll-lock.ts`, and `hooks/motion/use-navigation-motion.ts` mounted via `<Suspense>` in root `app/layout.tsx` (isolating dev previews).
- `docs/homepage/` — Phase 11 **implemented & redesigned (`DEC-027`)**, Phase 12 **visually reviewed & refined**, and Phase 13 **complete remaining homepage sections (`HP-02`–`HP-08`)** documentation (`hero-*.md`, Phase 12 suite in `docs/homepage/refinement/`, and Phase 13 suite in `docs/homepage/sections/`: `homepage-section-implementation-plan.md`, `homepage-content-and-assets.md`, `homepage-component-architecture.md`, `homepage-layout-and-typography.md`, `homepage-motion-system.md`, `homepage-seo-and-conversion.md`, `homepage-responsive-verification.md`, `homepage-accessibility-and-performance.md`, `homepage-implementation-summary.md`, plus `verification/` captures and telemetry). Governs `app/page.tsx`, preserved `HP-01` hero (`components/sections/home-hero*.tsx`, `data/home-hero.ts`), Phase 13 RSC sections & narrow leaves (`components/sections/home/`, `data/home-sections.ts`, `types/home.ts`), hardened Phase 09 `once: true` `ScrollTrigger` + `matchMedia` hooks (`hooks/motion/use-{reveal,stagger-reveal,image-reveal,text-reveal}.ts`), and pending `GL-FOOTER` boundary. **Preserve `docs/homepage/refinement/homepage-quality-benchmark.md` across all upcoming internal page phases.**
- Scoped rules live in `.agents/rules/*.md` and activate automatically by file glob or task relevance.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
