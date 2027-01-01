# Typography System — Bending Waters Africa

- **Font Configuration**: `lib/fonts.ts` → applied on `<html>` in `app/layout.tsx`
- **Theme Mapping**: `@theme inline` + fluid `--text-*` tokens in `app/globals.css`
- **Typographic Treatment Reference**: **Bending Spoons** (monumental display-to-body contrast, clean alignment, generous negative space)

---

## 1. `next/font/google` Configuration

All three approved font families are self-hosted automatically by Next.js `16.5.3` with metric-adjusted fallbacks (`adjustFontFallback: true` default), `display: "swap"`, and `subsets: ["latin"]` — eliminating external runtime Google Fonts requests and minimising layout shift.

| Role Token | Loader Variable | Font Family | Configuration | Compiled Latin Preload |
| --- | --- | --- | --- | :---: |
| `--font-display` (`font-display`) | `--font-belleza` | **Belleza** | Static `weight: "400"` ONLY (`font-synthesis-weight: none`) | `10.8 KB` `.woff2` |
| `--font-heading` (`font-heading`) | `--font-montserrat` | **Montserrat** | Variable font (`wght` `100–900`, single compact payload) | `35.5 KB` `.woff2` |
| `--font-body` (`font-body`, `font-sans`) | `--font-inter` | **Inter** | Variable font (`wght` + `opsz`, single compact payload) | `48.3 KB` `.woff2` |

**Total Preloaded Font Budget**: `3` Latin `.woff2` files (`~94.6 KB` combined), compared to 12 separate preloaded font files on the existing site.

### Non-Circular Variable Architecture
`lib/fonts.ts` attaches `--font-belleza`, `--font-montserrat`, and `--font-inter` to `<html>`, while `app/globals.css` maps Tailwind v4 `@theme inline` tokens (`--font-display`, `--font-heading`, `--font-body`, `--font-sans`) onto those loader variables — guaranteeing zero circular CSS custom property references.

---

## 2. Font Role Discipline

### Belleza (`--font-display` / `font-display`)
- **Use for**: Hero headlines, brand manifesto statements, major page `<h1>`/`<h2>` titles, editorial sub-display headings, case study monograph chapter titles, blog article titles, and proper business-unit names (`BW Labs`, `BW Media`, etc.).
- **Hard Guardrails**:
  - Strictly **Regular `400`**. Global base CSS sets `.font-display { font-weight: 400; font-synthesis-weight: none; }` so browsers never artificially synthesise faux-bold Belleza.
  - Keep Belleza at `≥ 26px` (`--text-subdisplay` and above) so its flared humanist strokes maintain crisp screen rendering on both light and dark surfaces.

### Montserrat (`--font-heading` / `font-heading`)
- **Use for**: Structural headings (`<h3>`–`<h6>`), tracked uppercase `SectionLabel` eyebrows (`+0.14em`), tabular index numerals (`01`–`06`), table headers, and optically calibrated inline emphasis (`<HeadingEmphasis>`) inside Belleza headlines. Section labels rely purely on typography, tracking, alignment, and spacing — never decorative horizontal strokes, bars, dots, or geometric shapes (`DEC-026`).
- **Recommended Weights**: `500` Medium, `600` SemiBold (default for `h3`–`h6` and labels), `700` Bold (sparingly for numeric highlights).

### Inter (`--font-body` / `font-body`)
- **Use for**: Default document body, lead paragraphs, long-form `/blog/[slug]` prose, navigation links, buttons, form controls, captions, and metadata.
- **Recommended Weights**: `400` Regular (prose), `500` Medium (metadata, nav links), `600` SemiBold (buttons, prose `<strong>`).

---

## 3. Responsive Fluid Typography Scale

Every fluid tier uses a `rem`-inclusive `clamp(min, intercept + slope, max)` equation with `max / min ≤ 2.27` so typography scales continuously from `360px` Android screens to `1920px` displays AND respects **WCAG 1.4.4 200% browser zoom**:

