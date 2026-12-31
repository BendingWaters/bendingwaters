# Navigation, Header & Footer Research

- **Research Date**: 2026-12-30
- **Primary Reference**: WAAW Design (`https://waaw.design/`)
- **Secondary Reference**: Bending Spoons (`https://bendingspoons.com/`)
- **Visual Evidence Status**: `Unverified (Chrome remote debugging unavailable)` — see [screenshots/README.md](screenshots/README.md). All DOM structures, ARIA labels, CSS grid rules, interactive data attributes, and link inventories below are **Verified observations** from live public HTML, CSS, and `site.js`.

---

## 1. Comparative Header & Navigation Analysis

### WAAW Design — Editorial 3-Track Header + Crawlable Mega-Dropdown + Numbered Mobile Sheet *(Primary Reference)*
- **Verified Desktop Structure (`site.css` & `/`)**:
  - **First DOM Element**: `<a href="#main">Skip to content</a>` — exemplary keyboard accessibility (and explicitly preserved by `smooth.js` so focus jumps natively without smooth-scroll interference).
  - **3-Column Layout**: `grid-template-columns: 1fr auto 1fr` — Brand wordmark left (`aria-label="WAAW Design, home"`), concise top-level navigation centred (`Works`, `Services` dropdown, `About`, `Careers`), single primary conversion pill right (`Let's talk` → `/contact`).
  - **Crawlable `Services` Dropdown (`data-drop-toggle`, `data-drop`)**: Rather than hiding commercial service URLs inside client-side JS arrays, WAAW renders real `<a href="...">` links directly in initial HTML with crisp 1-line capability descriptors:
    - `Brand sprints` — *Logo, visual identity, guidelines, launch assets* (`/branding-dubai`)
    - `Social Campaigns` — *Social creatives, AI video, AI imagery* (`/social-campaigns-dubai`)
    - `Web & Products` — *Web development, app development, revamp, UI/UX* (`/web-design-dubai`)
  - **Motion & Interaction**: Uses `@keyframes nav-in` on entrance and smooth opacity/transform transitions (`opacity 0.3s var(--ease-soft), transform 0.45s–0.55s var(--ease)`) on dropdown reveal.
- **Verified Mobile Navigation (`data-sheet`, `data-menu-toggle`, `data-menu-word`, `data-sheet-sub`)**:
  - Compact top bar (`Logo` + `Menu` toggle) opens an editorial full-screen numbered overlay sheet:
    - `01 Home`
    - `02 Works`
    - `03 Services` *(expandable sub-links: `Brand sprints`, `Social Campaigns`, `Web & Products`)*
    - `04 About`
    - `05 Careers`
    - `06 Contact`
  - Anchored at the bottom of the mobile sheet with direct action utilities: `hello@waaw.design` + `Book a call` pill.
- **Observed Interaction Sequence (Open → Navigate → Close, inferred from `site.js` events & `data-*` hooks)**:
  1. User clicks/activates `[data-menu-toggle]` → `[data-menu-word]` toggles label state, `[data-sheet]` enters via CSS transition (`clip-path`/`opacity`/`transform`), body scroll locks cleanly.
  2. Keyboard `keydown` (`Escape`) or link click closes the sheet cleanly (`focusin` / focus restoration handled in `site.js`).
  3. Clicking a same-page anchor waits for the phone menu closing handler before scrolling.

### Bending Spoons — Ultra-Minimal Corporate Header + Scroll-Adaptive Contrast *(Secondary Reference)*
- **Verified Desktop Structure (`/`)**:
  - Contains only **2 header links**: Brand mark (`/`) and `See careers` (`/careers`).
  - **Standout Technical Pattern**: Every homepage section declares `data-nav-theme="dark" | "light" | "green"`, enabling the fixed header to flip text/logo polarity smoothly as users scroll across dark `#000000`, white `#ffffff`, off-black `#141415`, and accent `#c7ff9f` bands.
- **Why Bending Spoons' Header Link Count Does NOT Fit Bending Waters Africa**:
  - Bending Spoons relies on branded traffic and talent recruitment, whereas Bending Waters Africa must drive **B2B commercial discovery, SEO internal link equity, multi-unit ecosystem clarity, and `/real-estate-marketing` lead generation**. Hiding Services, Work, Real Estate Marketing, and Insights from the top bar would severely undermine both UX and Phase 04 SEO internal-linking goals.

---

## 2. Footer Architecture Comparison

