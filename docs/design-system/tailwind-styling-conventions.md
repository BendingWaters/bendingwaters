# Tailwind-First Styling Conventions — Bending Waters Africa

- **Standard Status**: **MANDATORY & PERSISTENT** (applies across Phase 08, Phase 09, and every subsequent development phase)
- **Installed Engine**: Tailwind CSS `4.3.3` via `@tailwindcss/turbopack@4.3.3` (`next.config.ts`, imported via `@import "tailwindcss";` in `app/globals.css`)
- **Authoritative Token File**: [app/globals.css](../../app/globals.css)
- **Related Specifications**: [design-system-overview.md](design-system-overview.md), [colour-tokens.md](colour-tokens.md), [typography-system.md](typography-system.md), [spacing-and-layout.md](spacing-and-layout.md), [component-primitives.md](component-primitives.md), [motion-guidelines.md](../motion-guidelines.md)

---

## 1. Core Principle

**Tailwind CSS is the primary styling solution across the entire Bending Waters Africa website** — covering pages, layouts, navigation, homepage sections, typography, buttons, links, forms, media frames, responsive grids, interaction states, portfolio previews, `/real-estate-marketing`, and `/blog` editorial pages.

- Author styles directly with Tailwind utility classes and design-system tokens.
- Keep `app/globals.css` concise, token-driven, and maintainable; never turn it into a catalogue of page-specific selectors.
- Do **not** create separate `.css` files per page or component unless an explicit, documented technical constraint requires one.
- Do **not** introduce CSS Modules, Sass/SCSS, `styled-components`, Emotion, or third-party CSS/UI frameworks without explicit approval.
- Do **not** add a legacy `tailwind.config.*` or conflicting PostCSS configuration; preserve Tailwind CSS v4's CSS-first architecture in `app/globals.css`.

---

## 2. Mandatory Styling Decision Hierarchy

When implementing any visual or layout requirement, follow this exact order from top to bottom:

1. **Existing native Tailwind utilities** (`flex`, `grid`, `gap-6`, `px-4`, `h-0.5`, `sr-only`, `tracking-tight`, `aspect-video`).
2. **Existing project design tokens & custom `@utility` classes** (`bg-background`, `text-foreground`, `bg-surface`, `text-text-primary`, `text-text-secondary`, `text-text-muted`, `border-border`, `border-border-strong`, `bg-divider`, `bg-action-primary`, `px-gutter`, `py-section`, `max-w-page`, `measure-prose`, `lg:grid-asymmetric-5-7`, `aspect-editorial`, `duration-base`, `z-header`).
3. **Tailwind responsive, state, and media modifiers** (`sm:`, `md:`, `lg:`, `xl:`, `hover:`, `focus-visible:`, `active:`, `disabled:`, `group-hover:`, `peer-*`, `motion-reduce:`, `[@media(hover:hover)_and_(pointer:fine)]:`).
4. **Reusable React components** when both semantic markup and styling repeat (`<Section>`, `<Container>`, `<EditorialGrid>`, `<Heading>`, `<Button>`, `<ButtonLink>`, `<TextLink>`, `<SectionLabel>`, `<MediaFrame>`).
5. **New custom Tailwind v4 `@utility` rules** when the exact same styling pattern repeats across multiple components or pages without sharing markup.
6. **Component-layer styles (`@layer components` + `@apply`)** only for recurring semantic class contracts (such as `.skip-link` or descendant typography rules like `.editorial-prose`).
7. **Minimal vanilla CSS** *only* when Steps 1–6 cannot reasonably satisfy the requirement (document any new exception in Section 8).

---

## 3. Tailwind CSS v4 Architecture & Token Usage

All visual tokens live in a single authoritative source: `app/globals.css`.

### A. `@theme` vs. `@theme inline`