| Tier / Utility | Font Role | Weight | Fluid Formula (`app/globals.css`) | Mobile (`360px`) → Desktop Max | Line Height | Tracking |
| --- | --- | :---: | --- | :---: | :---: | :---: |
| `text-hero` | Belleza | `400` | `clamp(2.75rem, 1.45rem + 4.8vw, 6.25rem)` | `44px` → `100px` | `1.02` | `-0.025em` |
| `text-statement` | Belleza | `400` | `clamp(2.375rem, 1.35rem + 3.8vw, 5.25rem)` | `38px` → `84px` | `1.05` | `-0.025em` |
| `text-h1` | Belleza | `400` | `clamp(2.25rem, 1.35rem + 3.2vw, 4.5rem)` | `36px` → `72px` | `1.06` | `-0.02em` |
| `text-h2` | Belleza | `400` | `clamp(1.875rem, 1.25rem + 2.2vw, 3.5rem)` | `30px` → `56px` | `1.10` | `-0.02em` |
| `text-subdisplay` | Belleza | `400` | `clamp(1.625rem, 1.2rem + 1.45vw, 2.5rem)` | `26px` → `40px` | `1.16` | `-0.015em` |
| `text-h3` | Montserrat | `600` | `clamp(1.375rem, 1.15rem + 0.95vw, 2.125rem)` | `22px` → `34px` | `1.22` | `-0.015em` |
| `text-h4` | Montserrat | `600` | `clamp(1.1875rem, 1.06rem + 0.5vw, 1.5rem)` | `19px` → `24px` | `1.30` | `-0.01em` |
| `text-h5` | Montserrat | `600` | `clamp(1.0625rem, 0.99rem + 0.3vw, 1.25rem)` | `17px` → `20px` | `1.35` | `-0.005em` |
| `text-h6` | Montserrat | `600` | `clamp(0.875rem, 0.84rem + 0.18vw, 1rem)` | `14px` → `16px` | `1.40` | `+0.01em` |
| `text-lead` | Inter | `400` | `clamp(1.125rem, 1.02rem + 0.45vw, 1.5rem)` | `18px` → `24px` | `1.50` | `-0.005em` |
| `text-body-lg` | Inter | `400` | `clamp(1.0625rem, 1rem + 0.25vw, 1.25rem)` | `17px` → `20px` | `1.60` | `0em` |
| `text-body` | Inter | `400` | `clamp(1rem, 0.975rem + 0.125vw, 1.125rem)` | `16px` → `18px` | `1.65` | `0em` |
| `text-body-sm` | Inter | `400` | `clamp(0.875rem, 0.855rem + 0.1vw, 0.9375rem)` | `14px` → `15px` | `1.55` | `0em` |
| `text-caption` | Inter | `400` | `0.8125rem` | `13px` | `1.45` | `+0.01em` |
| `text-meta` | Inter | `500` | `0.75rem` | `12px` | `1.40` | `+0.02em` |
| `text-label` | Montserrat | `600` | `0.75rem` | `12px` | `1.30` | `+0.14em` |

---

## 4. Heading Semantics & Mixed-Font Compositions

- **Semantic Independence**: `<Heading as="h2" size="statement">` decouples document outline (`h1`–`h6`) from visual size so pages always maintain one visible SSR `<h1>` followed by sequential `<h2>` → `<h3>` → `<h4>` headings.
- **Mixed-Font Single Headings**: Use `<HeadingEmphasis>` inside a single `<Heading>` when highlighting a focal term in Montserrat. `<HeadingEmphasis>` scales inline Montserrat to `0.86em` with `-0.025em` tracking to optically match Belleza's narrower x-height without splitting the heading across multiple DOM heading tags.
- **Responsive Wrapping**: `<Heading>` applies `text-balance` and `wrap-break-word` by default; avoid hardcoded `<br />` tags that cause awkward breaks or overflow on `360px` screens.

```tsx
<Heading as="h1" size="hero">
  Strategic growth{" "}
  <HeadingEmphasis weight="semibold" tone="secondary">
    infrastructure
  </HeadingEmphasis>{" "}
  built to endure.
</Heading>
```

---

## 5. Editorial Reading System (`.editorial-prose`)

Defined in `app/globals.css` (`@layer components`) for future `/blog/[slug]`, `/work/[slug]` narratives, and legal documents without requiring extra Tailwind plugins:
- **Measure**: `max-width: 66ch` (sits inside the `60ch–75ch` optimal long-form range).
- **Body**: Inter `400`, Near Black (`#171717`, `17.93:1` AAA on White), `clamp(1.0625rem, 1.02rem + 0.16vw, 1.125rem)` (`17px–18px`), `line-height: 1.72`, `text-wrap: pretty`.
- **Hierarchy**: `h2` in Belleza `400` (`--text-subdisplay`, Pure Black `#000000`), `h3` (`--text-h4`) and `h4` (`--text-h5`) in Montserrat `600` (Pure Black `#000000`).
- **Inline Links**: Pure Black (`#000000`, `21:1` AAA) paired with `1.5px` underline and `0.2em` offset (never colour-only), softening cleanly to Dark Grey (`#525252`) with Pure Black underline on hover.
- **Blockquotes**: `2px` Pure Black left border with Belleza pull-quote typography and Montserrat uppercase `<cite>` in `#666666`.
- **Tables & Code**: Scrollable `.editorial-table-wrap` (`overflow-x: auto`) with uppercase Montserrat `<th>` headers, hairline borders, and surface-backed `<code>` / `<pre>` blocks.
