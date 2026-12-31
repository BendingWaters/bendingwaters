# Navigation Responsive Behaviour — Bending Waters Africa

- **Phase**: Phase 10 — Production Navigation and Header Development
- **Breakpoints**: Aligned to Phase 08 Tailwind CSS v4 mobile-first defaults (`sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`) and verified across `1920px`, `1440px`, `1280px`, `1024px`, `768px`, `390px`, and `360px` grid math.

---

## 1. Viewport Adaptation Matrix

| Breakpoint Band | Header Height | Bar Composition | Primary Navigation Access | CTA Placement |
| --- | :---: | --- | --- | --- |
| **Large & Standard Desktop (`≥ 1280px` — `1920px`, `1440px`, `1280px`)** | `80px` (`5rem`) | Symmetrical WAAW 3-track grid (`xl:grid-header-3track`: `1fr auto 1fr`) inside `max-w-page` (`1320px`) + `px-gutter` | 6 centred links (`px-3`) + split Services link/chevron opening 3-zone descriptor panel | Right track (`Book a Consultation →`, `44px` height) |
| **Compact Laptop / Tablet Landscape (`1024px–1279px`)** | `80px` (`5rem`) | Balanced flex space-between (`flex justify-between`, `px-2` links) preventing right-track CTA overflow into `About` (`H-02` fix) | Same 6 links + full 3-zone Services descriptor panel (touch & click friendly via `40×44px` toggle button) | Right side (`Book a Consultation →`, `~125px` clear horizontal headroom at `1024px`) |
| **Tablet Portrait (`768px–1023px`)** | `72px` (`4.5rem`) | Compact light bar: Black wordmark (`36px` tall) left · Black `Menu` trigger (`≥ 44×44px`) right | Full-screen light (`#FFFFFF`) editorial sheet (`01`–`06`) with spacious `text-h2` Pure Black Belleza labels & expandable disclosures | Pinned Off-White bottom bar inside overlay (`Book a Consultation`, full-width `48px` Pure Black CTA) |
| **Standard Mobile (`390px–767px`)** | `72px` (`4.5rem`) | Compact light bar: Black wordmark (`32px–36px` tall) left · `Menu` trigger right (`desktop` CTA isolated in `<div className="hidden lg:block">` — zero overflow) | Full-screen light editorial sheet (`h-dvh`) with `text-h3`–`text-h2` Belleza rows | Pinned Off-White bottom bar + `outreach@bendingwaters.africa` + `env(safe-area-inset-bottom)` |
| **Small Mobile (`360px–389px`)** | `72px` (`4.5rem`) | `16px` fluid page gutters (`px-gutter`); `93px` logo + `102px` Menu trigger = `195px` inside `328px` content area (`133px` clear whitespace) | Wrapping-safe Belleza labels (`text-balance`, zero truncation) + monochromatic `Priority Vertical` badge wrapping gracefully onto second line | Full-width `48px` Pure Black primary CTA + stacked email/location row |

---

## 2. Mobile Overlay Viewport Height & Internal Scrolling

- Uses `h-screen supports-[height:100dvh]:h-dvh` (`100dvh` with `100vh` fallback) so dynamic mobile browser URL bars on iOS Safari and Android Chrome never obscure the pinned bottom CTA bar.
- Structured as a 3-band flex column:
  1. `shrink-0 h-header` top bar (Logo + `Close`),
  2. `min-h-0 flex-1 overflow-y-auto overscroll-contain` scrollable directory (`01`–`06` + expanded sub-groups),
  3. `shrink-0` pinned bottom conversion bar with `pb-[max(1rem,env(safe-area-inset-bottom))]` safe-area clearance.
- Background page scroll remains locked via `useScrollLock` while the directory scrolls freely on short or landscape mobile viewports.

---

## 3. Responsive Resize Continuity (`1024px` Boundary)

An event-driven `window.matchMedia("(min-width: 1024px)")` `"change"` listener in `SiteHeaderInner` keeps state deterministic whenever the viewport resizes across `1024px`:
- **Mobile/Tablet → Desktop (`≥ 1024px`) while overlay is open**: Blurs focus inside the closing sheet, closes `NavigationMenu`, releases `useScrollLock`, and restores exact prior `scrollY`.
- **Desktop → Tablet/Mobile (`< 1024px`) while Services panel is open**: Clears pending hover timers, blurs focus inside the closing panel, and closes `ServicesDropdown`.

---

## 4. Light-Only Header Presentation (`DEC-025`, `2026-12-31`)

- **Permanent Light-Only Composition**: Obsolete `[data-nav-theme]` dark/light header context switching and dark navigation overlays were removed under `DEC-025`.
- **Zero Glassmorphism**: Uses a transparent surface strictly at top-of-page (`scrollY ≤ 16px`, over `#FFFFFF`) and a crisp solid Pure White (`#FFFFFF`) surface with a `1px` Light Grey (`#E5E5E5`) bottom border once scrolled or when `ServicesDropdown` is open.
- **Monochromatic Contrast Verification**:
  - **Header Bar**: Verified Pure Black wordmark (`public/logo_black.png`) + Pure Black `#000000` / Dark Grey `#525252` links (`7.81:1`–`21:1` AAA) + Pure Black `#000000` `:focus-visible` (`21:1`) + Pure Black CTA with Pure White text (`21:1` AAA, `#262626` hover `15.13:1` AAA).
  - **Real Estate Spotlight Card inside `ServicesDropdown`**: Framed Off-White (`#F5F5F5`) inset with `#737373` border shifting to `#000000` on hover/active, Pure Black Belleza title (`19.26:1` AAA), and Dark Grey `#525252` description (`7.17:1` AAA).
