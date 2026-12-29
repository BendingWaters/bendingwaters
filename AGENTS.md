# Bending Waters Africa — Project Instructions

Persistent always-active instructions for the **Bending Waters Africa Website Redesign** (`https://bendingwaters.africa/`).

## 1. Project Identity & Reference Boundaries

- **Objective**: Build a premium, distinctive, interactive, SEO-driven corporate website positioning Bending Waters Africa as a credible growth partner across Africa.
- **Design References (inspiration only — never clone layouts, copy, assets, or code)**:
  - Primary: `https://bendingspoons.com/` (corporate authority, typographic hierarchy, structured storytelling, whitespace).
  - Secondary: `https://waaw.design/` (creative art direction, editorial compositions, expressive typography, interactive motion).
- **Brand Truth**: Preserve Bending Waters Africa's authentic brand identity. Do not invent unapproved brand systems or colour palettes before completing the brand audit and design research.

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
- Avoid premature abstractions and unnecessary directories. Create folders from the target architecture (`components/{ui,layout,sections,motion}`, `hooks`, `lib`, `data`, `types`, `public/{images,videos,fonts,icons}`) only when actually needed.
- Use strict TypeScript (no unnecessary `any`), semantic HTML, and framework-native `next/image`, `next/font`, and Metadata API.

## 4. Design Philosophy

- Aim for a premium, confident, editorial, contemporary, business-oriented aesthetic.
- **Approved Typography** *(implement via `next/font/google` during the global design system phase)*:
  - `--font-display`: **Belleza** — primary display and heading typography (Regular `400` only; do not artificially synthesise unsupported weights—use Montserrat where stronger typographic emphasis is needed).
  - `--font-heading`: **Montserrat** — secondary headings and selected typographic emphasis.
  - `--font-body`: **Inter** — body text and interface typography.
- Avoid generic corporate/SaaS templates, arbitrary gradients, excessive rounded cards, decorative clutter, inconsistent spacing, and repetitive layouts. Every visual and motion choice must serve hierarchy, storytelling, or usability.

## 5. GSAP & Motion Rules

- GSAP and `@gsap/react` (plus `ScrollTrigger`, and `SplitText` only if license/availability is confirmed) are the primary motion stack; use CSS transitions for simple micro-interactions.
- Manage React lifecycle with `useGSAP()` scoped to component refs; register plugins in client contexts only; clean up animations and ScrollTriggers properly.
- Prevent hydration mismatches, respect `prefers-reduced-motion`, support responsive behaviour (`gsap.matchMedia()`), avoid excessive scroll pinning, prioritise `transform`/`opacity`, and ensure all essential content remains accessible without animation.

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
