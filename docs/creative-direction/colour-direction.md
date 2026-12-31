# Brand & Website Interface Colour Strategy — Bending Waters Africa *(Amended `2026-12-31`)*

- **Phase**: Phase 06 — Creative Direction and Art Direction (Amended `2026-12-31` under **`DEC-025`**)
- **Active Governance Status**: **APPROVED LIGHT-ONLY MONOCHROMATIC DESIGN SYSTEM (`DEC-025`, `2026-12-31`)** — Authoritative implementation in `app/globals.css` and [docs/design-system/colour-tokens.md](../design-system/colour-tokens.md).
- **Superseded `2026-12-30` Decision Preserved**: Earlier `2026-12-30` approval (`DEC-003`/`DEC-004`/`DEC-005`) locking `#FF5722` orange as the primary website UI accent, Deep Black `#0A0A0A` hero/dark section surfaces, and light/dark section alternation is **explicitly superseded by `DEC-025` (`2026-12-31`)** for all website UI surfaces. Original corporate brand research and live-site forensic audit findings are preserved intact below so corporate brand history is never erased.

---

## 0. Active Approved Light-Only Monochromatic Interface Palette (`DEC-025`, `2026-12-31`)

All public-facing pages operate strictly in a **light-only monochromatic theme** (`color-scheme: only light`), inspired primarily by **WAAW Design (`https://waaw.design/`)**:

| Foundational Role | Name | Approved HEX | RGB | Primary Website UI Role | Verified WCAG 2.2 AA Contrast |
| --- | --- | :---: | :---: | --- | --- |
| **Primary Canvas** | **White** | **`#FFFFFF`** | `255, 255, 255` | Primary website background, approved Homepage Hero background, global header & light mobile overlay, reading canvas. | `#000000`: `21.00:1` AAA · `#171717`: `17.93:1` AAA · `#525252`: `7.81:1` AAA · `#666666`: `5.74:1` AA. |
| **Supporting Surface** | **Off White** | **`#F5F5F5`** | `245, 245, 245` | Supporting section backgrounds (`surface="soft"`), subtle surface differentiation, inset panels, studio mats. | `#000000`: `19.26:1` AAA · `#171717`: `16.44:1` AAA · `#525252`: `7.17:1` AAA · `#666666`: `5.27:1` AA. |
| **Hairline Structure** | **Light Grey** | **`#E5E5E5`** | `229, 229, 229` | Hairline borders, section dividers, subtle framing, and disabled borders. | Decorative structural lines (`1.26:1` on White); never for interactive boundaries. |
| **Decorative / Inactive** | **Medium Grey** | **`#A3A3A3`** | `163, 163, 163` | Decorative details (index slashes, geometric rules) and inactive indicators ONLY. | **`2.52:1` on White — PROHIBITED for essential text or active labels.** |
| **Supporting Ink** | **Dark Grey** | **`#525252`** | `82, 82, 82` | Supporting typography, secondary descriptions, default navigation text. | `7.81:1` on White / `7.17:1` on Off White (**PASS AAA**). |
| **Primary Body Ink** | **Near Black** | **`#171717`** | `23, 23, 23` | Primary body copy, `.editorial-prose` reading text, selected interface elements. | `17.93:1` on White / `16.44:1` on Off White (**PASS AAA**). |
| **Primary Visual Accent** | **Pure Black** | **`#000000`** | `0, 0, 0` | Primary visual accent, major Belleza headings, primary CTA fills (with `#FFFFFF` ink), `:focus-visible` rings, verified light-surface wordmark. | `21.00:1` on White / `19.26:1` on Off White (**PASS AAA**). |

