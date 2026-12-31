# Navigation Component Architecture — Bending Waters Africa

- **Phase**: Phase 10 — Production Navigation and Header Development
- **Framework**: Next.js `16.5.3` App Router (`cacheComponents: true`, `partialPrefetching: true`), React `19.3.1`, TypeScript `5.9.3` (`strict: true`), Tailwind CSS `4.3.3`, GSAP `3.15.1` (`@gsap/react` `2.1.2`).

---

## 1. File Map & Responsibilities

```text
types/
└── navigation.ts                          # Strict domain types (OverlayMotionState, nav items, route statuses — obsolete HeaderTheme removed)

data/
└── navigation.ts                          # Single authoritative Phase 07 navigation config + isRouteActive()

hooks/
├── use-scroll-lock.ts                     # CLS-free body scroll lock with scrollbar compensation & useLayoutEffect ref sync
└── motion/
    └── use-navigation-motion.ts           # Lean core GSAP (lib/motion/gsap.ts) reversible timelines for overlay & Services panel

components/navigation/
├── site-header.tsx                        # "use client" light-only global header coordinator & dev-route isolation wrapper
├── site-header-fallback.tsx               # Pure RSC <Suspense> static fallback (exact geometry parity, CLS = 0)
├── navigation-brand.tsx                   # Verified Pure Black Bending Waters Africa wordmark (public/logo_black.png -> 1-file SVG swap)
├── navigation-link.tsx                    # Reusable WAAW monochromatic link (desktop underline, descriptor row, mobile sub-link)
├── menu-trigger.tsx                       # Native accessible Black Menu/Close trigger button with geometric 2-line/X indicator
├── services-dropdown.tsx                  # Inline 3-zone crawlable light desktop Services panel + Off-White Real Estate spotlight
└── navigation-menu.tsx                    # Full-screen light (#FFFFFF) numbered editorial modal sheet (01–06) for < 1024px
```

---

## 2. Component & Module Breakdown

### `types/navigation.ts` & `data/navigation.ts`
- Centralises every destination, display label, mobile label, 1-line descriptor, active prefix match rule, route rollout status (`implemented`, `planned-p1`, `planned-p2`, `awaiting-confirmation`), and verified contact metadata.
- **Zero data duplication**: Desktop bar, Services dropdown, mobile numbered sheet, and static fallback all read from `PRIMARY_NAVIGATION`, `SERVICES_CAPABILITY_LINKS`, `SERVICES_STAGE_LINKS`, `REAL_ESTATE_SPOTLIGHT`, `HEADER_PRIMARY_CTA`, and `VERIFIED_NAV_CONTACT`.
- **`isRouteActive(pathname, href, extraPrefixes, exactOnly)`**: Normalises trailing slashes, hashes, and query strings; supports exact matching (e.g., `/services` inside the dropdown so `All Services` does not highlight alongside a child service) and nested prefix matching (`/blog/*` → `Insights`, `/work/*` → `Work`, `/services/*` + `/smb`/`/startups`/`/enterprise` → `Services`, `/ecosystem/*` + `/ai` → `Ecosystem`).
- **Light-Only Simplification (`DEC-025`, `2026-12-31`)**: Removed obsolete `HeaderTheme`, `DARK_HERO_ROUTES`, `getDefaultHeaderThemeForPath()`, and `[data-nav-theme]` DOM polling since all public routes are permanently light.

### `components/navigation/site-header.tsx` & `site-header-fallback.tsx`
- **Outer Wrapper Isolation**: `SiteHeader` inspects `usePathname()` and returns `null` when `process.env.NODE_ENV === "development"` on `/design-system` or `/motion-playground`. Rendering `SiteHeaderInner` strictly on public routes guarantees GSAP timelines, refs, and scroll locks mount/unmount cleanly across dev preview transitions without stale detached DOM bindings.
- **Next.js 16 `cacheComponents: true` `<Suspense>` Boundary**: Per `node_modules/next/dist/docs/app/api-reference/functions/use-pathname.md`, `usePathname()` suspends during prerendering on future dynamic routes not covered by `generateStaticParams`. Wrapping `<SiteHeader />` in `<Suspense fallback={<SiteHeaderStaticFallback />}>` inside `app/layout.tsx` ensures:
  - Static routes prerender cleanly with zero build errors.
  - Fallback dynamic shells preserve exact header height, Services chevron slot, wrapped desktop CTA, mobile Menu glyph, and crawlable top-level `<Link>` anchors (`CLS = 0`).
