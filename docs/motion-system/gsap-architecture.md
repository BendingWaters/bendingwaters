# GSAP Architecture & React 19 Lifecycle — Bending Waters Africa

- **Installed Runtime**: `gsap@3.15.1` (Standard 'no charge' License) + `@gsap/react@2.1.2` + `react@19.3.1` + `next@16.5.3`

---

## 1. Modular Client-Only Plugin Registration

To keep client bundles lean and avoid forcing heavy plugins onto lightweight components or zero-motion pages, GSAP registration is intentionally partitioned across three idempotent `"use client"` entrypoints:

| Module | Plugins Registered | Used By |
| --- | --- | --- |
| **`lib/motion/gsap.ts`** (`ensureGsapCoreRegistered`) | `useGSAP`, `CustomEase` (`"bwEditorial"`) | Lightweight hover/click modules (`MagneticCta`, `InteractiveCardMotion`, `NavigationTimelinePrototype`, `SignatureEcosystemPrototype`). |
| **`lib/motion/scroll-trigger.ts`** (`ensureScrollTriggerRegistered`) | Core + `ScrollTrigger` (`ignoreMobileResize: true`) | Scroll hooks & components (`useReveal`, `useStaggerReveal`, `useImageReveal`, `useParallax`, `HairlineDraw`, `ScrollRefreshCoordinator`). |
| **`lib/motion/split-text.ts`** (`ensureSplitTextRegistered`) | Core + `SplitText` (`gsap@3.15.1`) | Typography splitting only (`useTextReveal`, `SignatureMonographPrototype`). |

### Safety Guarantees
- **SSR Safe**: Every registration guard checks `typeof window === "undefined"` before touching GSAP plugins, and pure tokens/easings/presets live in separate files without `"use client"`.
- **Zero Duplicate Registration**: Module-scoped booleans (`isCoreRegistered`, `isScrollTriggerRegistered`, `isSplitTextRegistered`) ensure plugins register at most once per browser session.
- **No Global Default Mutation**: `lib/motion/gsap.ts` deliberately avoids calling `gsap.defaults(...)` globally so unrelated future timelines or third-party animations are never silently mutated; every hook passes explicit semantic tokens.
- **Excluded Plugins**: `ScrollSmoother`, `Flip`, `Draggable`, `MorphSVGPlugin`, `MotionPathPlugin`, `Observer`, `DrawSVGPlugin`, `Physics2DPlugin`, and `ScrambleTextPlugin` are not registered.

---

## 2. React 19, Strict Mode & `useGSAP` Lifecycle Rules

1. **Always Scope `useGSAP()` to a Component Ref**:
   - Every animation hook and component executes inside `useGSAP(() => { ... }, { scope: containerRef, dependencies: [...], revertOnUpdate: true })`.
   - Under React 19 Strict Mode double-mount, `useGSAP` automatically reverts all tweens, timelines, `gsap.matchMedia()` instances, `SplitText` splits, and `ScrollTrigger` instances created during setup—leaving **zero duplicate animations or orphaned ScrollTriggers**.
2. **`contextSafe()` Inside Event Handlers (React 19 `react-hooks/refs` Rule)**:
   - Call `contextSafe(() => { ... })()` inside event callbacks (`onPointerEnter`, `onClick`, `onFocus`) rather than passing ref-reading closures to `contextSafe(...)` during render, keeping ESLint 10's React 19 `react-hooks/refs` check passing cleanly.
3. **Never Call `ScrollTrigger.killAll()`**:
   - Each component owns and reverts strictly its own ScrollTrigger instance(s) via its `useGSAP()` context.
4. **Always Include `allowMotion` in `gsap.matchMedia()` Conditions**:
   - Verified directly against `gsap@3.15.1` (`gsap-core.js`): `mm.add(conditions, fn)` executes `fn` **only when at least one condition matches**. Every `mm.add()` block therefore includes `allowMotion: "(prefers-reduced-motion: no-preference)"` alongside responsive breakpoint queries (`isCompact` / `isDesktop`) and `reduceMotion`, ensuring animations execute cleanly on desktop AND revert automatically when reduced motion turns on.

---

## 3. Server & Client Component Composition Pattern

Server Components (`app/**/page.tsx`, section layouts) compose motion by passing pure SSR JSX as `children` into narrow `"use client"` leaf wrappers:

```tsx
// Inside a React Server Component (zero "use client" on the page!)
import { Reveal } from "@/components/motion/reveal";
import { StaggerReveal } from "@/components/motion/stagger-reveal";
import { StaggerItem } from "@/components/motion/stagger-item"; // Pure RSC!
import { Heading } from "@/components/typography/heading";

export function ExampleSection() {
  return (
    <Reveal direction="up">
      <Heading as="h2" size="h2">Server-Rendered Heading</Heading>
    </Reveal>
  );
}
```

- `StaggerItem` lives in its own pure Server Component file (`components/motion/stagger-item.tsx`) so child nodes inside `<StaggerReveal>` stay server-rendered.
- Global chrome (`components/navigation/site-header.tsx` via `hooks/motion/use-navigation-motion.ts`) imports strictly lean core `lib/motion/gsap.ts` (`gsap` + `@gsap/react` + `CustomEase`) for coordinated overlay and Services panel timelines; heavier scroll/typography plugins (`ScrollTrigger` and `SplitText`) remain 100% excluded from global layout and zero-motion routes (`/blog/[slug]`, legal pages).
