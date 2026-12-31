# Navigation Accessibility — Bending Waters Africa

- **Phase**: Phase 10 — Production Navigation and Header Development
- **Target Standard**: **WCAG 2.2 AA** *(Static semantic, ARIA, contrast, focus-order, and reduced-motion architecture verified in code and compiled HTML; live screen-reader & browser keyboard testing remains pending Chrome remote debugging availability — see [navigation-verification.md](navigation-verification.md)).*

---

## 1. Semantic Landmarks & Native Controls

- **First-Element Skip Link**: `<a href="#main-content" className="skip-link">Skip to main content</a>` renders as the very first focusable element on every public route (`z-skip: 100`, Pure Black fill + Pure White ink `21:1` AAA on focus), jumping cleanly to `<main id="main-content" tabIndex={-1}>`.
- **Landmarks**:
  - Persistent `<header>` bar.
  - Desktop `<nav aria-label="Primary navigation">` with semantic `<ul>`/`<li>` list markup.
  - Mobile/tablet `<div role="dialog" aria-modal="true" aria-labelledby={headingId}>` containing `<nav aria-label="Mobile navigation">` with numbered `01`–`06` list items.
- **No Misapplied ARIA Menu Roles**: Uses native `<Link>` / `<a href>` for all navigation destinations and native `<button type="button">` strictly for state toggles (`MenuTrigger`, desktop Services chevron toggle, mobile sub-group disclosures). Never uses `role="menu"` or `role="menuitem"` on ordinary website navigation.
- **Accessible Brand Name**: Wordmark `<Link href="/" aria-label="Bending Waters Africa — Home">` marks inner `<img>` marks `alt="" aria-hidden="true"` so assistive technologies announce `"Bending Waters Africa — Home, link"` cleanly once (permanently fixing live site's `alt="lod"` defect).
- **Non-Colour Active Route Signalling**: Active routes set `aria-current="page"`, bold font contrast, AND a structural Pure Black indicator bar (bottom hairline on desktop, left vertical bar on descriptor rows & mobile directory items).

---

## 2. Keyboard Navigation & Natural Focus Order

### Desktop (`≥ 1024px`)
- **`Tab` / `Shift+Tab`**: Walks `Skip to main content` → Brand wordmark → `Services` link → `Open Services menu` toggle → *(when open)* all 10 inline Services/Stage/Real Estate links in natural DOM order (`C-02` fix, WCAG 2.4.3) → `Real Estate` → `Ecosystem` → `Work` → `Insights` → `About` → `Book a Consultation`.
- **Services Disclosure Keyboard Controls**:
  - `Enter` / `Space` on `Open Services menu` toggles the 3-zone descriptor panel.
  - `ArrowDown` on `Open Services menu` opens the panel and moves focus to its first link (`All Services`).
  - `Escape` anywhere while open closes the panel and returns focus directly to `Open Services menu`.
  - Tabbing past the final spotlight link naturally blurs out of the Services `<li>` and closes the panel.
- **Hover-vs-Click Safety**: Hovering `Services` on fine pointers opens smoothly (`0px` vertical gap via full-height `h-full` trigger wrapper); clicking the chevron while hover-opened pins the panel open rather than snapping it closed.

### Mobile & Tablet Modal Sheet (`< 1024px`)
- **Opening**: Saves `previouslyFocusedRef`, flips sheet `visibility: "visible"` synchronously before focus moves, and focuses the overlay's `Close` button (`mobileCloseRef`).
- **Focus Trap**: Intercepts `Tab` and `Shift+Tab` inside `mobileSheetRef`, cycling strictly across visible non-inert focusables (Logo, Close, `01`–`06` links, disclosure toggles, expanded sub-links, `Book a Consultation`, `outreach@bendingwaters.africa`).
- **Dismissal & Focus Restoration**:
  - `Escape` or `Close` button returns focus synchronously to the header's `Menu` trigger (`previouslyFocusedRef ?? mobileTriggerRef`) **before** `inert={true}` / `aria-hidden="true"` commits — eliminating Chromium's blocked-`aria-hidden` focus error.
  - Clicking a same-route link restores focus cleanly to `Menu`; clicking a cross-route link, backdrop, or resizing across `1024px` blurs panel focus synchronously before applying `inert`.
- **Zero Hidden Focusables**: Closed Services panel, closed mobile sheet, and collapsed mobile sub-groups all apply `inert` + `aria-hidden="true"` + `tabIndex={-1}` so hidden controls are never reachable by keyboard `Tab` while staying present in SSR HTML for search crawlers.

---

## 3. Touch Targets & Focus Visibility

- Every interactive control satisfies `≥ 44px` height (Logo link `min-h-11`, desktop links `min-h-11`, Services chevron `min-h-11 min-w-10`, `MenuTrigger` `min-h-11 min-w-11`, mobile accordion toggles `min-h-11 min-w-11` with `border-border-strong`, primary mobile CTA `min-h-12` = `48px`, email link `min-h-11`).
- Global `:focus-visible` (`2px solid #000000`, `3px` offset) delivers `21.00:1` AAA contrast on Pure White and `19.26:1` AAA contrast on Off White across header, Services dropdown, and light mobile sheet, plus Windows High Contrast `forced-colors` support.
- `html { scroll-padding-top: calc(var(--header-height) + 1.25rem); }` keeps keyboard-focused elements and anchor targets unobscured below the fixed bar.

---

## 4. Scroll Locking (`hooks/use-scroll-lock.ts`)

- Locks background scrolling strictly while the mobile modal sheet is open (`position: fixed; top: -scrollY; left: 0; right: 0; overflow: hidden`).
- Measures scrollbar gutter (`window.innerWidth - document.documentElement.clientWidth`) and applies matching `paddingRight` to `body` plus `--scrollbar-compensation` to both `<header>` and `NavigationMenu`, preventing horizontal jump on classic-scrollbar viewports (`M-05` fix).
- Synchronises `restoreScroll` inside `useLayoutEffect` (`H-03` fix) so:
  - Closing via `Close`, `Escape`, same-route tap, or desktop resize restores exact `scrollY` (`behavior: "instant"`).
  - Navigating to a different route or pressing browser Back/Forward unlocks body styles cleanly without overriding Next.js native scroll restoration.
  - Component unmount always runs a dedicated cleanup release so no scroll lock can ever persist.

---

## 5. Reduced-Motion Parity

- Dual-layer enforcement: Phase 08 CSS `@media (prefers-reduced-motion: reduce)` + Tailwind `motion-reduce:transition-none` + live `useMotionPreference()` (`useSyncExternalStore`) in `useNavigationMotion`.
- Under `prefers-reduced-motion: reduce`:
  - Curtain clip-path wipes, staggered upward row travels, and chevron/icon transitions are removed.
  - Opening and closing snap instantaneously between `progress(0)` and `progress(1)` with full focus trapping, focus restoration, and scroll-lock parity intact.
  - Live mid-session toggles (`reduce ↔ no-preference`) while a menu is open settle state cleanly without leaving any overlay stuck hidden or stuck `"opening"`.