- **Next.js 16 `<Activity>` Route Reset**: Tracks `trackedPathname` in React render state (`if (pathname !== trackedPathname)`) so navigating or pressing browser Back/Forward immediately resets open overlays, expanded accordions, and header polarity without `react-hooks/set-state-in-effect` warnings.

### `components/navigation/navigation-brand.tsx`
- Renders the verified high-resolution transparent black wordmark (`public/logo_black.png` `1735×599`) via static `next/image` import for automatic intrinsic aspect reservation (`CLS = 0`).
- Historical `public/logo_white.png` and `public/icon_white.png` remain preserved untouched on disk. Swapping to an official black vector SVG logo once delivered under `DEC-009` requires updating only this single file.

### `components/navigation/services-dropdown.tsx`
- Mounted **inline directly inside the Services `<li>`** so DOM focus order naturally walks `Services link → Services toggle button → Core Capabilities (6) → By Growth Stage (3) → Real Estate Spotlight → Real Estate top-level link` (WCAG 2.4.3).
- Inherits `<header>`'s `z-header` (`40`) stacking context so both its backdrop veil (`z-0`) and panel (`z-elevated`) stack cleanly above any page-level `z-sticky` (`20`) rail.
- Always mounted in SSR HTML; protected by `inert={!isOpen}` + `aria-hidden={!isOpen}` + `tabIndex={-1}` + GSAP `autoAlpha: 0` when closed.

### `components/navigation/navigation-menu.tsx`
- Full-viewport light (`data-surface="light"`, `#FFFFFF`) numbered editorial dialog (`role="dialog"`, `aria-modal="true"`) at `z-modal` (`60`) for `< 1024px`.
- Houses its own light header bar (`NavigationBrand` + `MenuTrigger` `Close`), scrollable `flex-1 min-h-0 overflow-y-auto overscroll-contain` directory (`01`–`06`) separated by `#E5E5E5` dividers, CSS `grid-template-rows` expandable sub-groups, and pinned Off-White (`#F5F5F5`) conversion footer.

---

## 3. Server & Client Component Boundaries

| Module | Boundary | Rationale |
| --- | :---: | --- |
| `app/layout.tsx` | **RSC** | Root shell, `next/font/google` variables, Metadata template, `<Suspense>` boundary. |
| `app/page.tsx` | **RSC** | Minimal production holding canvas / dev-only verification bands. |
| `types/navigation.ts`, `data/navigation.ts` | **Shared Pure TS** | Zero React/browser imports; importable by RSC and Client leaves. |
| `site-header-fallback.tsx` | **RSC** | Zero client JS fallback for `cacheComponents` dynamic shell prerendering. |
| `navigation-brand.tsx`, `navigation-link.tsx`, `menu-trigger.tsx`, `services-dropdown.tsx`, `navigation-menu.tsx` | **Shared Leaf Presentation** | No `"use client"` directive; rendered inside `SiteHeader` client boundary (and reusable inside RSC fallback where applicable). |
| `site-header.tsx`, `use-scroll-lock.ts`, `use-navigation-motion.ts` | **`"use client"`** | Requires `usePathname()`, `matchMedia`, DOM focus/keyboard traps, `scroll` polarity observer, and core GSAP timelines. |

---

## 4. Root Layout Integration

`app/layout.tsx` mounts the global header persistently above `{children}`:

```tsx
<Suspense fallback={<SiteHeaderStaticFallback />}>
  <SiteHeader />
</Suspense>
```

- Preserves root-level `app/` (no `src/`, no premature route groups).
- Leaves `/design-system` and `/motion-playground` completely isolated in development (and `404` + `noindex` in production).
- Keeps `ScrollTrigger` and `SplitText` 100% excluded from the root layout bundle.
