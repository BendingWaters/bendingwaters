# Typography Art Direction — Bending Waters Africa *(Approved Direction)*

- **Phase**: Phase 06 — Creative Direction and Art Direction (Final Approval Update)
- **Approval Date**: `2026-12-30`
- **Governance Status**: **APPROVED TYPOGRAPHY SYSTEM & BENDING SPOONS TYPOGRAPHIC TREATMENT** — Authoritative reference: [approved-creative-direction.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/creative-direction/approved-creative-direction.md). *(Final numerical typography scale tokens and Tailwind CSS implementation belong to Phase 08.)*
- **Approved Reference for Typographic Treatment**: **Bending Spoons** (`https://bendingspoons.com/`) — translated strictly into Bending Waters Africa's fixed three-font stack. Do **not** adopt Bending Spoons' font families (`Instrument Sans`, `Instrument Serif`, `Fragment Mono`) or introduce any additional font families.

---

## 1. Fixed Approved Font Families (`next/font/google` — Unchanged)

| CSS Token (Phase 08) | Font Family | Approved Weights | Authoritative Role |
| --- | --- | --- | --- |
| `--font-display` | **Belleza** | **`400` Regular ONLY** *(Never synthesise faux bold!)* | Primary display typography: Hero headlines, major headings, editorial statements, section titles, portfolio headlines, real estate marketing headlines, blog article titles, and proper business-unit / capability names. |
| `--font-heading` | **Montserrat** | `500` Medium, `600` SemiBold, `700` Bold *(lean subset)* | Secondary headings (`<h3>`/`<h4>`), selected words or phrases requiring strong contrast/emphasis, supporting editorial statements, uppercase section labels, and verified numeric highlights. |
| `--font-body` | **Inter** | `400` Regular, `500` Medium, `600` SemiBold *(lean subset)* | Body paragraphs, navigation, buttons, forms, captions, long-form `/blog` content, metadata, and interface elements. |

---

## 2. Bending Spoons Typographic Treatment Principles Translated Into Our Stack

Phase 05 verified Bending Spoons' compiled typography architecture (`0yz38f5qgkekq.css` and live `/` & `/careers`), revealing why its typography commands instant executive authority—and how those exact principles translate cleanly into **Belleza**, **Montserrat**, and **Inter**:

| Verified Bending Spoons Principle | Translation Into Bending Waters Africa (`Belleza` · `Montserrat` · `Inter`) | SEO & Accessibility Guardrail *(Mandatory Overrides)* |
| --- | --- | --- |
| **1. Monumental Display-to-Body Scale Contrast** (`text-36` mobile → `text-67+` desktop against `16–18px` body) | Give **Belleza (`400`)** commanding scale authority on heroes and section headers (`~2.5rem → ~4.5rem+` conceptual range), tight leading (`~1.02–1.08`), and gentle negative tracking (`-0.02em` to `-0.03em`) so its flared humanist strokes dominate cleanly without needing artificial bold weight. | Use `rem`-inclusive fluid scales in Phase 08 so 200% browser zoom (WCAG 1.4.4) scales predictably; guard `360px` Android screens against overflow. |
| **2. Single-Weight Editorial Display (`Instrument Serif 400`) Paired With Crisp Geometric Sans** | Directly mirrored by **Belleza (`400`)** paired with **Montserrat (`500`–`700`)** and **Inter (`400`–`600`)**. Use Belleza for proper business-unit names (*BW Marketing Collective, BW Media, BW Labs, BW Academy, BW Ventures*) and headline theses; use Montserrat for crisp functional roles and structural contrast. | Always set `font-weight: 400` and `font-synthesis-weight: none` on Belleza; keep Belleza `≥ 24px` (`≥ 28px` on Black backgrounds) so delicate strokes stay razor-sharp. |
| **3. Disciplined Alignment & Intentional Short Line Breaks** | Combine Bending Spoons' bold, sculpted short-line centred compositions on Hero & major corporate manifesto anchors with crisp left-aligned WAAW editorial columns on asymmetric spreads, services, `/real-estate-marketing`, and `/blog`. Use `text-wrap: balance` on headlines so lines never end in weak single-word orphans. | Keep body paragraphs strictly left-aligned (`60ch–70ch` max measure, `text-wrap: pretty`) for peak reading speed. |
| **4. Generous Whitespace Framing Typography** | Give major Belleza headings wide vertical breathing room before and after—treating open **White (`#FFFFFF`)** and **Black (`#000000`/`#0A0A0A`)** space as active typographic framing rather than crowding headlines against borders or cards. | Preserve first-screen hero visibility on `1280×720` laptops (WAAW short-viewport guard). |
| **5. High-Contrast Black, White & Intentional Brand Orange Emphasis** | Primary display in stark **White (`#FFFFFF`) on Black** or **Black (`#000000`) on White** (`21:1` contrast), using **Brand Orange (`#FF5722`)** selectively on dark canvases (`6.64:1` AA) or large display accents (`≥ 24px` on White, `3.16:1` AA Large) and **Functional Deep Orange (`#C43C0E`, `5.25:1`)** for small `< 18px` labels/links on White. | **Explicitly REJECT Bending Spoons' SSR `opacity-0` `<h1>`, `class="hidden"` `<h3>`, and `H2 → H5` heading skip.** Every `<h1>`–`<h4>` renders visibly at `opacity: 1` in sequential order. |
| **6. Clear Typography-to-Imagery Spatial Separation** | Keep monumental headlines cleanly framed above or beside photography (Bending Spoons clarity) rather than burying dense multi-line text directly over chaotic photographs; whenever display type sits over atmospheric dark imagery, enforce a calibrated dark scrim guaranteeing `≥ 4.5:1` contrast. | `next/font/google` automatic metric fallbacks (`ascent-override`, `size-adjust`) eliminate font-swap CLS just like Bending Spoons' Next.js setup. |