### Subordinate Monochromatic Functional Helpers (`app/globals.css`)
- **Muted Accessible Text (`#666666`)**: Captions & metadata — `5.74:1` on `#FFFFFF`, `5.27:1` on `#F5F5F5`, `4.82:1` on `#EBEBEB` (**PASS AA everywhere**).
- **Interactive Control Borders (`#737373`)**: Buttons, inputs, badges (`--color-border-strong`) — `4.74:1` on `#FFFFFF`, `4.35:1` on `#F5F5F5` (**PASS WCAG 1.4.11 ≥ 3:1**) + readable disabled button text.
- **Primary Button Hover (`#262626`)**: Refined hover state for Pure Black primary buttons — `15.13:1` AAA with `#FFFFFF` ink.
- **Soft Surface Divider (`#D4D4D4`) & Muted Surface (`#EBEBEB`)**: Subtle greyscale differentiation inside `surface="soft"` and tertiary surfaces.
- **Monochromatic Functional Statuses**: Success (`#000000`), Warning (`#171717`), and Error (`#000000`) remain monochromatic by default, distinguished via descriptive copy, icons, and distinct borders (`border-foreground`, dashed `border-border-strong`, `border-2 border-foreground`). Request explicit approval before introducing non-greyscale functional accents.
- **Retired From Website UI**: `#FF5722`, `#FF5500`, `#C85C2A`, Tailwind `orange-*` (`--color-orange-*: initial;`), dark mode, automatic OS dark mode, dark full-width sections, Deep Black hero, and dark navigation overlays.

---

## 1. Historical `2026-12-30` Foundational Corporate Brand Colour Record *(SUPERSEDED FOR WEBSITE UI BY `DEC-025` — Preserved for Traceability)*

Explicitly approved and standardised by the project owner (`2026-12-30`):
1. **Primary Brand Orange (`#FF5722`)** — Selected from live site CSS `.bg-primary`; brand recognition, intentional visual emphasis, and key interactive highlights. *(Inconsistent variants `#FF5500`, `#C85C2A`, and uncontrolled Tailwind `orange-*` drift are explicitly **retired**. If an official company brand guide later specifies another orange, report the discrepancy before changing `#FF5722`.)*
2. **Pure Black (`#000000`)** — High-contrast ink on white, dark CTA fills, monochrome logo on light surfaces.
3. **Deep Black (`#0A0A0A`)** — **Approved initial homepage Hero background direction**, dark framed panels, and institutional footer.
4. **Pure White (`#FFFFFF`)** — Dominant editorial whitespace, light reading canvas, high-contrast ink on dark surfaces.

Do **not** introduce an unrelated dominant colour palette. Do **not** copy WAAW Design's cobalt (`#1500b0`) or Bending Spoons' electric lime (`#c7ff9f`). Use semantic design tokens everywhere; never scatter raw HEX literals across components.

---

## 2. Forensic Extraction Audit From `https://bendingwaters.africa/`

Executed on `2026-12-30` across live production CSS (`/_next/static/chunks/0d9666d08b57890d.css`, `130,807` bytes), 12 live SSR pages (`/`, `/about`, `/contact`, `/work`, `/work/ama-zuma-...`, `/blog`, `/blog/what-is-cro`, `/smb`, `/startups`, `/enterprise`, `/ai`, `/careers`), and live brand image assets (`/images/logo.png`, `/icon.svg`, `/opengraph-image`).

> **Computed Browser Styles Disclosure**: Live Chrome `getComputedStyle()` inspection could not be executed because Chrome remote debugging was unavailable in this session (`DevToolsActivePort` not found). All HEX values below are verified directly from live compiled production CSS rules, SSR HTML class bindings, and exact PNG/SVG asset pixel histograms—zero values were approximated or invented.

### 2.1 Extracted Brand Oranges (Usage Breakdown & Ambiguity Analysis)