- Use `@theme` for concrete light-only monochromatic, semantic colour, fluid type, fluid spacing, letter-spacing, radius, container, aspect-ratio, and easing tokens:
  - **Approved Monochromatic Palette (`DEC-025`, `2026-12-31`)**: `--color-pure-white` (`#ffffff`), `--color-off-white` (`#f5f5f5`), `--color-light-grey` (`#e5e5e5`), `--color-medium-grey` (`#a3a3a3` — decorative/inactive only), `--color-dark-grey` (`#525252`), `--color-near-black` (`#171717`), `--color-pure-black` (`#000000`), plus subordinate WCAG AA helpers `--color-muted-grey` (`#666666`), `--color-control-grey` (`#737373`), `--color-hover-black` (`#262626`), `--color-soft-border` (`#d4d4d4`), `--color-surface-subtle` (`#ebebeb`).
  - **Retired Colours & Light-Only Guardrails**: `--color-orange-*: initial;` disables Tailwind's default orange ramp at the theme level. Never use `#FF5722`, `#FF5500`, `#C85C2A`, arbitrary orange hexes, `dark:` variants, or `prefers-color-scheme: dark` overrides.
  - **Semantic Light-Only Tokens**: `bg-background`, `text-foreground`, `bg-surface`, `bg-surface-muted`, `text-text-primary`, `text-text-secondary`, `text-text-muted`, `border-border`, `border-border-strong`, `bg-divider`, `bg-action-primary`, `hover:bg-action-primary-hover`, `text-action-primary-foreground`, `bg-action-secondary`, `text-action-secondary-foreground`, `outline-focus`, `disabled:bg-disabled-bg`, `disabled:text-disabled-fg`, `disabled:border-disabled-border`, and monochromatic `text-success`, `text-warning`, `text-error`.
  - **Fluid Typography & Spacing**: `text-hero`..`text-label`, `px-gutter`, `py-section`, `py-section-compact`, `py-section-spacious`, `gap-grid`, `gap-media`, `gap-editorial`, `mx-inset`.
  - **Tracking & Aspect Ratios**: `tracking-subtle` (`-0.005em`), `tracking-cta` (`0.08em`), `tracking-kicker` (`0.12em`), `tracking-label` (`0.14em`); `aspect-editorial` (`4/3`), `aspect-photo` (`3/2`), `aspect-portrait` (`4/5`), `aspect-portrait-tall` (`3/4`), `aspect-panorama` (`21/9`).
- Use `@theme inline` exclusively for referencing runtime CSS variables injected by `next/font/google` (`--font-belleza`, `--font-montserrat`, `--font-inter`) so Tailwind v4 resolves `--font-display`, `--font-heading`, and `--font-body` without circular variable references.

### B. Tailwind CSS v4 Namespace Collision Guardrail

In Tailwind CSS v4, `max-w-*` utilities check `--spacing-*` before `--container-*` when token suffixes collide. During Phase 08, defining both `--spacing-editorial` (`clamp(2rem, ..., 3.5rem)`) and `--container-editorial` caused `max-w-editorial` to resolve to `56px` instead of `1320px`.

- **Rule**: Never give a `--container-*` token the same suffix as any `--spacing-*` token. Standard page width uses `--container-page` (`82.5rem` → `max-w-page`), alongside `--container-narrow` (`48rem` → `max-w-narrow`) and `--container-wide` (`96rem` → `max-w-wide`).

### C. Light-Only Tonal Surfaces (`[data-surface="light | soft"]`)

The website is permanently light-only (`color-scheme: only light` in `app/globals.css` and `viewport` in `app/layout.tsx`). Subtle tonal surface differentiation uses `[data-surface="light"]` (`#FFFFFF`) and `[data-surface="soft"]` (`#F5F5F5`) on `<Section surface="light | soft">`. Always consume semantic utilities (`bg-background`, `bg-surface`, `border-border`, `border-divider`) rather than hardcoding greyscale HEX values, and never introduce `dark:` classes or `prefers-color-scheme: dark` theme switching.

---

## 4. Custom Utility Conventions (`@utility`)

Tailwind CSS v4 `@utility` declarations compile on demand and automatically support every responsive (`md:`, `lg:`) and state (`hover:`, `focus:`) modifier.

### Currently Implemented `@utility` Rules (`app/globals.css`)

