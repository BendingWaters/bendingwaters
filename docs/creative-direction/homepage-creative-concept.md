# Homepage & Hero Creative Concept — Bending Waters Africa *(Amended `2026-12-31`)*

- **Phase**: Phase 06 — Creative Direction and Art Direction (Amended `2026-12-31` under **`DEC-025`**)
- **Approval Date**: `2026-12-30` *(Hero Background & Surface Polarity Amended **`2026-12-31`**, `DEC-025`)*
- **Governance Status**: **APPROVED LIGHT-ONLY MONOCHROMATIC HERO & HOMEPAGE CONCEPT (`DEC-001`, `DEC-025`)** — Authoritative references: [approved-creative-direction.md](approved-creative-direction.md) & [approved-architecture.md](../architecture/approved-architecture.md). Final approved eight-section homepage sequence is preserved in [homepage-blueprint.md](../architecture/homepage-blueprint.md).
- **Superseded Historical Records Preserved**: Both the earlier Phase 06 Alabaster draft (`Hero Concept A`) AND the `2026-12-30` **Deep Black (`#0A0A0A`) Hero / Orange `#FF5722` UI accent** direction (`DEC-005`) are **explicitly superseded** by the `2026-12-31` **Light-Only Monochromatic Amendment (`DEC-025`)**. Do **not** implement the production hero prior to Phase 11; this document records the revised hero direction for Phase 11.

---

## 1. Revised Approved Hero Direction (`2026-12-31`, `DEC-025`) — *Bending Spoons Visual Composition + WAAW Design Motion on White `#FFFFFF`*

The hero intentionally combines **two assigned references** cleanly inside the newly approved light-only monochromatic palette:
- **Visual Composition, Scale & First-Screen Positioning → Bending Spoons** *(adapted to White `#FFFFFF` monochromatic framing)*
- **Motion Choreography & Interactive Polish → WAAW Design**
- **Website Interface Theme & Palette → Light-Only Monochromatic (`#FFFFFF` White primary hero canvas, `#F5F5F5` Off White, `#E5E5E5` Light Grey, `#525252` Dark Grey, `#171717` Near Black, `#000000` Pure Black primary accent — zero orange UI tokens, zero dark hero backgrounds)**
- **Typography → Fixed Belleza (`400`), Montserrat (`500–700`), Inter (`400–600`)**

### Core Revised Hero Specification (Recorded for Phase 11)
- **Visual Composition (Bending Spoons Authority on Pure White `#FFFFFF`)**:
  - Expansive, uncluttered first-screen corporate framing built on **Pure White (`#FFFFFF`)** negative space with intentional architectural whitespace.
  - Single unmistakable monumental **Belleza `<h1>`** thesis in **Pure Black (`#000000`, `21:1` AAA)** with disciplined **Montserrat** emphasis where appropriate (hierarchy through font contrast, scale, and weight — never coloured accents).
  - Beneath the core statement: concise **Inter** value proposition (`≤ 52ch`) in **Dark Grey (`#525252`, `7.81:1` AAA)** / **Near Black (`#171717`, `17.93:1` AAA)**, decisive monochromatic CTA pair (**Pure Black `#000000` primary button with Pure White `#FFFFFF` text `21:1` AAA** shifting to `#262626` on hover + crisp **White/Transparent secondary button with Pure Black `#000000` text & border**), and strong authentic Bending Waters Africa photographic composition (selectively monochrome only where it strengthens art direction, never destroying colour-dependent brand/case evidence). **Zero heavy autoplay hero video** and zero unverified stats/SSR `0` counters.
- **Typography Application**:
  - Kicker (`Montserrat 600`, uppercase tracked, Pure Black `#000000` / Dark Grey `#525252` with crisp `1px`/`2px` Black geometric bar): `STRATEGIC GROWTH INFRASTRUCTURE · LAGOS & AFRICA`
  - Monumental `<h1>` (`Belleza 400`, visible SSR `opacity: 1`, Pure Black `#000000` with optional Montserrat `<HeadingEmphasis>`):  
    `We build strategic growth infrastructure for real business outcomes.` *[Verified Positioning]*
  - Supporting copy (`Inter 400`, Dark Grey `#525252`, `7.81:1` AAA contrast on `#FFFFFF`).
