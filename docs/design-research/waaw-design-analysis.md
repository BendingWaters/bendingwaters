# WAAW Design — Deep Visual, Creative & Motion Analysis (Primary Reference)

- **Reference Role**: **Primary Design Reference** (dominant creative, visual, art direction, editorial composition, typography treatment, interactive motion, and experiential benchmark).
- **Source URL**: `https://waaw.design/`
- **Pages Inspected (`200 OK`)**: `/` (785 words), `/work` (287 words, 21 imgs, 1 vid), `/branding-dubai` (969 words), `/social-campaigns-dubai` (822 words, 28 vids), `/web-design-dubai` (1,184 words), `/about` (536 words), `/careers` (1,110 words), `/contact` (176 words, supports `?service=` query prefill), `/privacy-terms` (500 words), and 3 full case studies: `/work/roots-by-hanan-case-study` (29 imgs), `/work/southtip-case-study` (34 imgs), `/work/baseline-case-study` (24 imgs).
- **Research Date**: 2026-12-30
- **Evidence Basis**: Verified directly from public HTML, `site.css` (`226,969` B, 304 CSS variables, 71 `clamp()` declarations, 50 `@keyframes`, 19 `@media` queries, 25 `prefers-reduced-motion` blocks), and 6 modular JS files (`site.js`, `smooth.js`, `goo.js`, `glass-motion.js`, `landscape.js`, `illo.js`). **Live rendered pixels, live motion frame-rate feel, and screenshots are marked `Unverified (Chrome remote debugging unavailable)`.**

---

## 1. Visual Identity & First Impression

### Verified Structural & Copy Signals
- **Voice & Positioning**: Confident, unhurried, anti-jargon creative studio craft (*"We build brands from strategy to launch"*, *"Your brand speaks, before you do."*, *"See it yourself. What we made, and why."*, *"Taste comes first. AI is a tool, not the designer."*).
- **Perceived Quality Drivers**:
  1. **Editorial Calm Over Corporate Clutter**: Defaults to a crisp, high-craft warm light canvas (`#ffffff` + `#f5f4f1` stone + `#0b0b0b` ink) punctuated by deliberate dark architectural inset panels (`#121212` `.panel--dark`) and tactile micro-details (frosted grain overlays, `corner-shape: squircle` `20px` radii, hairline `#ebeae7` rules).
  2. **Zero Generic Agency Boilerplate**: Every section headline makes a sharp point of view rather than generic headings like *"Our Services"* or *"Why Choose Us"* (e.g., *"One team for everything. No agencies to juggle."*, *"Before you ask."*, *"Got a brief, or just a hunch?"*).
  3. **Commercial SEO Coexisting With Studio Craft**: Rather than sacrificing SEO for minimalism, WAAW embeds dedicated, geo-targeted service pillar pages (`/branding-dubai`, `/social-campaigns-dubai`, `/web-design-dubai`, `822`–`1,184` words each) seamlessly into the exact same editorial design language. *(Creative interpretation: this proves high-craft art direction and commercial search intent are mutually reinforcing when structured cleanly.)*

---

## 2. Layout Composition & Editorial Grid System

### Verified CSS Grid & Spacing Mechanics (`site.css`)
- **Disciplined Container With Fluid Breathing Room**:
  - `--wrap: 1200px`, `--gutter: clamp(16px, 4vw, 40px)`, `--section: clamp(72px, 8vw, 120px)`, `--col-gap: clamp(12px, 1.6vw, 20px)`, `--pic-gap: clamp(6px, 0.7vw, 8px)`.
- **Intentional Asymmetry & Index-Anchored Editorial Columns**:
  - Uses explicit asymmetric splits (`minmax(0, 4fr) minmax(0, 8fr)`, `minmax(0, 0.85fr) minmax(0, 1.15fr)`, `minmax(0, 1.3fr) minmax(0, 1fr)`, `56px minmax(0, 5fr) minmax(0, 9fr)`, `56px minmax(0, 1fr) minmax(0, 1.15fr)`) where a narrow fixed index/label column (`36px`–`112px`) anchors an asymmetric editorial heading and narrative column.
- **Inset Full-Bleed Contrast Panels (`.panel`)**:
  - Alternating rhythm across the homepage (`hero wrap` → `section wrap` → **`panel panel--dark`** → `section wrap svc` → **`panel panel--soft`** → `section wrap #studio` → `quotes` → `section wrap faq` → `next` closing CTA band).
  - Inset horizontal margins (`clamp(10px, 2vw, 24px)`) + generous vertical padding (`clamp(56px, 6.5vw, 96px)`) + `20px` rounded corners turn major narrative chapters into tactile, framed "printed monograph" spreads rather than repetitive edge-to-edge colour stripes.
