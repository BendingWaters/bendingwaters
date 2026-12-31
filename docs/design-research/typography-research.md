# Typography Research & Approved Font Translation

- **Research Date**: 2026-12-30
- **Fixed Approved Typography System** *(do NOT replace with reference fonts `General Sans`, `Instrument Sans`, `Instrument Serif`, or `Fragment Mono`)*:
  - `--font-display`: **Belleza** (`next/font/google`) — **Regular (`400`) only**; never artificially synthesise bold weights (`font-bold` / faux bold).
  - `--font-heading`: **Montserrat** (`next/font/google`) — secondary headings, uppercase kickers/eyebrows, numerical callouts, and selected typographic emphasis.
  - `--font-body`: **Inter** (`next/font/google`) — body copy, long-form blog articles, navigation, buttons, forms, captions, and UI metadata.
- **Implementation Status**: Research and translation blueprint only — **do not implement final typography scales or CSS tokens during Phase 05**.

---

## 1. Observed Reference Typography Principles

### From WAAW Design (Primary Reference)
- **Fluid Scale Continuity**: Replaces abrupt desktop/mobile jumps with continuous CSS `clamp()` ramps across all display tiers (`--t-display: 42px→64px`, `--t-h2: 32px→46px`, `--t-h3: 22px→28px`, `--t-lede: 18px→22px`).
- **Four-Tier Ink Hierarchy**: Creates editorial depth via contrast gradations (`--ink`, `--ink-2`, `--ink-3`, `--ink-4`) rather than loud colours or excessive font weights.
- **Kicker + Display Statement Pairing**: Combines a compact, information-dense kicker/eyebrow (carrying SEO/category precision) directly above a spacious, emotionally resonant display statement.
- **Long-Form Polish**: Sets `line-height: 1.55`, `text-wrap: pretty`, and `antialiased` rendering on body text (`17px` base) for effortless reading.
- **Minimal Font Preload Budget**: Preloads only 2 critical font files—proving editorial richness comes from scale, spacing, and contrast, not 5 competing font families (unlike Bending Waters' existing 12 font preloads).

### From Bending Spoons (Secondary Reference)
- **Editorial Serif / Geometric Sans Contrast**: Pairs a 400-weight high-character display face (`Instrument Serif` `400`, `42px`) for proper ecosystem names (`Pantheon`, `Minerva`, `Juno`) against a clean sans (`Instrument Sans`) for corporate explanations—proving a single-weight `400` expressive display font thrives in a corporate tech/growth context when supported by a crisp geometric sans!
- **Large Desktop Monumentality**: Uses generous scale ratios between body (`16–18px`) and hero/section headlines (`45px` mobile → `67px+` desktop) with tight `leading-none` / negative tracking on display sizes.
- **Zero-CLS Font Fallbacks**: Uses Next.js font metric overrides (`ascent-override`, `descent-override`, `size-adjust`)—which `next/font/google` generates automatically when we integrate Belleza, Montserrat, and Inter!

---

## 2. Role Translation Into Belleza, Montserrat & Inter

### A. Belleza (`--font-display`, Regular `400` Only)
Belleza is a refined, humanist sans-serif with subtle calligraphic contrast and flared stroke terminals—carrying unmistakable fashion-editorial and architectural warmth without feeling stiff or archaic.

- **Best Applications**:
  - Hero `<h1>` display statements (large fluid scale, e.g., conceptual range `44px`–`76px`, tight line-height `~1.02`–`1.08`, subtle negative tracking `-0.02em` to `-0.03em`).
  - Major `<h2>` section statements and editorial manifestos (e.g., *"Built for clarity. Engineered for African growth."*).
  - Case study monograph chapter titles (`cs-chapter-title` equivalent) and business-unit proper names (*Marketing Collective*, *Labs*, *Media*, *Academy*, *Ventures*—translating Bending Spoons' `Instrument Serif` `42px` unit-title grammar).
  - Large pull-quotes / verified client testimonials.
- **Strict Weight Guardrails**:
  - Always enforce `font-weight: 400` (`font-normal`) and `font-synthesis-weight: none;` on Belleza classes so browsers **never** faux-bold Belleza.
  - Because Belleza is `400`-weight only, give it **scale contrast and whitespace** rather than using it at small UI sizes (`< 24px`) where thin strokes lose contrast.

### B. Montserrat (`--font-heading`, Multi-Weight Geometric Sans — e.g., `500`, `600`, `700`)
Montserrat brings crisp geometric structure, wide authoritative proportions, and strong weight flexibility—acting as the structural counterpoint to Belleza's lyrical grace.

- **Best Applications**:
  - **Uppercase / Small-Caps Editorial Kickers & Section Labels** (`11px`–`13px`, `font-semibold`, wide tracking `+0.10em` to `+0.16em`, e.g., `01 / ECOSYSTEM`, `REAL ESTATE MARKETING — NIGERIA`).
  - **Secondary Subheadings (`<h3>`, Card Titles, FAQ Questions, Service Pillar Titles)** where crisp `500`/`600` weight creates clear scannability without diluting Belleza's display impact.
  - **Selected Emphasis Words Within Mixed-Font Headlines** (see Section 3 below).
  - **Verified Proof Metrics & Index Numerals** (`01`–`05`, `10+`, `48h`) using `tabular-nums` for architectural alignment.

### C. Inter (`--font-body`, Multi-Weight UI & Editorial Sans — e.g., `400`, `500`, `600`)
Inter is engineered specifically for screen legibility across dense interfaces and extended editorial reading.

- **Best Applications**:
  - All body paragraphs, service explanations, case study narratives, and **100% of long-form `/blog/*` prose** (`16px`–`18px`, `line-height: 1.6`–`1.7`, measure capped at `62ch`–`70ch`, `text-wrap: pretty`).
  - Primary navigation links, dropdown descriptors, buttons, badges/chips, form labels, inputs, breadcrumbs, metadata (`April 17, 2026 · 6 min read`), and footer links.

---

## 3. Mixed-Font Editorial Headline Opportunities

Translating WAAW Design's expressive editorial statements and Bending Spoons' typographic discipline into our 3-font system yields **three high-craft headline compositions** (to refine in Phase 06):

1. **Kicker + Monumental Belleza Statement** *(WAAW Service Pillar & Hero Pattern)*:
   - Compact `Montserrat` `600` tracked eyebrow (`REAL ESTATE MARKETING AGENCY · LAGOS & NIGERIA`) directly above a generous `Belleza` `400` `<h1>` statement—satisfying commercial SEO clarity and editorial stature simultaneously.
2. **Belleza Display + Montserrat Structural Accent Phrase** *(Controlled Mixed-Font Contrast)*:
   - Primary clause in `Belleza` `400` paired with a disciplined geometric emphasis term or secondary line in `Montserrat` `500`/`600` (used sparingly on flagship hero/manifesto statements—never mixing fonts chaotically inside every sentence).
3. **Asymmetric Index + Belleza Chapter Heading + Inter Narrative** *(WAAW `56px + 5fr/9fr` Editorial Spread)*:
   - `Montserrat` `600` tabular index (`01`) + `Belleza` `400` chapter title on the left column, paired with calm `Inter` `400` copy (`--ink-2` muted tone) on the right column.

---

## 4. Responsive & Motion-Related Typography Considerations

- **Responsive Scaling**:
  - Use fluid CSS `clamp()` ramps so Belleza `<h1>`/`<h2>` headlines scale smoothly from `360px` mobile to `1920px` desktop without orphaned single-word wraps (`text-wrap: balance` on headings, `text-wrap: pretty` on Inter paragraphs).
  - On narrow viewports (`360px`–`390px`), constrain Belleza display size carefully (`~36px`–`42px` floor) so multi-word headlines like *"Real Estate Marketing Agency in Nigeria"* never overflow horizontally or push primary CTAs far below the fold.
- **Motion & SEO Compatibility**:
  - Prefer **line-masked clip-path or `overflow-hidden` vertical translate reveals** (`yPercent: 100 → 0` via GSAP) over per-character DOM splitting on long headlines—protecting Belleza's kerning/ligatures, screen-reader announcement flow, and DOM node count.
  - If `SplitText` is ever evaluated in a later phase, verify package license/availability first, apply strictly to short decorative/display lines inside `useGSAP()`, keep accessible `aria-label` intact, revert on unmount, and never block initial `<h1>` LCP paint behind `opacity: 0` in SSR HTML.
  - Keep `next/font/google` weight subsets minimal (`Belleza`: `["400"]`; `Montserrat`: `["500", "600", "700"]`; `Inter`: `["400", "500", "600"]`) so total font payload stays ultra-fast on Nigerian mobile networks.