- **Motion & Interaction (WAAW Design)**:
  - **Mandatory SEO Override**: Bending Waters' `<h1>` and LCP visual render **immediately visible at `opacity: 1` in SSR HTML** (`LCP ≤ 2.5s`).
  - WAAW-inspired subtle `"bwEditorial"` / `power3.out` settling choreography on secondary cues (Pure Black hairline datum draw, restrained `clip-path` image reveal on supporting photographic frame, crisp monochromatic hover/press feedback).
- **Navigation Relationship**: Light-only WAAW 3-track header rests cleanly across the top over `#FFFFFF` (transparent at `scrollY ≤ 16px`, verified Pure Black wordmark `public/logo_black.png`, Pure Black/Dark Grey links, Pure Black primary CTA pill) transitioning smoothly to solid `#FFFFFF` with a subtle `#E5E5E5` bottom divider on scroll. No dark/light header switching.
- **Responsive Adaptation (`1280×720` Laptop & `390px`/`360px` Mobile)**:
  - Protected by WAAW's `max-height: 760px` short-viewport guard so headline, value proposition, and primary CTA sit comfortably above the fold on 13-inch laptops.
  - On `390px`/`360px` mobile: tightens vertical padding (`auto` height, no trapped `100vh` void), scales Belleza smoothly (`~36px–42px`, `text-wrap: balance`), presents full-width `≥ 48px` primary Pure Black CTA immediately on first screen, and avoids horizontal overflow.

---

## 2. Conceptual Homepage Zones Aligned to the Approved Creative Direction Matrix

> **Approved Final Homepage Sequence (`2026-12-30`, Light-Only Surfaces Amended `2026-12-31` under `DEC-025`)**: The conceptual thematic zones below were consolidated into the approved **eight-section homepage sequence (`HP-01` through `HP-08` plus Global Header and Global Footer)** in [homepage-blueprint.md](../architecture/homepage-blueprint.md) and [approved-architecture.md](../architecture/approved-architecture.md). Under `DEC-025`, **all dark full-width sections, dark hero backgrounds, dark inset panels, and orange accents are superseded** by White (`#FFFFFF`) and Off-White (`#F5F5F5`) light-only monochromatic editorial surfaces with `#E5E5E5` dividers and Pure Black (`#000000`) typography/actions. (Historical `2026-12-30` dark/orange zone descriptions below are preserved solely as pre-amendment reference; see [homepage-blueprint.md](../architecture/homepage-blueprint.md) for active light-only surface assignments.)

