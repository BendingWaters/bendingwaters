# Navigation Creative Direction — Bending Waters Africa *(Amended `2026-12-31`)*

- **Phase**: Phase 06 — Creative Direction and Art Direction (Amended `2026-12-31` under **`DEC-025`**)
- **Approval Date**: `2026-12-30` *(Amended `2026-12-31` to Light-Only Monochromatic Composition)*
- **Governance Status**: **APPROVED LIGHT-ONLY NAVIGATION DIRECTION (WAAW Design)** — Authoritative references: [approved-creative-direction.md](approved-creative-direction.md), [docs/navigation/navigation-overview.md](../navigation/navigation-overview.md).
- **Superseded `2026-12-30` Rules Preserved**: Earlier `2026-12-30` guidance specifying dark navigation overlays (`#0A0A0A`), dark/light scroll-adaptive `data-nav-theme` header switching, white-logo polarity switching, and Brand Orange (`#FF5722`/`#C43C0E`) CTA/active indicators is **explicitly superseded by `DEC-025` (`2026-12-31`)**.

---

## 1. Visual Personality & Core Mandate

Guided directly by **WAAW Design (`https://waaw.design/`)**, navigation feels light, editorial, effortless, and restrained while guaranteeing 100% SSR crawlability and 1-to-2 click discoverability across all core territories (Services, Real Estate Marketing, Ecosystem, Work, Insights `/blog`, About, and Contact) — rendered strictly in the approved **light-only monochromatic palette** (`#FFFFFF`, `#F5F5F5`, `#E5E5E5`, `#525252`, `#171717`, `#000000`).

---

## 2. Logo Treatment & Typography

- **Logo Treatment**: Verified Pure Black Bending Waters Africa wordmark suited for light backgrounds (`public/logo_black.png` provisionally until official black vector SVG arrives under `DEC-009`), anchored left (`aria-label="Bending Waters Africa — Home"`). No dark/light logo swapping needed.
- **Typography**:
  - **Desktop Links**: `Inter 500` (`14px–15px`) in Dark Grey (`#525252`) transitioning to Pure Black (`#000000`), with a crisp `1.5px` Pure Black `scaleX` hairline underline on hover and active routes (plus `aria-current="page"`).
  - **Dropdown Panel**: `Montserrat 600` tracked uppercase group headings (`#666666`) + `Inter 600` Pure Black link titles + `Inter 400` 1-line descriptors (`#525252`) on a Pure White (`#FFFFFF`) surface separated by `#E5E5E5` dividers.
  - **Primary Header CTA**: `Inter 600` sentence case inside a crisp monochromatic button: **Pure Black (`#000000`) fill with Pure White (`#FFFFFF`) text (`21:1` AAA)** transitioning to refined `#262626` (`15.13:1` AAA) on hover.
  - **Mobile Numbered Sheet**: Pure Black (`#000000`) `Belleza 400` links paired beside greyscale `Montserrat 600` tabular indices (`01`–`06`) on a Pure White (`#FFFFFF`) full-screen canvas.

---

## 3. Desktop Experience (`≥ 1024px`)

- **Floating 3-Track Editorial Header (`1fr auto 1fr` at `xl`, balanced flex at `1024px–1279px`)**: Black wordmark left · concise `6` top-level links centre · Pure Black primary CTA button right.
- **Light-Only Scroll Transition**: Transparent over the Pure White (`#FFFFFF`) page canvas at top (`scrollY ≤ 16px`), transitioning smoothly (`240ms --ease-editorial`) to crisp solid Pure White (`#FFFFFF`) with a subtle `1px` Light Grey (`#E5E5E5`) bottom divider upon scrolling or opening the Services panel. No dark/light header context switching and zero backdrop blur.
- **Crawlable Structured Dropdown (WAAW Pattern)**: Exposes real `<Link href="...">` capabilities with 1-line plain-English descriptors directly in SSR HTML on Pure White (`#FFFFFF`), featuring a framed Off-White (`#F5F5F5`) spotlight card for **`/real-estate-marketing`** (`border-border-strong` shifting to `#000000` on hover/active).

---

## 4. Mobile Experience (`< 1024px` down to `360px`)

- **Compact Sticky Light Bar (`72px` height)**: Verified Pure Black wordmark left + clear Pure Black `Menu` / `Close` control right (`≥ 44×44px` hit target, `#737373` border shifting to `#000000` + `#F5F5F5` hover).
- **WAAW-Inspired Numbered Light Editorial Sheet (`#FFFFFF`)**:
  - Clean numbered rows (`01`–`06` in greyscale `Montserrat 600` + Pure Black `Belleza 400` destinations separated by `1px` `#E5E5E5` dividers).
  - Expandable inline sub-groups (native CSS `grid-template-rows`) keeping **`Real Estate Marketing`** prominently reachable within 1 tap (paired with a monochromatic Off-White `Priority Vertical` badge).
  - **Pinned Bottom Conversion Bar (`#F5F5F5` Off-White grounding)**: Full-width **Pure Black (`#000000`) CTA with Pure White (`#FFFFFF`) label (`21:1` AAA, `48px` height)** + direct `outreach@bendingwaters.africa` & Lagos coordinate (optional verified WhatsApp slot pending `DEC-020`).

---

## 5. Motion, Accessibility & SEO Guardrails

- **Motion**: Lean core GSAP (`lib/motion/gsap.ts`, `"bwEditorial"` easing) reversible timelines for the desktop Services curtain (`300ms`) and mobile numbered sheet (`420ms` open / `1.3×` reverse); instant state switch under `prefers-reduced-motion: reduce`; automatic close on Next.js route transition.
- **Accessibility**: First-element `<a href="#main-content">Skip to main content</a>`; single semantic DOM tree; `aria-expanded` / `aria-controls` / `Escape` dismissal; full modal focus trapping & focus restoration on mobile sheet (`role="dialog"`, `aria-modal="true"`); Pure Black `:focus-visible` (`21:1` AAA).
- **SEO**: 100% SSR crawlable `<Link>` destinations — `Insights` retains `/blog` (`DEC-002`); `/real-estate-marketing` remains 1-click discoverable.
