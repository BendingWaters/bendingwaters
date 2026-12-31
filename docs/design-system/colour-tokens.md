# Colour Tokens & Accessibility — Bending Waters Africa

- **Single Authoritative Source**: `app/globals.css` (`@theme` + `[data-surface="light | soft"]`) + `app/layout.tsx` (`viewport = { colorScheme: "only light", themeColor: "#ffffff" }`)
- **Governance Lock**: **`DEC-025` (`2026-12-31` Approved Creative Direction Amendment — Light-Only Monochromatic Design System)** *(supersedes `DEC-003` `#FF5722` orange UI accent & `DEC-004`/`DEC-005` dark surfaces while preserving historical brand audit records and unmodified company logo files)*

---

## 1. Approved Light-Only Monochromatic Palette (`DEC-025`)

All public-facing pages use a strictly light-only monochromatic theme (`color-scheme: only light`), remaining light even when the user's OS prefers dark mode:

| Name | Token Name | Tailwind Utility Example | HEX | RGB | Approved Interface Role |
| --- | --- | --- | :---: | :---: | --- |
| **Pure White** | `--color-pure-white` | `bg-pure-white`, `bg-background` | **`#FFFFFF`** | `255, 255, 255` | Primary website background, approved Homepage Hero canvas, header, light mobile overlay, reading canvas. |
| **Off White** | `--color-off-white` | `bg-off-white`, `bg-surface` | **`#F5F5F5`** | `245, 245, 245` | Supporting section backgrounds (`surface="soft"`), subtle tonal differentiation, framed inset panels, studio mats. |
| **Light Grey** | `--color-light-grey` | `border-light-grey`, `border-border` | **`#E5E5E5`** | `229, 229, 229` | Hairline borders, section dividers, subtle structural frames, and disabled borders. |
| **Medium Grey** | `--color-medium-grey` | `text-medium-grey` | **`#A3A3A3`** | `163, 163, 163` | Decorative details (index slashes, geometric dots) and appropriate inactive states ONLY — **never essential text (`2.52:1` on White)**. |
| **Dark Grey** | `--color-dark-grey` | `text-dark-grey`, `text-text-secondary` | **`#525252`** | `82, 82, 82` | Supporting typography, secondary descriptions, default navigation links (`7.81:1` AAA on White). |
| **Near Black** | `--color-near-black` | `text-near-black`, `text-text-primary` | **`#171717`** | `23, 23, 23` | Primary body copy, `.editorial-prose`, and selected interface elements (`17.93:1` AAA on White). |
| **Pure Black** | `--color-pure-black` | `bg-pure-black`, `text-foreground` | **`#000000`** | `0, 0, 0` | Primary visual accent, major Belleza headings, primary CTA fills (with `#FFFFFF` text), `:focus-visible` outlines, verified light-surface wordmark (`21.00:1` AAA). |

---

## 2. Subordinate WCAG 2.2 AA Functional Greyscale Helpers

Strictly monochromatic supporting values calibrated to guarantee WCAG 2.2 AA compliance across every light surface:

| Name | Token Name | HEX | RGB | Validated Role & Contrast |
| --- | --- | :---: | :---: | --- |
| **Muted Accessible Grey** | `--color-muted-grey` | `#666666` | `102, 102, 102` | Captions, timestamps & metadata (`--color-text-muted`): `5.74:1` on `#FFFFFF`, `5.27:1` on `#F5F5F5`, `4.82:1` on `#EBEBEB` (**PASS AA everywhere**). |
| **Control Border Grey** | `--color-control-grey` | `#737373` | `115, 115, 115` | Interactive control borders (`--color-border-strong`: `4.74:1` on `#FFFFFF`, `4.35:1` on `#F5F5F5` — **PASS WCAG 1.4.11 ≥ 3:1**) & readable disabled button labels (`--color-disabled-fg`). |
| **Primary Action Hover** | `--color-hover-black` | `#262626` | `38, 38, 38` | Refined hover state for Pure Black primary buttons (`--color-action-primary-hover`): `15.13:1` AAA with Pure White ink. |
| **Soft Surface Divider** | `--color-soft-border` | `#D4D4D4` | `212, 212, 212` | Hairline border/divider automatically stepped darker inside `[data-surface="soft"]` (`#F5F5F5`) sections. |
| **Muted Surface Fill** | `--color-surface-subtle` | `#EBEBEB` | `235, 235, 235` | Tertiary light greyscale differentiation (`--color-surface-muted`) for muted studio mats and nested surfaces. |

---

## 3. Retired UI Colours & Dark Contexts (Enforced at Theme Level)

The following colours and contexts are permanently retired from the website interface (historical corporate brand records and original logo files remain preserved untouched):
- **`#FF5722`** — Retired as website UI accent (`DEC-025` supersedes `DEC-003`).
- **`#FF5500`**, **`#C85C2A`**, **`#C43C0E`** — Permanently retired.
- **Default Tailwind `orange-50` .. `orange-950`** — Explicitly disabled via `--color-orange-*: initial;` in `app/globals.css`.
- **Dark Surface Contexts (`#0A0A0A`, `#1A1A1A`, `[data-surface="dark | black | charcoal"]`)** — Removed; never implement dark mode, `prefers-color-scheme: dark` overrides, dark full-width sections, dark hero backgrounds, or dark navigation overlays.
- **Non-Greyscale Functional Status Accents (`#15803D`, `#B45309`, `#B91C1C`, `#4ADE80`, `#FBBF24`, `#F87171`)** — Replaced by monochromatic status tokens paired with descriptive labels, icons, and distinct borders. Request explicit project owner approval before introducing any non-greyscale functional status accents.

