# Homepage Hero Technical Architecture — Phase 11 (`DEC-027`)

- **Route**: `app/page.tsx`
- **Primary RSC Section**: `components/sections/home-hero.tsx`
- **Client Leaves**: `components/sections/home-hero-motion.tsx` → `hooks/motion/use-hero-motion.ts`, `components/sections/home-hero-work-strip.tsx`, `components/motion/magnetic-cta.tsx`, `components/motion/scroll-refresh-coordinator.tsx`
- **Data & Types**: `data/home-hero.ts`, `types/home.ts`
- **Shared Primitive Refinements**: `components/ui/button.tsx` (`shape="pill"`), `components/media/media-frame.tsx`, `components/motion/magnetic-cta.tsx`, `app/globals.css`

---

## 1. Server-First Component Tree

100% of hero typography, CTA links, verified project metadata, and `next/image` markup renders in React Server Components (`cacheComponents: true` compatible):

```text
app/page.tsx (RSC — Homepage Metadata API + <main id="main-content">)
├── <ScrollRefreshCoordinator />      ("use client" leaf — fonts/route ScrollTrigger refresh)
└── <HomeHero />                      (RSC — HP-01 centered editorial hero)
    └── <HomeHeroMotion>              ("use client" leaf — scoped useHeroMotion hook)
        ├── <Container>               (Phase 08 RSC primitive)
        │   ├── <h1>                  (Belleza 400, text-hero-editorial, SSR opacity: 1)
        │   ├── <Text variant="body"> (Inter 400, 16px-18px, Dark Grey #525252)
        │   ├── <MagneticCta>         (Phase 09 client leaf — desktop <= 4px pull)
        │   │   └── <ButtonLink shape="pill" variant="primary" size="sm" />
        │   └── <ButtonLink shape="pill" variant="outline" size="sm" />
        └── <HomeHeroWorkStrip>       ("use client" rail — scroll sync + Prev/Next controls)
            └── <ul>                  (Semantic 4-item list; px-bleed-align)
                └── <li> × 4          (SSR <Link> + next/image 3:2 verified client work)
```

---

## 2. Reusable Shared Enhancements

1. **`Button` / `ButtonLink` (`components/ui/button.tsx`)**: Added optional `shape?: "subtle" | "pill"` (defaulting to `"subtle"`, leaving all existing callers unchanged) with dedicated `PILL_SIZE_CLASSES` (`px-5.5` on `sm`) so Tailwind CSS v4 emits zero competing `rounded-*` or `px-*` utilities.
2. **Hero-Scoped Tailwind CSS v4 Utilities (`app/globals.css`)**:
   - `@custom-variant short-desktop (@media (max-height: 820px) and (min-width: 64rem));`
   - `@utility text-hero-editorial` (`clamp(2.25rem, 1.45rem + 2.3vw, 3.75rem)`, composable `var(--tw-leading, 1.08)` / `var(--tw-tracking, -0.025em)`) — preserves all Phase 08 heading tokens (`--text-hero`..`--text-h6`) untouched.
   - `@utility px-bleed-align` & `@utility scroll-px-bleed-align` — pixel-exact container gutter alignment for full-bleed horizontal showcase rails, scroll-snap landing, and keyboard focus clearance.
3. **`MediaFrame` & `MagneticCta`**: Retained clean Phase 11 additive improvements (`frameClassName`, `enableParallaxLayer`, `quality = 75`, `flex-wrap` caption in `media-frame.tsx`; `w-full` inner target in `magnetic-cta.tsx`) for upcoming phases (`HP-05`, `HP-06`, `/work`, `/real-estate-marketing`).

---

## 3. Tailwind-First Compliance Audit

- Zero per-page CSS files, CSS Modules, inline `style={}` blocks, `backdrop-blur` glassmorphism, hardcoded HEX values, orange utilities, or dark-mode classes in any Phase 11 module.
- Zero competing unprefixed Tailwind utilities on the same element (verified in compiled `.next/static/chunks/*.css`).
- Uses native CSS `transition-[opacity,translate]` matching Tailwind v4's `translate` property and `motion-safe:` cascade gating for reduced-motion correctness.