| Verified HEX | RGB | Live CSS / HTML Source | Observed Scope & Frequency Across Live Site | Primary Candidate Assessment |
| :---: | :---: | --- | --- | --- |
| **`#FF5722`** | `255, 87, 34` | **`.bg-primary`**, **`.text-primary`**, **`.border-primary`**, `.accent-primary`, `.bg-np-orange`, `.text-np-orange`, `.selection:bg-np-orange` (`32` compiled CSS rules) | **Most authoritative sitewide primary token**: Used **128+ times on `/`** alone (`text-primary`: `78`, `bg-primary`: `27`, `border-primary`: `23` — including Header `"Let's Talk"` CTA, Header `"Africa"` label, Hero `"nothing"` highlight, Footer link hovers) plus `/about` (`"Designed"`), `/contact`, `/smb`, `/startups`, `/enterprise`, `/ai`, `/careers`, `/work/*`, `/blog/*`. | **Primary Technical Candidate** — explicitly wired as `.bg-primary` / `.text-primary` across the live global layout. |
| **`#FF5500`** | `255, 85, 0` | Hardcoded arbitrary Tailwind classes (`bg-[#FF5500]`, `text-[#FF5500]`, `hover:text-[#FF5500]`, `border-[#FF5500]`) | Used **234 times across inner hubs**: `/work` (`114`), `/blog` (`116`), `/ai` (`4`), `/work/*`, `/blog/*`, `/careers` for banner gradients, active indicators, and link hovers. Visually ~2° warmer/more saturated than `#FF5722`. | **Ambiguity #1 — Requires Confirmation**: Confirm whether `#FF5722` (sitewide `.bg-primary`) or `#FF5500` (`/work` & `/blog`) is the official canonical HEX. |
| **`#C85C2A`** | `200, 92, 42` | Hardcoded arbitrary Tailwind classes (`bg-[#C85C2A]`, `border-[#C85C2A]/25`, `after:bg-[#C85C2A]`) | Localized strictly to **`20` occurrences on `/` only** (muted rust/terracotta accent inside homepage stat callout borders/tints). Zero occurrences in Header, Footer, `/about`, `/work`, `/blog`, `/contact`. | **Ambiguity #2 — Requires Confirmation**: Localized secondary muted shade; confirm whether retired or unused in favour of primary vibrant orange. |
| **`#FE6E00` / `#F05100` / `#FF8B1A`** | `254, 110, 0` / `240, 81, 0` / `255, 139, 26` | Tailwind default scale variables `--color-orange-500`, `--color-orange-600`, `--color-orange-400` | Scattered locally on `/about` (`bg-orange-500`), `/smb` (`text-orange-600`), and 1 homepage button hover (`hover:bg-orange-600`). | Utility drift; replace with one unified brand orange token in Phase 08. |

### 2.2 Extracted Black, White & Brand Asset Pixel Audit

| Live Source | Verified HEX / RGB Findings | Notes |
| --- | --- | --- |
| **`/images/logo.png`** (`1734×599` PNG) | **100% Pure White `#FFFFFF`** (`rgb(255,255,255)` — `484,722` opaque pixels; **0 orange pixels**) | Monochrome white wordmark designed for dark headers; clean black-on-white & white-on-black vector SVGs required before implementation. |
| **`/icon.svg`** (`1500×1500` SVG) | **Pure `#FFFFFF` & `#000000`** (**0 orange vectors**) | Monochrome filter-exported SVG; clean lightweight SVG favicon required. |
| **`/opengraph-image`** (`1200×630` PNG) | **Dark Charcoal `#0B0B0B`–`#181818` + Pure `#FFFFFF`** (**0 orange pixels**) | Pure monochrome dark social card. |
| **Live CSS Black Tokens** | **`#000000`** (`.bg-black`, `--foreground: #000`), **`#0A0A0A`** (`--background`), **`#0A0907`** (`.bg-dark`), **`#080808`** (`/work`, `/blog`, `/ai`), **`#0D0D0D`**, **`#0F0F0F`** (`/contact`), **`#141414` / `#1A1A1A`** | Pure Black (`#000000`) and crisp deep-neutral dark surfaces (`#0A0A0A` / `#141414`) form the verified black foundation. |
| **Live CSS White Tokens** | **`#FFFFFF`** (`.bg-white`, `.text-white`, `--background: #fff`), **`#F5F5F5`** (`.text-np-grey`), **`#FAFAF8`** (`/contact`), **`#EDEDED`** | Pure White (`#FFFFFF`) and clean neutral `#F5F5F5` form the verified white foundation. |

---

## 3. Master Colour Architecture: Brand Colours vs. Functional Interface Colours

Every colour below is strictly classified as either an **Approved Brand Colour** (Orange, Black, White) or a **Functional Supporting Neutral / Accessibility Colour** (introduced solely for WCAG 2.2 AA contrast and interface usability—never competing as a brand hue).

### Part A — Approved Foundational Brand Colours (Locked `2026-12-30`)

