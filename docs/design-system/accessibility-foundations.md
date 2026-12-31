# Accessibility Foundations — Bending Waters Africa

- **Target Standard**: **WCAG 2.2 AA** across mobile (`360px+`) and desktop (`1920px`) viewports.
- **Theme Amendment (`DEC-025`, `2026-12-31`)**: Permanently light-only monochromatic interface (`color-scheme: only light`), remaining light even when OS dark mode is enabled. Automated checks alone do not establish full WCAG conformance; manual keyboard and assistive-technology audits remain standard practice.

---

## 1. Monochromatic Colour Contrast Compliance

- **Never rely on colour alone**: Inline links carry `1.5px` underlines, active nav links carry `aria-current="page"` + a `2px` Pure Black underline bar, and monochromatic feedback statuses (`success`, `warning`, `error`) pair icons, distinct border weights/styles (`border-foreground`, dashed `border-border-strong`, `border-2 border-foreground`), and explicit text prefixes rather than colour.
- **Verified Monochromatic Ratios**:
  - Pure Black (`#000000`) on Pure White (`#FFFFFF`) / Off White (`#F5F5F5`): **`21.00:1` / `19.26:1` (AAA)** — major headings, primary actions, focus indicators, links.
  - Pure White (`#FFFFFF`) on Hover Black (`#262626`): **`15.13:1` (AAA)** — primary button hover state.
  - Near Black (`#171717`) on Pure White / Off White: **`17.93:1` / `16.44:1` (AAA)** — primary body text and long-form prose.
  - Dark Grey (`#525252`) on Pure White / Off White: **`7.81:1` / `7.17:1` (AAA)** — supporting typography & default nav links.
  - Muted Accessible Grey (`#666666`) on White / Off White / Muted (`#EBEBEB`): **`5.74:1` / `5.27:1` / `4.82:1` (PASS AA everywhere)** — captions, timestamps, and metadata.
  - **Medium Grey (`#A3A3A3`) Guardrail**: Measures `2.52:1` on White (`2.31:1` on Off White) — **strictly prohibited for essential text or active labels**; reserved solely for decorative slashes/markers and inactive states.
- **UI Control Borders (WCAG 1.4.11 ≥ 3:1)**: Interactive boundaries use `--color-border-strong` (`#737373`: `4.74:1` on White, `4.35:1` on Off White), distinct from decorative dividers (`--color-border` / `--color-divider`: `#E5E5E5` / `#D4D4D4`).

---

## 2. Keyboard Navigation & Visible Focus (`:focus-visible`)

- Global `:focus-visible` rule in `app/globals.css` provides a crisp **`2px solid #000000` (`var(--color-focus)`)** outline with **`3px` offset** across all interactive controls (`21.00:1` on White, `19.26:1` on Off White — exceeds WCAG 2.2 Focus Appearance).
- **Forced-Colours Support**: `@media (forced-colors: active)` explicitly assigns `outline: 2px solid CanvasText` for Windows High Contrast Mode.
- **Skip Navigation**: `.skip-link` / `<VisuallyHidden focusable>` provides the first-DOM Skip-to-Content landmark (`z-skip: 100`, Pure Black bg + Pure White ink `21:1` AAA).

---

## 3. Semantic HTML & Document Outline

- **Buttons vs. Links**: `<Button>` renders native `<button type="button">` for actions; `<ButtonLink>` and `<TextLink>` render crawlable Next.js `<Link>` or `<a href>` anchors for navigation. Interactive elements are never nested.
- **External Links**: `external` links automatically apply `target="_blank" rel="noopener noreferrer"` and append `<span className="sr-only"> (opens in a new tab)</span>`.
- **Headings**: `<Heading>` decouples HTML outline (`h1`–`h6`) from visual size (`hero`–`h6`), while `<HeadingEmphasis>` keeps mixed-font headlines inside one semantic heading tag.
- **Disabled & Loading States**: `<Button disabled>` and `<Button loading>` apply native `disabled`, `aria-busy="true"`, and explicit monochromatic disabled tokens (`bg-disabled-bg`, `text-disabled-fg` `#737373`, `border-disabled-border`).

---

## 4. Touch Targets (WCAG 2.2 SC 2.5.8 & Ergonomic Target)

- Every button (`sm`: `44px`, `md`: `48px`, `lg`: `56px`) and navigation/editorial/CTA `TextLink` (`min-h-11` = `44px`) exceeds WCAG 2.2 AA's `24×24px` minimum and meets the `44×44px` mobile touch target recommendation.

---

## 5. Browser Zoom (200%) & Narrow Viewport Reflow (WCAG 1.4.4 & 1.4.10)

- All fluid typography equations use `rem`-inclusive `clamp()` formulas with `max / min ≤ 2.27`, ensuring user browser font-size changes and 200% zoom scale legibly.
- All grids include `min-w-0` and intrinsic `min(100%, ...)` floors; headings apply `wrap-break-word` and `text-balance`; tables wrap inside `overflow-x: auto` containers.

---

## 6. Reduced-Motion & OS Dark-Mode Protection

- `app/globals.css` includes `@media (prefers-reduced-motion: reduce)` collapsing CSS durations to `0.01ms` and resetting `scroll-behavior: auto`.
- `html { color-scheme: only light; }` paired with Next.js `viewport = { colorScheme: "only light", themeColor: "#ffffff" }` prevents browsers from forcing automatic dark mode when a user's OS prefers dark mode.