---

## 3. Selective Mixed-Font Contrast Rules (`Belleza` + `Montserrat`)

1. **Apply Selectively, Never on Every Heading**: Reserve inline **Belleza + Montserrat** emphasis strictly for 2–3 high-impact moments per page (e.g., Hero statement, Corporate Manifesto, or Flagship Pillar thesis). Standard headings stay pure Belleza (`400`) anchored by clean Montserrat kickers or subheadings.
2. **Optical Height Calibration**: Because Montserrat's x-height and geometric stroke density exceed Belleza's at identical pixel sizes, calibrate inline Montserrat emphasis words slightly smaller optically (`~10%–14%`) or use tracked uppercase structural labels so the typographic rhythm looks intentionally typeset.

---

## 4. Representative Typography Compositions (Orange, Black & White System)

*Verified Bending Waters copy marked **[Verified Copy]**; conceptual placeholder copy illustrating typographic structure before Phase 07/copywriting approval marked **[Temporary Concept Copy]**.*

### 4.1 Homepage Hero *(Bending Spoons Composition + Belleza/Montserrat/Inter)*
- **Canvas**: Deep Black (`#000000` / `#0A0A0A`) *(or crisp White `#FFFFFF` — polarity to confirm)*.
- **Kicker (`Montserrat 600`, uppercase tracked, Brand Orange `#FF5722` on Black `6.64:1`)**:  
  `STRATEGIC GROWTH INFRASTRUCTURE · LAGOS & AFRICA` *[Adapted from Verified Copy]*
- **Monumental `<h1>` (`Belleza 400`, Display Hero scale, tight leading `~1.03`, crisp White `#FFFFFF`, sculptural 2–3 line break)**:  
  `We build strategic growth`  
  `infrastructure for real`  
  `business outcomes.` *[Verified Copy — optional Brand Orange `#FF5722` emphasis on "real business outcomes."]*
- **Supporting Statement (`Inter 400`, Lede scale, `52ch` max-width, Light Silver `#D4D4D4`)**:  
  `Five integrated units accelerating resilient African founders, enterprises, and property developers into consistent revenue.` *[Adapted from Verified Copy]*

### 4.2 Brand Manifesto
- **Kicker (`Montserrat 600`, uppercase tracked, Functional Deep Orange `#C43C0E` on White `5.25:1`)**: `OUR THESIS`
- **Primary Statement (`Belleza 400`, Monumental scale, Black `#000000`)**:  
  `Raising zebras, not unicorns.` *[Verified Copy]*
- **Supporting Clause (`Montserrat 500`, clean structural contrast, Neutral Charcoal `#525252`)**:  
  `Bending what's possible, without breaking what matters.` *[Verified Copy]*

### 4.3 Standard Section Heading (WAAW Asymmetric Spread + Bending Spoons Type Clarity)
- **Index Marker (`Montserrat 600`, tabular numeral, Functional Deep Orange `#C43C0E` on White / `#FF5722` on Black)**: `02`
- **Section `<h2>` (`Belleza 400`, Section Display scale, Black `#000000`)**:  
  `The Process: Building systems that turn attention into consistent revenue.` *[Adapted from Verified Copy]*
- **Body Column (`Inter 400`, `58ch`, Neutral Charcoal `#525252`)**.

### 4.4 Business Unit Heading *(Bending Spoons Proper-Noun Grammar on Dark `#141414`)*
- **Role Eyebrow (`Montserrat 600`, uppercase tracked, Brand Orange `#FF5722`, `5.82:1`)**: `03 / AI & DATA INTELLIGENCE`
- **Unit Name `<h3>` (`Belleza 400`, Sub-Display scale, Pure White `#FFFFFF`)**: `BW Labs` *[Verified Unit Name]*
- **Functional Subtitle (`Montserrat 500`, Pure White `#FFFFFF`)**: `Audience intelligence, analytics & automation.` *[Temporary Concept Copy — pending active tool verification]*
- **Description (`Inter 400`, Light Silver `#D4D4D4`)**: 1–2 concise verified impact sentences.