| Role | Name | Approved HEX | RGB | Usage Guidance | Accessibility & Contrast |
| --- | --- | :---: | :---: | --- | --- |
| **Primary Brand Colour** | **Bending Waters Orange** *(Locked)* | **`#FF5722`** | `255, 87, 34` | Intentional brand recognition, high-impact CTA pills (with `#000000`/`#0A0A0A` text), dark-surface headlines/kickers/indices/links, architectural accent bars, active indicators, hover accents, focus rings on dark. | `6.64:1` on `#000000` (**PASS AA**); `6.26:1` on `#0A0A0A` (**PASS AA**); `5.50:1` on `#1A1A1A` (**PASS AA**); `6.64:1` with `#000000` button text (**PASS AA**); `3.16:1` on `#FFFFFF` (**PASS AA Large Text ≥ 24px & UI Graphics ONLY**). |
| **Foundational Brand Colour** | **Pure Black** | **`#000000`** | `0, 0, 0` | High-contrast ink on White, dark primary CTA buttons (with `#FFFFFF` text), monochrome logo on light backgrounds, stark contrast accents. | `21.00:1` on `#FFFFFF` (**PASS AAA**); `6.64:1` on `#FF5722` (**PASS AA**). |
| **Foundational Brand Colour** | **Deep Black** | **`#0A0A0A`** | `10, 10, 10` | **Approved Homepage Hero background**, framed WAAW dark panels, global institutional footer. | `#FFFFFF` text `19.80:1` (**PASS AAA**); `#FF5722` text `6.26:1` (**PASS AA**). |
| **Foundational Brand Colour** | **Pure White** | **`#FFFFFF`** | `255, 255, 255` | Dominant editorial whitespace, light reading canvas (`/blog`, light narrative chapters), primary text on Black, monochrome logo on dark backgrounds. | `21.00:1` on `#000000` (**PASS AAA**); `19.80:1` on `#0A0A0A` (**PASS AAA**); **do NOT use small white text on `#FF5722` (`3.16:1` fails AA)**. |

### Part B — Proposed Supporting Design-System Neutrals & Accessibility Helpers *(Strictly Subordinate — Validate Final Pairing in Phase 08, `DEC-004`)*

| Functional Role | Name | HEX | RGB | Intended Purpose | Verified WCAG 2.2 AA Contrast |
| --- | --- | :---: | :---: | --- | --- |
| **Supporting Light Surface** | **Off White** | `#F5F5F5` | `245, 245, 245` | Subtle tonal panel separation (`.panel--soft`), table headers, editorial callouts, and studio portfolio mats on white pages. | `#000000` `19.26:1`; `#0A0A0A` `18.16:1`; `#1A1A1A` `15.96:1`; `#525252` `7.17:1`; `#6B6B6B` `4.89:1` (**PASS AA**). |
| **Supporting Dark Surface** | **Charcoal** | `#1A1A1A` | `26, 26, 26` | Elevated dark surfaces, framed dark portfolio mats, and secondary dark structural modules separating cleanly from `#0A0A0A` / `#000000`. | `#FFFFFF` `17.40:1` (**PASS AAA**); `#FF5722` `5.50:1` (**PASS AA**); `#D4D4D4` `11.74:1`; `#A3A3A3` `6.90:1` (**PASS AA**). |
| **Supporting Neutral Grey** | **Neutral Grey** | `#737373` | `115, 115, 115` | Muted metadata/captions on pure `#FFFFFF` (`4.74:1` PASS AA) and WCAG-compliant UI control borders (`≥ 3:1` across `#FFFFFF`, `#F5F5F5`, `#0A0A0A`, `#1A1A1A`). | On `#FFFFFF`: **`4.74:1` PASS AA Normal Text** · On `#F5F5F5`: `4.35:1` (**UI/Large ONLY — use `#525252`/`#6B6B6B` for body text on `#F5F5F5`**) · On `#0A0A0A`/`#1A1A1A`: `4.18:1`/`3.67:1` (**UI borders ONLY — use `#A3A3A3`/`#D4D4D4` for secondary dark text**). |
| **Accessible Secondary Text Helpers** | **Dark Slate / Light Silver Ladder** | Light: `#525252`, `#6B6B6B` · Dark: `#D4D4D4`, `#A3A3A3` | See HEX | Guarantees `≥ 4.5:1` AA body/caption readability on `#F5F5F5`, `#0A0A0A`, and `#1A1A1A` where mid-grey `#737373` falls below `4.5:1`. | `#525252` on `#F5F5F5` (`7.17:1`); `#6B6B6B` on `#F5F5F5` (`4.89:1`); `#A3A3A3` on `#1A1A1A` (`6.90:1`) — **PASS AA**. |
| **Accessible Small-Text Orange (On Light)** | **Functional Deep Orange** | `#C43C0E` | `196, 60, 14` | **Strictly for `< 18px` inline orange text links, small uppercase kickers, or active text labels on `#FFFFFF`/`#F5F5F5`** where `#FF5722` (`3.16:1`) fails WCAG 2.2 AA normal-text contrast. | `5.25:1` on `#FFFFFF`; `4.82:1` on `#F5F5F5` — **PASS AA Normal Text**. |
| **Hairline Structural Borders** | **Hairline Light / Dark** | `#E5E5E5` / `#262626` | See HEX | Soft decorative rules separating editorial rows, tables, and footer columns (use `#737373` for interactive form control borders `≥ 3:1`). | Decorative hairlines; interactive controls use `#737373` (`≥ 3.67:1` PASS WCAG 1.4.11). |
| **Focus States (`:focus-visible`)** | **Pure Black (`#000000`) on Light** / **Brand Orange (`#FF5722`) on Dark** | `#000000` / `#FF5722` | `0, 0, 0` / `255, 87, 34` | `2px` solid ring with `3px` offset across all interactive controls. | `21.00:1` on White; `5.50:1`–`6.64:1` on Dark — **Exceeds WCAG 2.2 Focus Appearance**. |
| **Success & Error States** | **Success** (`#15803D` / `#4ADE80`) · **Error** (`#B91C1C` / `#F87171`) | `#15803D` / `#4ADE80` · `#B91C1C` / `#F87171` | See HEX | Form confirmation and validation feedback — always paired with explicit icon + text (never colour alone) and clearly distinct from Brand Orange. | Light: `5.02:1` / `6.47:1`; Dark: `10.57:1` / `6.66:1` — **PASS AA**. |