| Category | Utilities | Purpose |
| --- | --- | --- |
| **Reading measures** | `measure-narrow` (`48ch`), `measure-prose` (`66ch`), `measure-wide` (`75ch`) | Comfortable editorial line-length caps (`<Text measure="..." />`, `.editorial-prose`). |
| **WAAW editorial grids** | `grid-asymmetric-4-8`, `grid-asymmetric-5-7`, `grid-asymmetric-13-10`, `grid-index-split-tablet`, `grid-index-split-desktop`, `grid-auto-fit` | Reusable CSS Grid column templates (`EditorialGrid` and custom asymmetrical compositions, composable with `md:` / `lg:`). |
| **Semantic durations** | `duration-fast` (`160ms`), `duration-base` (`240ms`), `duration-editorial` (`420ms`) | Tokenised CSS Level 1 transition timings aligned with Phase 09 GSAP motion tokens. |
| **Semantic z-index layers** | `z-elevated` (`10`), `z-sticky` (`20`), `z-header` (`40`), `z-overlay` (`50`), `z-modal` (`60`), `z-skip` (`100`) | Deterministic stacking order without `z-[...]` magic numbers. |
| **GSAP SplitText mask bleed** | `split-line-mask` (`padding-bottom: 0.1em; margin-bottom: -0.1em;`) | Prevents Belleza/Montserrat descenders from clipping inside `overflow-hidden` masked line wrappers. |
| **Compact viewport & pointer variants** | `@custom-variant short-desktop` (`max-h: 820px`, `≥ 64rem`), `@custom-variant short-landscape` (`max-h: 500px`, `< 64rem`), `@custom-variant hover-fine` (`(hover: hover) and (pointer: fine)`) | Semantic short-height laptop/mobile-landscape spacing guards and clean fine-pointer hover gating without repetitive arbitrary media prefixes (`DEC-027`, Phase 12). |
| **WAAW homepage hero typography, bleed rail & scrollbar guard** | `text-hero-editorial` (`clamp(2.25rem, 1.45rem + 2.3vw, 3.75rem)`), `px-bleed-align`, `scroll-px-bleed-align`, `pr-scrollbar-safe` | Hero-scoped Belleza scale (`36px` mobile → `53–60px` desktop, preserving Phase 08 heading tokens globally), pixel-exact full-bleed horizontal rail gutter/snap alignment, and CLS-free scrollbar compensation across fixed header and modal overlays (`DEC-027`, Phase 12). |

### Guardrails for Adding New `@utility` Rules

- **Promote when repeated**: Create a `@utility` only when a non-trivial styling value or combination repeats across multiple components/pages (2+ distinct places) and cannot be expressed cleanly via existing native utilities or `@theme` tokens.
- **No trivial aliases**: Never define a `@utility` that merely wraps a single native Tailwind utility (e.g., use `h-0.5`, not a custom `h-accent-bar`; use `tracking-tight`, not `tracking-[-0.025em]`).
- **No speculative abstractions**: Do not pre-create utilities for patterns used only once.

---

## 5. Component-Layer Conventions (`@layer components` + `@apply`)

Use `@layer components` sparingly with `@apply` strictly when:
1. A reusable semantic class contract is needed across multiple routes or primitives without coupling to a single React component (e.g., `.skip-link`), or
2. Styled HTML descendants come from CMS/Markdown/Rich-Text content where attaching utility classes to every nested `<p>`, `<h2>`, `<blockquote>`, `<ul>`, or `<table>` is impractical (e.g., `.editorial-prose`).

### Implemented `@layer components` Classes

- **`.skip-link`**: Keyboard-revealed Skip-to-Content link (`sr-only focus:not-sr-only focus:fixed ... focus:z-skip ...`), shared across `VisuallyHidden focusable`, `/design-system`, `/motion-playground`, and future global layouts.
- **`.editorial-prose`**: Long-form article typography for future `/blog/[slug]` Insights content (`66ch` measure, `Inter` `17–18px` Near Black `#171717`, Belleza `h2`, Montserrat `h3`/`h4`, Pure Black `2px` blockquote rule, underlined Pure Black links, responsive tables, code blocks).

### Anti-Patterns to Avoid

- Never use `@apply` to rebuild traditional BEM/SMACSS stylesheets (`.hero-card-title`, `.portfolio-grid-item`). When markup and styling repeat together, build a focused React component instead.
- Never nest page-specific selectors or add `!important` overrides inside `@layer components`.

---

## 6. Responsive, State & Accessibility Modifiers