- **Tight Editorial Image Grids (`--pic-gap: 6px–8px`)**:
  - Case studies contrast generous outer whitespace (`--cs-space: 72px–120px`) against tight, museum-catalogue image grids (`6px–8px` gaps) so multi-image spreads feel curated and cohesive.

---

## 3. Typography Observations *(Research Only — Our Approved Fonts Remain Belleza, Montserrat, Inter)*

### Verified Typography Implementation
- **Observed Font Family**: `General Sans` loaded via `cdn.fontshare.com` (only **2 preloaded `.woff2` files** — ultra-lean font budget compared to Bending Waters' existing 12 font preloads!). Arabic fallback (`"Geeza Pro", "Noto Naskh Arabic"`) used only where bilingual case-study glyphs appear.
- **9-Step Fluid Modular Scale**:
  - Labels & UI: `--t-label: 11px`, `--t-small: 13px`, `--t-sub: 15px`, `--t-body: 17px` (`line-height: 1.55`, `text-wrap: pretty`), `--t-title: 18px`.
  - Fluid Editorial Headings: `--t-lede: clamp(18px, 0.5vw + 15px, 22px)`, `--t-h3: clamp(22px, 1.1vw + 14px, 28px)`, `--t-h2: clamp(32px, 2.2vw + 14px, 46px)`, `--t-display: clamp(42px, 3.4vw + 14px, 64px)`.
- **Editorial Kicker + Display Pairing Pattern**:
  - On `/` and service pillars (`/branding-dubai`, `/web-design-dubai`), a concise SEO-rich eyebrow/chip precedes a restrained, high-impact display statement (`"We build brands from strategy to launch"`).
  - **Translation Opportunity**: WAAW achieves hierarchy through scale + ink contrast (`#0b0b0b` vs `#716e6c`) inside a single sans family; Bending Waters Africa can elevate this editorial contrast even further by pairing **Belleza** (`--font-display`, Regular `400`) for lyrical display statements with **Montserrat** (`--font-heading`) for structural kickers/emphasis and **Inter** (`--font-body`) for effortless long-form readability.

---

## 4. Colour & Contrast System *(Research Only — Do Not Adopt as Bending Waters Palette)*

### Verified CSS Custom Properties (`site.css`)
- **Light Theme (Default)**:
  - Canvas: `--bg: #ffffff`, Soft surface: `--bg-soft: #f5f4f1`, Chip surface: `--chip: #efeeeb`, Hairline border: `--line: #ebeae7`.
  - Ink hierarchy (4-tier warm neutral ladder): `--ink: #0b0b0b`, `--ink-2: #3a3836`, `--ink-3: #716e6c`, `--ink-4: #c4c1bd`.
  - Accent restraint: Single high-energy brand accent `--brand: #1500b0` (with supporting editorial accents `--glyph-blue: #2347f5`, `--squiggle: #e5484d`).
- **Dark Panel & Dark Theme (`[data-theme="dark"]` & `.panel--dark`)**:
  - Surfaces: `#0d0d0c` / `#121212` / `#171716` / `#1f1e1d` (warm charcoal blacks, never sterile blue-grey).
  - Inks: `#f3f2ef`, `#c8c5c0`, `#8a8783`, `#4a4846`; hairline `--line: #242322` / `#2e2d2b`.
  - Surface transition: `background-color 0.4s var(--ease-soft), color 0.4s var(--ease-soft)`.
- **Key Takeaway**: Restraint creates luxury. WAAW uses warm off-whites, warm charcoals, 4 carefully graded ink densities, and hairline dividers—allowing photography and a single brand accent to carry visual drama without decorative gradients.

---

## 5. Imagery, Visual Craft & Portfolio Presentation

### Verified Case Study Architecture (`/work` & 3 Case Studies)
- **Focused Curation**: `/work` opens with a bold statement (*"Three brands we built, from the first idea to launch."*) showcasing curated flagship projects (`Roots by Hanan`, `Southtip`, `Baseline`) rather than dumping 30 identical thumbnails.
- **Monograph Storytelling Pattern** (especially `/work/baseline-case-study` — an **Architecture Studio**):
  1. `cs-intro`: Full-focus editorial opening.
  2. Tension / Problem statement (*"A studio for homes, in a field built for landmarks."*).
  3. Strategic turning point (*"We started with the plan, not the logo."*).
  4. Chapter divider (`display cs-chapter-title`: *"Two spaces, one line. A brand you could build."*).
  5. 5–7 crisp, titled visual chapters (`24–34` curated images showing brand mark, colour system, print/physical collateral, real-world signage, and website monograph).
  6. Deliverable inventory (*"What Baseline launched with"*).
  7. Cross-linked `"More from the studio"` (excluding current project) + project-contextual closing CTA (*"Building something that should last?"*).
- **Direct Bending Waters Relevance**: Bending Waters Africa already has 10 written case studies (`The Brief → The Pain → The Solution`), but currently displays only one duplicated giant vertical screenshot per project! Translating WAAW's chaptered monograph layout elevates Bending Waters' portfolio and future real estate case studies immediately.

---

## 6. Navigation, Interactive Craft & Motion Architecture

### Verified Navigation (`<header>` & `site.js`)
- **Desktop**: 3-column grid (`1fr auto 1fr`)—logo left (`aria-label="WAAW Design, home"`), clean links + interactive `Services` dropdown (`data-drop-toggle`) containing real crawlable `<a>` links with 1-line sub-descriptions (`Brand sprints`, `Social Campaigns`, `Web & Products`), and `Let's talk` pill CTA right. Includes `Skip to content` as first focusable DOM link.
- **Mobile**: Numbered full-screen / sheet drawer (`data-sheet`: `01 Home` → `06 Contact`) with nested service links, direct email, and `Book a call` (lazy-loaded Cal.com embed that works as a plain link without JS!).

### Verified Motion Architecture (6 Modular Vanilla JS Files + 50 CSS `@keyframes`)
- **Signature Timing & Easing**: `--ease: cubic-bezier(0.2, 0.7, 0.1, 1)` (swift initial acceleration, long refined deceleration); reveal durations `0.45s`–`1.2s`; clip-path reveals `0.7s`; SVG stroke drawing `1.8s`.
- **Observed Systems** *(implemented natively in WAAW without GSAP; our future implementation will translate transferable principles into GSAP + `@gsap/react` + ScrollTrigger + CSS)*:
  - `site.js` (`87.9 KB`): `IntersectionObserver` scroll reveals (`data-reveal`, thresholds `0.12`–`0.6`), animated counters (`data-count`), case-study intro choreography (`data-cs-intro`), accessible dropdown/mobile sheet, lazy-loaded Cal.com booking, and graceful no-JS fallback on client testimonials.
  - `glass-motion.js` (`2.2 KB`): Multi-layer icon spring micro-choreography (`data-rig-layer`, `data-glass-delay`) triggered by parent card `pointerenter` **and keyboard `focusin`**.
  - `goo.js` (`7.5 KB`): Subtle pointer-reactive elastic edge pull on primary pill buttons (`pointerover`/`pointermove`/`pointerdown`).
  - `smooth.js` (`5.5 KB`): Custom wheel-glide scroll interpolation (preserves `Skip to content` instant focus jump; disabled under reduced motion).
  - `illo.js` (`74.9 KB`) & `landscape.js` (`42.1 KB`): Pointer-reactive WebGL SDF illustrations and Blender-rendered Dubai skyline canvas footer with hairline SVG fallback.
- **Exemplary Accessibility Discipline**: **Every single one of the 6 JS modules AND 25 CSS media blocks explicitly respects `prefers-reduced-motion: reduce`**, disabling marquees, glows, springs, and scroll interpolation cleanly.

---

## 7. Transferable Principles vs. Non-Transferable Techniques

| Transfer / Adapt to Bending Waters Africa | Avoid / Do Not Reproduce |
| --- | --- |
| Warm neutral light/dark editorial alternating inset panels (`.panel--dark` / `.panel--soft`) | Copying WAAW's `#1500b0` cobalt palette or `General Sans` font (preserve Bending Waters' brand colours + approved Belleza/Montserrat/Inter) |
| Fluid `clamp()` typography & spacing tokens (`--gutter`, `--section`) | Copying WAAW's `landscape.js` Dubai skyline or `illo.js` WebGL SDF shaders (WebGL/Three.js disallowed without approval) |
| Asymmetric index-numbered editorial grids (`56px` + `5fr`/`9fr`) | Custom JS wheel scroll hijacking (`smooth.js`/Lenis — disallowed without approval; use native scroll + GSAP ScrollTrigger) |
| Crawlable service dropdown with 1-line descriptors + numbered mobile sheet (`01`–`06`) | Visually hidden `sr-only` `<h1>` on case studies (use visible Belleza `<h1>` for clarity + SEO) |
| Chaptered case study monographs + geo-targeted SEO service pillars (`/branding-dubai` → `/real-estate-marketing`) | 28 autoplay videos on a single page (`/social-campaigns-dubai` risk for Nigerian mobile bandwidth) |
| Dual `pointerenter` + keyboard `focusin` micro-interactions & universal `prefers-reduced-motion` | Over-reliance on blur filters (`filter: blur`) during large scroll reveals on low-end mobile devices |