| Thematic Zone | Assigned Reference | Approved Visual, Surface & Typographic Treatment | Motion & Business Role |
| --- | --- | --- | --- |
| **1. Header & Navigation** | **WAAW Design** | Floating 3-track bar (`1fr auto 1fr`), pure White/Black vector SVG wordmark switching via `data-nav-theme`, crawlable Services/Ecosystem dropdown spotlighting `/real-estate-marketing`, Brand Orange/Black primary CTA pill, numbered dark mobile sheet (`01`–`06`). | Level 1 CSS transitions (`250ms`); crawlable internal authority across all hubs. |
| **2. Hero Section** | **Bending Spoons** *(Visual)* + **WAAW Design** *(Motion)* | Monumental uncluttered **Black (`#000000`/`#0A0A0A`)** corporate opening, huge **Belleza `<h1>`** in pure White + Brand Orange `#FF5722` emphasis, concise `Inter` positioning, Black-on-Orange primary CTA (`6.64:1`), authentic visual framing. | WAAW-refined secondary entrance (`opacity: 1` SSR LCP); instant executive conviction. |
| **3. Brand Introduction & Credibility** | **Bending Spoons** *(Credibility/Type)* + **WAAW** *(Layout)* | Crisp transition to pure **White (`#FFFFFF`)** editorial spread (`4:8` asymmetric split); clean `1px` `#E5E5E5` dividers; verified African client logo strip (once cleared — zero NP Digital logos!). | Level 2 calm prose settle; establishes verified Nigerian/African trust immediately. |
| **4. Brand Philosophy / Manifesto** | **Bending Spoons** *(Typography)* + **WAAW** *(Layout)* | Clean **Soft Neutral (`#F5F5F5`)** WAAW inset panel framing *"Raising zebras, not unicorns. Bending what's possible, without breaking what matters."* + verified 3-stage arc (*01 Foundation → 02 Process → 03 Flight*). | Level 2 Brand Orange hairline SVG connector draw (`pathLength="1"`). |
| **5. Business Ecosystem (5 Units)** | **Bending Spoons adapted with WAAW Layout** *(Supporting Rec.)* | Framed **Dark Charcoal (`#0A0A0A`/`#141414`)** inset panel: Bending Spoons parent thesis + interactive `5:7` asymmetric ledger (`01 BW Marketing Collective` through `05 BW Ventures`) with White **Belleza** names & Brand Orange **Montserrat** indices. | **Level 3 Signature Motion**: Interactive Brand Orange geometric SVG connector + `clip-path` plate unveil on hover/focus/click. |
| **6. Services / Capabilities** | **WAAW Design** *(Layout)* + **Bending Spoons** *(Graphics)* | Open **White (`#FFFFFF`)** hairline ledger rows (`01`–`06` — no boxed card walls!) with crisp monochrome/orange `1.5px` geometric icons + full-width dark custom-brief banner (`.svc-custom`). | Level 1–2 `pointerenter`+`focusin` icon micro-choreography; clarifies core B2B capabilities. |
| **7. Selected Work (Portfolio)** | **WAAW Design** | Framed **Dark (`#141414`)** or stark **White** alternating large-format monograph previews (`16:9` lead + `1.3:1` asymmetric pair) matting verified Nigerian case studies (`Ama-Zuma`, `Okpako`, `WaterHouse`, `OaksPlace`). | Level 2 `clip-path` curtain unveils + `1.035` velvet hover/focus zoom. |
| **8. Real Estate Marketing Spotlight** | **WAAW Design** | High-contrast **Black (`#000000`)** inset highlight panel with Brand Orange (`#FF5722`) eyebrow (`STRATEGIC VERTICAL · REAL ESTATE`), monumental White `Belleza <h2>`, crisp contemporary Nigerian architectural plate, direct CTA to `/real-estate-marketing`. | Level 2 architectural curtain unveil; drives commercial authority & internal equity to `/real-estate-marketing`. |
| **9. Technology & Innovation (`BW Labs`)** | **Bending Spoons** *(Type/Graphics)* + **WAAW** *(Layout)* | Elevated **Charcoal (`#141414`)** or crisp **White** structured capability showcase using Bending Spoons' editorial display-name (`Belleza`) + `Montserrat` functional role + `Inter` impact grammar (strictly verified `BW Labs` scope). | Level 1–2 clean row stagger; zero fabricated dashboards. |
| **10. Insights (Editorial Blog Preview)** | **WAAW Design** | Crisp **White (`#FFFFFF`)** editorial magazine spread: `1.3:1` featured lead guide + hairline-divided archive entries with `#C43C0E` AA category kickers, `Belleza` headlines, and `16:9` photography. | Level 1 crisp hover underlines & subtle `1.03` thumbnail scale; feeds `/blog` SEO clusters. |
| **11. Final Call to Action** | **WAAW Design** + **Bending Spoons** | Stark **Black (`#000000`)** closing chapter with Brand Orange `#FF5722` kicker, monumental White `Belleza <h2>`, primary **Brand Orange button with Black text (`6.64:1`)** + verified WhatsApp option. | Level 2 calm heading settle; captures peak conviction. |
| **12. Global Footer** | **Bending Spoons** *(Corporate Transparency)* + **WAAW** *(Clarity)* | **Black (`#0A0A0A`)** institutional footer: White SVG wordmark, Ikeja Lagos HQ, `outreach@bendingwaters.africa`, verified WhatsApp & active social URLs, structured Ecosystem/Services/Real Estate/Insights columns, valid Privacy/Terms/Cookies (`200 OK`). | Level 1 crisp underlines; zero `404` or `#` dead links. |