- **Mobile-First Breakpoints**: Author base mobile utilities first, then layer `sm:`, `md:`, `lg:`, `xl:` enhancements (e.g., `grid-cols-1 lg:grid-asymmetric-5-7`).
- **Interactive States**: Always use native Tailwind state modifiers (`hover:`, `focus-visible:`, `active:`, `disabled:`, `aria-[current=page]:`, `group-hover:`, `peer-focus:`).
- **Reduced Motion**: Prefer native Tailwind `motion-reduce:` and `motion-safe:` modifiers in TSX (e.g., `motion-reduce:hidden` / `hidden motion-reduce:inline-flex`, `motion-reduce:transition-none`) rather than custom `@media (prefers-reduced-motion)` CSS classes.
- **Touch & Hover Capability**: Do not assume hover exists on touch devices. Guard hover-only visual shifts with pointer/hover capability queries or keep essential actions accessible on tap and keyboard focus.

---

## 7. Styling Abstraction & Arbitrary Value Guidelines

- **Avoid repeated arbitrary values**: If an arbitrary bracket class (`w-[...]`, `tracking-[...]`, `duration-[var(--custom)]`, `z-[var(--custom)]`, `aspect-[...]`) appears more than once across components, promote it into `@theme` or `@utility` in `app/globals.css`.
- **Permitted one-off arbitrary values**: Isolated, optically calibrated values specific to a single element remain acceptable as Tailwind arbitrary classes rather than polluting global tokens:
  - Optical inline font calibration: `text-[0.86em]` in `HeadingEmphasis` (`components/typography/heading.tsx`) so Montserrat matches Belleza's visual x-height.
  - Hairline optical strokes: `decoration-[1.5px]`, `underline-offset-[0.22em]`, `h-[1.5px]` underline bars on `TextLink` (`components/ui/text-link.tsx`) and `HP-02`'s progression bar (`components/sections/home/thesis-section.tsx`).
  - Single-use asymmetric section track templates (e.g., `lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]` in `HP-06` and the 5-track hairline ledger in `HP-04`) — promote to `@utility` only if reused across 2+ distinct routes/sections.
  - CSS accordion track transitions: `grid-rows-[1fr]` / `grid-rows-[0fr]` (`EcosystemShowcase`, `SignatureEcosystemPrototype`).
  - Development-only documentation table column proportions (`w-[22%]`, `min-w-[44rem]`).

---

## 8. Technically Justified Vanilla CSS Exceptions

Every remaining non-utility rule in `app/globals.css` has an explicit technical rationale:

1. **Light-only tonal surface scoping (`[data-surface="light | soft"]`)**: Steps nested `--color-surface`, `--color-border`, `--color-divider`, and disabled surface tokens cleanly between `#FFFFFF` and `#F5F5F5` with zero prop drilling or theme-provider JS.
2. **Preventing faux-bold synthesis (`font-synthesis-weight: none` on `.font-display`)**: Belleza ships in Regular `400` only; Tailwind CSS v4 has no native utility for `font-synthesis-weight`.
3. **Reduced-motion & forced-colours accessibility guardrails**:
   - `@media (prefers-reduced-motion: reduce)` collapses all animation/transition durations (`0.01ms !important`) and restores `scroll-behavior: auto !important` globally as a defence-in-depth baseline beneath GSAP `gsap.matchMedia()`.
   - `@media (forced-colors: active)` enforces `outline: 2px solid CanvasText` on `:focus-visible` for Windows High Contrast Mode.
4. **Base browser normalisation lacking single-token utilities (`@layer base`)**:
   - `html { text-size-adjust: 100%; color-scheme: only light; }` (keeps browser-native UI light even under OS dark mode)
   - `body { text-rendering: optimizeLegibility; }`
   - `button, input, textarea, select { font: inherit; color: inherit; }`
   - `:focus-visible { outline-offset: 3px; }`
5. **Fluid/em-relative vertical rhythm inside `.editorial-prose`**: Proportional `em`-based vertical spacing (`margin-top: 1.4em`, `margin-block: 2.25em`) and custom fluid prose/blockquote `clamp()` values inside `@layer components` keep long-form CMS article rhythm responsive to user font-size zoom.
6. **GSAP-managed dynamic runtime styles**: Inline `transform`, `opacity`, `clip-path`, and `stroke-dashoffset` applied by GSAP inside `useGSAP()` (cleaned up via `clearProps` on one-shot completion and full context revert on unmount).