| Feature | WAAW Design (`/`) | Bending Spoons (`/`) | Existing Bending Waters Site (Phase 03 Audit) | Recommended Direction for Bending Waters Africa |
| --- | --- | --- | --- | --- |
| **Structure** | Clean 4-zone editorial layout: Direct Email (`Say hello` → `hello@waaw.design`), `Pages`, `Services`, `Studio` (Dubai + live local time) + Social/WhatsApp icons + `Privacy & Terms`. | Multi-column institutional matrix: `Company`, `Follow us`, segmented contact emails (`partnerships@`, `press@`), `Download media kit`, full corporate registration/HQ legal line, cookie preferences. | Listed all 5 business units + services + Ikeja Lagos address + `outreach@bendingwaters.africa`, but suffered **dead `#` social links (Twitter/LinkedIn) and `404` `/legal` links**. | Combine **WAAW's clean editorial hierarchy & WhatsApp/email accessibility** with **Bending Spoons' transparent corporate credibility** (Lagos HQ address, valid legal links, structured columns for Ecosystem, Services/Real Estate, Insights, Company). |
| **Direct Lead Channels** | Email + `Book a call` + direct WhatsApp (`wa.me/...`). | Segmented corporate emails (`partnerships@`, `press@`). | Email only (no verified WhatsApp link yet). | Display `outreach@bendingwaters.africa`, verified Lagos office address, and verified WhatsApp Business link (once confirmed by company). |
| **Legal & Trust Signals** | Plain-English `Privacy & Terms` (`200 OK`). | Full corporate entity disclosure + privacy/cookie preferences. | Broken `/legal` (`404`). | Ship real, approved Privacy Policy & Terms routes with zero dead links. |

---

## 3. Accessibility & SEO Navigation Guardrails

1. **First-Element Skip Link**: Always include a keyboard-visible `Skip to main content` link as the very first focusable element in `app/layout.tsx` (WAAW pattern).
2. **100% Crawlable Semantic Links**: Every top-level link and dropdown/mega-menu link must render as a real `<a href="...">` (`next/link`) in server-rendered HTML—never `onClick`-only `<button>` navigation or client-mounted link arrays.
3. **Accessible Dropdown & Sheet States**:
   - Use `aria-expanded`, `aria-controls`, `aria-haspopup` on dropdown/mobile menu triggers.
   - Support `Escape` to close, focus trapping inside full-screen mobile sheets, and returning focus to the menu button on close.
   - Ensure visible `:focus-visible` outlines with `≥ 3:1` contrast against both light and dark header themes.
4. **Reduced Motion**: Mobile sheet and dropdown reveals must degrade to instant visibility or crisp `< 150ms` opacity fade under `prefers-reduced-motion: reduce`.

---

## 4. Preliminary Navigation Opportunities for Bending Waters Africa *(Not Finalised Sitemap)*

*Final navigation taxonomy and IA belong to Phase 06 / Information Architecture. The research below confirms how WAAW's navigation model can comfortably accommodate every verified Bending Waters Africa priority without cluttering the header:*

- **Desktop 3-Track Header (`1fr auto 1fr`) with `data-nav-theme` Polarity Switching**:
  - **Left**: Clean vector Bending Waters Africa brand mark (switching light/dark cleanly across tonal panels).
  - **Centre (5–6 scannable items max)**:
    - **Capabilities / Services** *(crawlable structured dropdown inspired by WAAW's `Services` menu — featuring concise 1-line descriptions for Core Services AND a prominent highlighted entry for **Real Estate Marketing** `/real-estate-marketing`, ensuring sitewide internal link authority!)*
    - **Ecosystem** *(or grouped dropdown presenting the 5 verified business units—BW Marketing Collective, BW Media, BW Labs, BW Academy, BW Ventures—without fracturing top-level nav into 10 links)*
    - **Work** (`/work` — verified portfolio & case studies)
    - **Insights** (`/blog` — editorial blog & cluster hub)
    - **About** (`/about` — company story, Zebra philosophy, 3-stage framework)
  - **Right**: Single unmistakable high-contrast conversion CTA (e.g., `Start a Project` / `Let's Talk` → `/contact`).
- **Mobile Editorial Numbered Sheet (`01`–`06`)**:
  - Clean numbered rows inspired by WAAW's mobile sheet (`01 Home` through `06 Contact`) with an expandable Capabilities/Ecosystem group, prominent link to `/real-estate-marketing`, and pinned bottom bar holding `outreach@bendingwaters.africa` + verified WhatsApp / Consultation CTA.
- **Query-Param Brief Prefill Pattern (WAAW `/contact?service=...`)**:
  - Contextual CTAs on `/real-estate-marketing` or service pages can link to `/contact?service=real-estate-marketing`, pre-selecting the enquiry intent while preserving a clean, crawlable `/contact` canonical URL.
