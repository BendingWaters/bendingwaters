# Navigation Overview — Bending Waters Africa

- **Phase**: Phase 10 — Production Navigation and Header Development *(Amended `2026-12-31` under **`DEC-025` — Light-Only Monochromatic Design System**)*
- **Status**: **Implemented, Amended to Light-Only Monochrome & Verified** *(see [navigation-verification.md](navigation-verification.md))*
- **Authoritative References**: [approved-creative-direction.md](../creative-direction/approved-creative-direction.md), [navigation-creative-direction.md](../creative-direction/navigation-creative-direction.md), [approved-architecture.md](../architecture/approved-architecture.md), [navigation-architecture.md](../architecture/navigation-architecture.md).

---

## 1. Navigation Objectives

The production global header and navigation system delivers a light-only, monochromatic, WAAW-inspired brand entry point for **Bending Waters Africa** while preserving:

1. **Light-Only Monochromatic Identity (`DEC-025`)**: Uses the verified Black Bending Waters Africa wordmark suited for light backgrounds (`public/logo_black.png` provisionally pending official black vector SVG under `DEC-009`), Pure White (`#FFFFFF`) header and mobile overlay canvas, Pure Black (`#000000`) typography, trigger, and primary CTA, Dark Grey (`#525252`) / Muted Grey (`#666666`) supporting metadata, Off White (`#F5F5F5`) spotlight/footer accents, and subtle `#E5E5E5` dividers. Obsolete dark navigation overlays, orange accents, and light/dark header context switching are retired.
2. **Approved Information Architecture**: Preserves the exact Phase 07 six-destination primary hierarchy, strict **Services × Growth Stage × Real Estate Marketing** intent separation, retained `/blog` canonical URL with public **`Insights`** label (`DEC-002`), and 1-click commercial discoverability for **`/real-estate-marketing`**.
3. **Editorial Restraint & Zero Clutter**: Clean fixed top header with zero glassmorphism (`backdrop-blur`), zero generic SaaS dropdown cards, zero announcement bars, and zero unverified claims or links (`DEC-010`, `DEC-020`, `DEC-022`).
4. **Accessibility & SEO Rigour**: 100% server-rendered crawlable Next.js `<Link>` destinations, first-element `Skip to main content`, WCAG 2.2 AA/AAA monochromatic contrast, natural keyboard focus order, modal focus trapping, CLS-free scroll locking, and full `prefers-reduced-motion` parity.

---

## 2. Approved Creative Direction & WAAW Reference Translation

Per the Approved Creative Direction Matrix (`2026-12-30`, amended `2026-12-31`), **WAAW Design (`https://waaw.design/`)** is the authoritative creative reference for **Monochromatic Visual Treatment**, **Navigation Visual Concept**, and **Motion Personality**:

| WAAW Reference Principle | Original Bending Waters Africa Translation |
| --- | --- |
| First-element `Skip to content` accessibility link | `<a href="#main-content" className="skip-link">` rendered first in DOM on all public routes (Pure Black bg, Pure White text `21:1` AAA). |
| Three-track editorial header (`1fr auto 1fr`) | Symmetrical `grid-header-3track` at `xl` (`≥ 1280px`) with graceful flex distribution at `1024px–1279px` so the logo, 6 links, and CTA never collide. |
| Crawlable structured `Services` dropdown with 1-line capability descriptors | Full-width Pure White (`#FFFFFF`) 3-zone editorial panel (`Core Capabilities`, `By Growth Stage`, and framed Off-White `#F5F5F5` **`Real Estate Marketing`** Priority Vertical spotlight) rendered in SSR HTML with inline WCAG 2.4.3 focus order. |
| Numbered full-screen mobile overlay (`01`–`06`) with expandable sub-links and pinned conversion footer | Full-viewport light (`#FFFFFF`, `h-dvh`) editorial sheet with greyscale Montserrat tabular indices (`01`–`06`), Pure Black **Belleza (`400`)** display labels, `#E5E5E5` dividers, CSS `grid-template-rows` expandable sub-groups, and pinned Off-White (`#F5F5F5`) `Book a Consultation` + `outreach@bendingwaters.africa` bar. |
| Refined deceleration physics (`cubic-bezier(0.2, 0.7, 0.1, 1)`) & universal reduced motion | Implemented natively via Phase 09 lean core GSAP (`lib/motion/gsap.ts`, `"bwEditorial"` `CustomEase`) reversible timelines and `useMotionPreference()`. |

---

## 3. Implemented Navigation Hierarchy

### Top-Level Primary Navigation (6 Destinations — Shared Single Source of Truth)

| Index | Desktop Label | Mobile Sheet Label | Canonical Destination | Secondary / Expandable Structure |
| :---: | --- | --- | --- | --- |
| `01` | **Services** | **Services** | `/services` | Desktop 3-zone light descriptor panel (Core Capabilities, Growth Stages, Off-White Real Estate Spotlight); Mobile expandable sub-links (`/services`, P2 services, `/smb`, `/startups`, `/enterprise`). |
| `02` | **Real Estate** | **Real Estate Marketing** *(Priority Vertical)* | `/real-estate-marketing` | Direct 1-click flagship commercial vertical + spotlight card in desktop `Services` panel. |
| `03` | **Ecosystem** | **Ecosystem** | `/ecosystem` | Mobile expandable sub-links (`/ecosystem`, `/ai` `BW Labs — AI & Data Intelligence`). |
| `04` | **Work** | **Selected Work** | `/work` | Direct 1-click portfolio archive link. |
| `05` | **Insights** | **Insights** | `/blog` | Retained `/blog` canonical URL (`DEC-002`); mobile expandable sub-links (`/blog` + 3 launch categories). |
| `06` | **About** | **About** | `/about` | Direct link (`/careers` omitted pending HR confirmation under `DEC-022`). |

### Primary Conversion CTA & Verified Contact

- **Header Primary CTA**: **`Book a Consultation`** → `/contact` — Pure Black (`#000000`) fill + Pure White (`#FFFFFF`) text (**`21.00:1` AAA**), softening to `#262626` (**`15.13:1` AAA**) on hover.
- **Mobile Sheet Pinned Direct Contact**: Verified email `outreach@bendingwaters.africa` (`mailto:`) + verified headquarters coordinate `Ikeja, Lagos · Nigeria`. Official WhatsApp Business link remains intentionally omitted via an optional typed slot until verified under `DEC-020`.

---

## 4. Header Composition & Positioning

- **Fixed Top Bar (`fixed inset-x-0 top-0 z-header h-header`)**: `72px` (`4.5rem`) on `< 1024px`, `80px` (`5rem`) on `≥ 1024px`.
- **Top-of-Page vs. Scrolled State**: Seamless transparent surface over the White (`#FFFFFF`) page background at `scrollY ≤ 16px`, transitioning smoothly (`240ms --ease-editorial`) to a crisp solid Pure White (`#FFFFFF`) bar with a subtle `1px` Light Grey (`#E5E5E5`) bottom divider upon scrolling or opening the Services panel. No light/dark polarity switching.
- **Anchor & Focus Clearance**: `html { scroll-padding-top: calc(var(--header-height) + 1.25rem); }` ensures anchor jumps and keyboard focus scrolling never tuck content behind the fixed bar.