### 4.5 Portfolio / Case Study Headline (`/work/[slug]`)
- **Sector Kicker (`Montserrat 600`, Functional Deep Orange `#C43C0E` on White)**: `OIL & GAS · BRAND REFRESH & WEB INFRASTRUCTURE`
- **Project `<h1>` (`Belleza 400`, Hero Display scale, Black `#000000`)**:  
  `Ama-Zuma Group: Unifying a multi-subsidiary energy enterprise for modern executive trust.` *[Temporary Concept Copy grounded in verified Ama-Zuma project]*

### 4.6 Real Estate Marketing Pillar Headline (`/real-estate-marketing`)
- **Disambiguation Eyebrow (`Montserrat 600`, Functional Deep Orange `#C43C0E` on White / `#FF5722` on Black)**:  
  `B2B REAL ESTATE MARKETING AGENCY · LAGOS, NIGERIA & AFRICA`
- **Pillar `<h1>` (`Belleza 400`, Hero Display scale, visible SSR `opacity: 1`)**:  
  `Real Estate Marketing Agency in Nigeria Built for Qualified Property Demand.` *[Phase 04 Recommended H1]*

### 4.7 Blog Article Heading (`/blog/[slug]`)
- **Category + Metadata (`Montserrat 600` `#C43C0E` + `Inter 500` `#6B6B6B`)**:  
  `REAL ESTATE MARKETING  ·  8 min read  ·  Updated Dec 2026`
- **Article `<h1>` (`Belleza 400`, Black `#000000` on crisp White `#FFFFFF`)**:  
  `How to Generate Qualified Real Estate Leads in Nigeria Beyond Cheap Ad Clicks` *[Phase 04 Proposed Title]*
- **Prose Hierarchy**: `Belleza 400` `<h2>` → `Montserrat 600` `<h3>` → `Inter 400` (`17px–18px`, `1.7` line-height, `65–70ch` max-width).

### 4.8 Closing Call-to-Action Heading
- **Kicker (`Montserrat 600`, Brand Orange `#FF5722` on Black `#0A0A0A`)**: `START A CONVERSATION`
- **Display `<h2>` (`Belleza 400`, Pure White `#FFFFFF`)**: `Ready to build growth infrastructure that endures?` *[Temporary Concept Copy]*
- **Primary Button (`Inter 600`, Black `#000000` text on Brand Orange `#FF5722` pill — `6.64:1` PASS AA)**: `Book a Growth Consultation`

---

## 5. Preliminary Conceptual Typography Hierarchy *(Final Numerical Scale Locked in Phase 08)*

| Tier | Font | Weight | Conceptual Scale *(Mobile → Desktop)* | Line Height | Tracking | Guardrail |
| --- | --- | :---: | --- | :---: | :---: | --- |
| **Display Hero (`H1` Flagship)** | **Belleza** | `400` | `~2.4rem → ~4.5rem+` *(38px → 72px+)* | `1.02–1.08` | `-0.025em` | Visible SSR `opacity: 1`; `text-wrap: balance`; guard `360px` wrap |
| **Display Section (`H2` Major)** | **Belleza** | `400` | `~1.9rem → ~3.4rem` *(30px → 54px)* | `1.08–1.14` | `-0.02em` | Bending Spoons scale contrast + wide margins |
| **Editorial Sub-Display (Unit / Chapter / Blog H2)** | **Belleza** | `400` | `~1.55rem → ~2.35rem` *(25px → 38px)* | `1.14–1.22` | `-0.015em` | Stay `≥ 24px` (`≥ 28px` on Black) |
| **Structural Subheading (`H3` / FAQ / Card Title)** | **Montserrat** | `600` | `~1.125rem → ~1.375rem` *(18px → 22px)* | `1.28–1.35` | `-0.01em` | Crisp weight hierarchy |
| **Minor Heading (`H4`)** | **Montserrat** | `600` | `~0.95rem → ~1.0625rem` *(15px → 17px)* | `1.35–1.40` | `0em` | Sequential heading order |
| **Kicker / Label / Index** | **Montserrat** | `600` | `~0.6875rem → ~0.75rem` *(11px → 12px)* | `1.30` | `+0.12em`–`+0.16em` | Uppercase, `tabular-nums` |
| **Editorial Lede** | **Inter** | `400` | `~1.125rem → ~1.3125rem` *(18px → 21px)* | `1.50–1.55` | `-0.005em` | `46ch–56ch` max-width |
| **Body & Blog Prose** | **Inter** | `400` | `~1.0rem → ~1.125rem` *(16px → 18px)* | `1.60–1.75` | `0em` | Strict `60ch–70ch` max-width; `text-wrap: pretty` |
| **UI Controls (Nav, Buttons, Forms)** | **Inter** | `500`–`600` | `~0.875rem → ~0.9375rem` *(14px → 15px)* | `1.25` | `0em` | Sentence case; ≥ 44px tap targets |
| **Captions & Metadata** | **Inter** | `400`–`500` | `~0.75rem → ~0.8125rem` *(12px → 13px)* | `1.45` | `+0.01em` | `#6B6B6B` (light) / `#A3A3A3` (dark) AA verified |
