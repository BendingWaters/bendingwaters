# Component Primitives Reference — Bending Waters Africa

All Phase 08 primitives are **React Server Components** by default (zero `"use client"` directives), strictly typed under TypeScript `5.9.3` (`strict: true`), styled with the mandatory Tailwind-first architecture ([tailwind-styling-conventions.md](tailwind-styling-conventions.md)), and forward React 19 `ref` props for Phase 09 GSAP scoping (`useGSAP({ scope })`).

### Tailwind v4 Token & `@utility` Foundations Consumed by Primitives
- **Editorial grids (`EditorialGrid`)**: `lg:grid-asymmetric-4-8`, `lg:grid-asymmetric-5-7`, `lg:grid-asymmetric-13-10`, `md:grid-index-split-tablet`, `lg:grid-index-split-desktop`, `grid-auto-fit`.
- **Reading measures (`Text`)**: `measure-narrow` (`48ch`), `measure-prose` (`66ch`), `measure-wide` (`75ch`).
- **Media ratios (`MediaFrame`)**: `aspect-video`, `aspect-editorial` (`4/3`), `aspect-photo` (`3/2`), `aspect-portrait` (`4/5`), `aspect-portrait-tall` (`3/4`), `aspect-square`, `aspect-panorama` (`21/9`).
- **Typography, transitions & focus (`Heading`, `Button`, `TextLink`, `VisuallyHidden`)**: `tracking-tight`, `tracking-subtle`, `tracking-cta`, `tracking-kicker`, `tracking-label`, `duration-fast`, `duration-base`, `ease-editorial`, `z-skip`, `.skip-link`.

---

## 1. Layout Primitives (`components/layout/`)

### `Container` (`components/layout/container.tsx`)
- **Responsibility**: Enforces responsive page gutters (`px-gutter`) and editorial width ceilings.
- **Props**:
  - `as?: "div" | "section" | "article" | "main" | "header" | "footer" | "nav" | "aside"` *(default `"div"`)*
  - `size?: "narrow" | "standard" | "wide" | "full" | "bleed"` *(default `"standard"`)*
  - Standard HTML attributes & `ref` for element `as`.
- **Example**:
  ```tsx
  <Container size="standard">...</Container>
  <Container as="article" size="narrow">...</Container>
  ```

### `Section` (`components/layout/section.tsx`)
- **Responsibility**: Controls vertical section rhythm, light-only tonal surface differentiation (`data-surface="light | soft"`), and WAAW framed inset panels. Obsolete dark surface variants and `data-nav-theme` switching were removed under `DEC-025` (`2026-12-31`).
- **Props**:
  - `as?: "section" | "div" | "article" | "aside" | "header" | "footer"` *(default `"section"`)*
  - `surface?: "light" | "soft"` *(default `"light"` `#FFFFFF`; `"soft"` `#F5F5F5`)*
  - `spacing?: "none" | "compact" | "default" | "spacious"` *(default `"default"`)*
  - `inset?: boolean` *(default `false`)* — applies WAAW framed inset panel styling (`mx-inset rounded-panel`).
  - `contained?: boolean` *(default `false`)* + `containerSize?: ContainerSize`
- **Example**:
  ```tsx
  <Section surface="soft" inset spacing="default" aria-labelledby="ecosystem-heading">
    <Container size="standard">...</Container>
  </Section>
  ```

### `EditorialGrid` & `GridItem` (`components/layout/editorial-grid.tsx`)
- **Responsibility**: Native CSS Grid wrapper supporting WAAW asymmetric splits, numbered index ledgers, tight media grids, and 4/8/12-column offset layouts.
- **`EditorialGrid` Props**:
  - `as?: "div" | "ul" | "ol" | "section" | "article"` *(default `"div"`)*
  - `variant?: "12" | "2-col" | "3-col" | "asymmetric-4-8" | "asymmetric-5-7" | "asymmetric-13-10" | "index-split" | "split-screen" | "auto-fit"` *(default `"12"`)*
  - `gap?: "none" | "media" | "compact" | "default" | "editorial"` *(default `"default"`)*
  - `align?: "start" | "center" | "end" | "stretch" | "baseline"` *(default `"stretch"`)*
- **`GridItem` Props**: `as`, `span` (`1..4 | "full"`), `mdSpan` (`1..8 | "full"`), `lgSpan` (`1..12 | "full"`), `lgStart` (`1..12`).

---

## 2. Typography Primitives (`components/typography/`)

### `Heading` & `HeadingEmphasis` (`components/typography/heading.tsx`)
- **Responsibility**: Renders semantic headings decoupled from visual scale, enforcing Belleza `400` on display tiers and Montserrat `600` on structural subheadings.
- **`Heading` Props**:
  - `as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "div"` *(default `"h2"`)*
  - `size?: "hero" | "statement" | "h1" | "h2" | "subdisplay" | "h3" | "h4" | "h5" | "h6"` *(defaults to match `as`)*
  - `font?: "display" | "heading"` *(defaults automatically by `size`)*
  - `tone?: "primary" | "secondary" | "muted"` *(default `"primary"` `#000000` Pure Black)*
  - `balance?: boolean` *(default `true`)*
- **`HeadingEmphasis` Props**:
  - `as?: "span" | "em" | "strong"` *(default `"span"`)*
  - `weight?: "medium" | "semibold"` *(default `"medium"`)*
  - `tone?: "inherit" | "primary" | "secondary" | "muted"` *(default `"inherit"` — hierarchy through typography & weight rather than coloured accents)*
- **Accessibility**: Keeps mixed-font headlines inside one semantic heading element; never splits an `<h1>` into multiple heading elements.

