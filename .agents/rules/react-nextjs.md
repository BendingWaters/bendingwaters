---
trigger: glob
globs: "app/**/*.ts, app/**/*.tsx, components/**/*.tsx, next.config.ts"
description: "Next.js 16 App Router, React 19 Server/Client Components, Cache Components, Partial Prefetching, and native optimization rules."
---

# React 19 & Next.js 16 App Router Rules

Apply these standards alongside `docs/frontend-architecture.md` and `node_modules/next/dist/docs/` when building routes, layouts, components, or Next.js configuration.

## Next.js 16 Specifics

- Check `node_modules/next/dist/docs/` before using unfamiliar App Router, caching, routing, or config APIs—do not rely on outdated Next.js 13–15 assumptions.
- Respect `cacheComponents: true` and `partialPrefetching: true` enabled in `next.config.ts`:
  - Keep public pages statically prerenderable by default.
  - Pair `"use cache"` with explicit `cacheLife()` (and `cacheTag()` for on-demand revalidation) when caching async reads or UI subtrees.
  - Wrap uncached async operations, runtime APIs (`cookies()`, `headers()`, `searchParams`, non-static `params`), and per-request dynamic values inside `<Suspense>` boundaries so static shells remain intact.
- Use Next.js 16 global route helpers (`LayoutProps<"/...">`, `PageProps<"/...">`) where helpful for App Router layouts and pages.
- Run linting via `npm run lint` (`eslint`); `next lint` is removed in Next.js 16.

## Server vs. Client Components

- Keep every layout, page, and presentation component a **Server Component** by default.
- Add `"use client"` strictly at leaf components that require browser APIs, interactive state/event handlers, or GSAP animations.
- Do not fetch public marketing or blog content on the client when it can be loaded on the server.
- Never read `window`, `document`, `matchMedia`, or non-deterministic values during render; keep SSR output and initial client hydration identical.

## Framework-Native Primitives & Resilience

- Use the Next.js Metadata API (`metadata` / `generateMetadata`) instead of manual `<head>` tags.
- Prefer `next/image`, `next/font/google` (for approved `Belleza`, `Montserrat`, and `Inter` font families during the global design system phase), and `next/link` over raw `<img>`, external font `<link>` tags, local font workarounds, or internal `<a>` navigation.
- Implement route-appropriate `loading.tsx`, `error.tsx`, and `not-found.tsx` boundaries as routes are added.
- Preserve existing `next.config.ts` settings unless a documented, approved change requires modification.