---

## 4. Compositional Colour Discipline (Black, White & Intentional Orange)

1. **Stark High-Contrast Foundation (`~90%` Black, White & Pure Neutral Greys)**: Black (`#000000`/`#0A0A0A`/`#141414`) and White (`#FFFFFF`/`#F5F5F5`) carry the architectural structure, editorial typography, and generous whitespace across every page—delivering the bold executive sophistication shared by Bending Spoons' monochrome bands and WAAW's high-contrast framed panels.
2. **Intentional Brand Orange Restraint (`~8%–10%` Maximum Visual Share)**: Reserve `#FF5722` strategically for high-value focal signals: primary CTA pills (with `#000000` black text), highlighted display keywords on dark canvases, numbered indices (`01`–`05`) on dark bands, active states, and selective architectural divider highlights. Overusing orange across full paragraphs or entire background blocks erodes luxury poise and triggers contrast failures.
3. **Scroll-Adaptive Light & Dark Chapter Polarity**: Alternate crisp **Black/Charcoal** statement chapters (Hero, Framed Portfolio Monolith, Ecosystem/Labs Showcase, Closing CTA & Footer) with crisp **White/Neutral-Tint** editorial reading chapters (Services, Real Estate diagnostic/service depth, Long-Form `/blog` essays), flipping header polarity seamlessly via `data-nav-theme`.
4. **Zero Unrelated Dominant Hues**: Do not introduce blue, slate, purple, teal, or beige brand blocks. Let authentic photography and verified client case studies supply natural chromatic richness inside neutral Black/White framing.

---

## 5. Historical `2026-12-30` Lock Status *(Superseded by `DEC-025` on `2026-12-31`)*

- **SUPERSEDED FOR WEBSITE UI**: `DEC-003` (`#FF5722` UI accent, `#0A0A0A` Deep Black hero/dark sections) was superseded on `2026-12-31` by **`DEC-025` (Light-Only Monochromatic Design System)** documented in Section 0 above and implemented in `app/globals.css`.
- **PERMANENTLY RETIRED**: `#FF5722` (from website UI), `#FF5500`, `#C85C2A`, and uncontrolled Tailwind `orange-*` utility variations. Original corporate brand research and unmodified logo assets remain preserved.