### `Text` (`components/typography/text.tsx`)
- **Responsibility**: Inter body, lead, caption, and metadata copy with optional comfortable measure caps.
- **Props**:
  - `as?: "p" | "span" | "div" | "figcaption" | "li"` *(default `"p"`)*
  - `variant?: "lead" | "body-lg" | "body" | "body-sm" | "caption" | "meta"` *(default `"body"`)*
  - `tone?: "primary" | "secondary" | "muted" | "success" | "warning" | "error"` *(`primary` `#171717`, `secondary` `#525252`, `muted` `#666666`, monochromatic status tokens)*
  - `measure?: "none" | "narrow" | "prose" | "wide"` *(default `"none"`)*
  - `pretty?: boolean` *(default `true`)*

---

## 3. UI & Graphic Primitives (`components/ui/`)

### `SectionLabel` (`components/ui/section-label.tsx`)
- **Responsibility**: Uppercase tracked Montserrat structural eyebrow (`12px`, `+0.14em`) with optional tabular Pure Black index (`01 /`). Strictly typographic (`DEC-026`) — never renders decorative horizontal bars, dots, squares, or shapes before or beside label copy.
- **Props**: `as`, `index?: string`, `tone?: "primary" | "secondary" | "muted"` *(default `"secondary"`)*.

### `Button` & `ButtonLink` (`components/ui/button.tsx`)
- **Responsibility**: Accessible actions (`<Button>` rendering native `<button type="button">`) and crawlable CTA navigation (`<ButtonLink>` rendering Next.js `<Link>` for internal paths or `<a>` for external/protocol links).
- **Shared Props**:
  - `variant?: "primary" | "secondary" | "outline" | "editorial"` *(default `"primary"`)*
  - `size?: "sm" | "md" | "lg"` *(44px, 48px, 56px minimum touch height)*
  - `arrow?: "none" | "right" | "up-right"` *(1.5px SVG directional cue)*
  - `fullWidth?: boolean`
- **`Button`-only Props**: `loading?: boolean` (sets `aria-busy` & disables clicks), `disabled?: boolean` (monochromatic `--color-disabled-*` surface/text/border), `type` *(default `"button"`)*
- **`ButtonLink`-only Props**: `href: string`, `external?: boolean` (adds `target="_blank" rel="noopener noreferrer"` and screen-reader `(opens in a new tab)` notice).
- **Monochromatic Treatments & Accessibility**:
  - `primary`: Pure Black (`#000000`) bg + Pure White (`#FFFFFF`) text (`21:1` AAA) → `#262626` hover (`15.13:1` AAA).
  - `secondary`: Pure White (`#FFFFFF`) bg + Pure Black (`#000000`) text & border → crisp Black/White inversion on hover.
  - `outline`: Transparent bg + Pure Black text + `#737373` (`4.74:1`) border → `#000000` border + `#F5F5F5` hover tint.
  - `editorial`: Minimal underlined Pure Black text action with directional arrow glide.

### `TextLink` (`components/ui/text-link.tsx`)
- **Responsibility**: Consistent crawlable monochromatic links across prose, editorial sections, navigation, and CTA contexts.
- **Props**: `href: string`, `variant?: "inline" | "editorial" | "nav" | "cta"`, `external?: boolean`, `showArrow?: boolean`, `active?: boolean` (sets `aria-current="page"` and Pure Black underline indicator).

### `Divider` (`components/ui/divider.tsx`)
- **Responsibility**: Clean `1px` greyscale structural divider (horizontal `<hr>` or vertical `role="separator"`) consuming `--color-divider` / `--color-border-strong` strictly to separate distinct sections and rows (`DEC-026`: decorative short accent bars removed).
- **Props**: `orientation?: "horizontal" | "vertical"`, `tone?: "subtle" | "strong"`.

### `VisuallyHidden` (`components/ui/visually-hidden.tsx`)
- **Responsibility**: Screen-reader-only helper (`sr-only`) with optional `focusable` mode consuming the shared `@layer components` `.skip-link` utility class for keyboard-revealed Skip-to-Content landmarks.
- **Props**: `as?: "span" | "div" | "p"`, `focusable?: boolean`.

---

## 4. Media Primitives (`components/media/`)

### `MediaFrame` (`components/media/media-frame.tsx`)
- **Responsibility**: CLS-free `next/image` framing with standardised aspect ratios, light greyscale studio mats, optional non-destructive monochrome tone, `<figure>`/`<figcaption>` support, decorative image handling, Next.js 16 `preload` semantics, and light monochromatic static video poster presentation.
- **Props**:
  - `src`, `alt`, `aspectRatio?: "16/9" | "4/3" | "3/2" | "4/5" | "3/4" | "1/1" | "21/9"`
  - `sizes?: string`, `objectFit?: "cover" | "contain"`, `objectPosition?: "center" | "top" | "bottom" | "left" | "right"`
  - `radius?: "none" | "subtle" | "frame" | "panel"` *(default `"frame"`)*
  - `surfaceMat?: "none" | "surface" | "soft" | "muted"` *(light greyscale mats only; dark/charcoal mats removed)*
  - `tone?: "natural" | "monochrome"` *(default `"natural"` — apply `"monochrome"` selectively only where B&W photography strengthens art direction; never on logos or colour-dependent evidence)*
  - `preload?: boolean`, `loading?: "lazy" | "eager"`, `fetchPriority?: "high" | "low" | "auto"`, `quality?: number`, `unoptimized?: boolean`
  - `decorative?: boolean`, `caption?: ReactNode`, `videoPoster?: { duration?: string; label?: string }`.