---

## 4. Semantic Design Tokens & Light Surface Differentiation

Only two light tonal surface contexts exist via `<Section surface="light | soft">`:

| Semantic Token | Tailwind Utilities | Light (`#FFFFFF`, Default) | Soft (`#F5F5F5`) |
| --- | --- | :---: | :---: |
| `--color-background` | `bg-background` | `#FFFFFF` | `#F5F5F5` |
| `--color-foreground` | `text-foreground`, `bg-foreground` | `#000000` | `#000000` |
| `--color-surface` | `bg-surface` | `#F5F5F5` | `#FFFFFF` |
| `--color-surface-muted` | `bg-surface-muted` | `#EBEBEB` | `#E5E5E5` |
| `--color-text-primary` | `text-text-primary` | `#171717` | `#171717` |
| `--color-text-secondary` | `text-text-secondary` | `#525252` | `#525252` |
| `--color-text-muted` | `text-text-muted` | `#666666` | `#666666` |
| `--color-border` | `border-border` | `#E5E5E5` | `#D4D4D4` |
| `--color-divider` | `border-divider`, `bg-divider` | `#E5E5E5` | `#D4D4D4` |
| `--color-border-strong` | `border-border-strong` | `#737373` | `#737373` |
| `--color-accent` / `--color-accent-text` | `bg-accent`, `text-accent-text` | `#000000` | `#000000` |
| `--color-action-primary` | `bg-action-primary` | `#000000` | `#000000` |
| `--color-action-primary-hover` | `hover:bg-action-primary-hover` | `#262626` | `#262626` |
| `--color-action-primary-foreground` | `text-action-primary-foreground` | `#FFFFFF` | `#FFFFFF` |
| `--color-action-secondary` | `bg-action-secondary` | `#FFFFFF` | `#FFFFFF` |
| `--color-action-secondary-foreground` | `text-action-secondary-foreground` | `#000000` | `#000000` |
| `--color-focus` | `outline-focus` | `#000000` | `#000000` |
| `--color-disabled-bg` | `disabled:bg-disabled-bg` | `#F5F5F5` | `#E5E5E5` |
| `--color-disabled-fg` | `disabled:text-disabled-fg` | `#737373` | `#737373` |
| `--color-disabled-border` | `disabled:border-disabled-border` | `#E5E5E5` | `#D4D4D4` |
| `--color-success` / `--color-warning` / `--color-error` | `text-success`, `text-warning`, `text-error` | `#000000` / `#171717` / `#000000` | `#000000` / `#171717` / `#000000` |

---

## 5. Mathematical WCAG 2.2 AA Contrast Verification Matrix

Every pairing below was verified via exact WCAG relative luminance calculation (`(L1 + 0.05) / (L2 + 0.05)`):

| Combination | Foreground | Background | Ratio | WCAG 2.2 Verdict | Approved Usage Policy |
| --- | :---: | :---: | :---: | :---: | --- |
| Pure Black on Pure White | `#000000` | `#FFFFFF` | **21.00:1** | PASS AAA | Major headings, links, focus rings, logo, secondary button text. |
| Pure White on Pure Black | `#FFFFFF` | `#000000` | **21.00:1** | PASS AAA | Primary buttons, skip link focus state, text selection. |
| Pure Black on Off White | `#000000` | `#F5F5F5` | **19.26:1** | PASS AAA | Headings, links & focus rings inside `surface="soft"`. |
| Near Black on Pure White / Off White | `#171717` | `#FFFFFF` / `#F5F5F5` | **17.93:1 / 16.44:1** | PASS AAA | Primary body copy, `.editorial-prose`, selected elements. |
| Pure White on Hover Black | `#FFFFFF` | `#262626` | **15.13:1** | PASS AAA | Primary CTA hover fill. |
| Dark Grey on Pure White / Off White | `#525252` | `#FFFFFF` / `#F5F5F5` | **7.81:1 / 7.17:1** | PASS AAA | Supporting text, secondary descriptions, default nav links. |
| Muted Grey on White / Off White / Muted | `#666666` | `#FFFFFF` / `#F5F5F5` / `#EBEBEB` | **5.74:1 / 5.27:1 / 4.82:1** | **PASS AA** | Captions, timestamps & metadata across every light surface. |
| Control Border Grey on White / Off White | `#737373` | `#FFFFFF` / `#F5F5F5` | **4.74:1 / 4.35:1** | PASS WCAG 1.4.11 | Interactive control boundaries & readable disabled labels. |
| Medium Grey on Pure White / Off White | `#A3A3A3` | `#FFFFFF` / `#F5F5F5` | **2.52:1 / 2.31:1** | **FAIL Text & UI** | Decorative slashes/markers & inactive states ONLY — **never essential text**. |
| Light Grey / Soft Border Hairlines | `#E5E5E5` / `#D4D4D4` | `#FFFFFF` / `#F5F5F5` | 1.26:1 / 1.36:1 | Decorative Only | Non-interactive structural dividers & borders only. |