---

## 9. GSAP & Tailwind Responsibility Boundaries

Tailwind CSS and GSAP have clear, non-overlapping responsibilities:

| Responsibility | Owner | Examples |
| --- | --- | --- |
| Static layout, typography, spacing, colour, responsive grids | **Tailwind CSS** | `grid lg:grid-asymmetric-5-7 gap-editorial px-gutter py-section bg-background` |
| Level 1 functional micro-interactions (hover/focus/active/disclosure) | **Tailwind CSS** | `transition-colors duration-base ease-editorial hover:bg-action-primary-hover`, `grid-rows-[0fr]` → `grid-rows-[1fr]` |
| Level 2 editorial scroll choreography, text splitting, media curtains, parallax | **GSAP (`lib/motion/`, `hooks/motion/`, `components/motion/`)** | `TextReveal` (`SplitText`), `ImageReveal` (`clip-path`), `StaggerReveal`, `Parallax` *(no animated decorative section-intro lines — `DEC-026`)* |
| Level 3 signature timelines & multi-element coordinated interactions | **GSAP** | Navigation overlay timeline, 5-unit ecosystem choreography, monograph editorial curtain, `MagneticCta` |

### Non-Competing Property Rule

- **Never attach Tailwind `transition-transform`, `transition-opacity`, or `transition-all` to the same DOM element that GSAP actively animates via `transform` or `opacity`.** CSS transitions fight GSAP's 60fps per-frame inline updates, causing sluggishness and spring-like lag.
- **Coordinate via composition**: Apply GSAP motion wrappers (`<Reveal>`, `<Parallax>`, `<MagneticCta>`) to an outer wrapper or inner media layer, and keep Tailwind hover/focus `transition-colors` / `transition-opacity` on interactive child controls that GSAP does not tween on those same properties.
- **Do not recreate complex timelines in CSS `@keyframes`**: Keep CSS transitions strictly for simple state-to-state Level 1 feedback; delegate sequenced or scroll-linked motion to GSAP.

---

## 10. Practical Code Examples

### A. Server Component Section Using Design Tokens & Custom `@utility` Grids

```tsx
import { Container } from "@/components/layout/container";
import { EditorialGrid } from "@/components/layout/editorial-grid";
import { Section } from "@/components/layout/section";
import { Heading, HeadingEmphasis } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { SectionLabel } from "@/components/ui/section-label";

export function ExampleStatementSection() {
  return (
    <Section surface="soft" spacing="spacious" aria-labelledby="statement-heading">
      <Container size="standard">
        <EditorialGrid variant="asymmetric-5-7" gap="editorial" align="start">
          <SectionLabel index="01" tone="secondary">
            Strategic positioning
          </SectionLabel>

          <div className="flex flex-col gap-6">
            <Heading id="statement-heading" as="h2" size="h2">
              Growth architecture built for{" "}
              <HeadingEmphasis tone="secondary">African markets</HeadingEmphasis>.
            </Heading>
            <Text variant="lead" tone="secondary" measure="prose">
              Semantic tokens maintain light-only monochromatic hierarchy without hardcoded hex values.
            </Text>
          </div>
        </EditorialGrid>
      </Container>
    </Section>
  );
}
```

### B. Native Tailwind `motion-reduce:` Status Badge (No Custom CSS Classes)

```tsx
<span className="inline-flex items-center gap-2 font-heading text-meta font-semibold uppercase tracking-kicker motion-reduce:hidden">
  Standard motion active
</span>
<span className="hidden items-center gap-2 font-heading text-meta font-semibold uppercase tracking-kicker text-accent-text motion-reduce:inline-flex">
  Reduced motion active
</span>
```

### C. Clean Tailwind + GSAP Separation (Non-Competing Properties)

```tsx
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";

/* GSAP animates opacity/y on the outer <Reveal> wrapper;
   Tailwind transitions background/border/text colours on <ButtonLink> with zero conflict. */
<Reveal variant="fade-up">
  <ButtonLink href="/contact" variant="primary" arrow="right">
    Start a conversation
  </ButtonLink>
</Reveal>;
```
