# Layout, Hero, Section Composition & Scroll Storytelling Research

- **Research Date**: 2026-12-30
- **Primary Reference**: WAAW Design (`https://waaw.design/` — 12 public pages inspected, `site.css`)
- **Secondary Reference**: Bending Spoons (`https://bendingspoons.com/` — `/`, `/careers`, compiled CSS chunks)
- **Visual Evidence Status**: `Unverified (Chrome remote debugging unavailable)` — see [screenshots/README.md](screenshots/README.md). All grid formulas, container widths, spacing tokens, section structures, and heading progressions below are **Verified observations** from live public HTML and CSS; perceived visual weight and above-the-fold framing in live rendered viewports are **Technical inferences / Unverified**.

---

## 1. Container, Grid & Whitespace Systems

### WAAW Design — Editorial Monograph Architecture *(Primary Reference)*
- **Verified Container & Fluid Spacing Tokens (`site.css`)**:
  - Max content width: `--wrap: 1200px`
  - Outer horizontal gutter: `--gutter: clamp(16px, 4vw, 40px)`
  - Inter-section vertical breathing room: `--section: clamp(72px, 8vw, 120px)` (`--cs-space: clamp(72px, 8vw, 120px)` inside case studies)
  - Column gap: `--col-gap: clamp(12px, 1.6vw, 20px)`
  - Curated media gallery gap: `--pic-gap: clamp(6px, 0.7vw, 8px)` — ultra-tight image gutter contrasting sharply with generous `72px–120px` section whitespace.
  - Inset panel framing (`.panel`, `.panel--dark`, `.panel--soft`): `margin: var(--section) clamp(10px, 2vw, 24px) 0`, `padding-block: clamp(56px, 6.5vw, 96px)`, `border-radius: 20px`, `corner-shape: squircle`.
- **Verified Asymmetric CSS Grid Vocabulary (`site.css`)**:
  - **Header**: `1fr auto 1fr` (balanced 3-track editorial bar).
  - **Index-Anchored Narrative Spreads**: `56px minmax(0, 5fr) minmax(0, 9fr)` and `56px minmax(0, 1fr) minmax(0, 1.15fr)` — a fixed narrow index/label track (`36px`, `44px`, `56px`, `92px`, `96px`, `104px`, `112px`) anchors asymmetric prose/media columns.
  - **Editorial 4:8 / 0.85:1.15 / 1.3:1 Splits**: `minmax(0, 4fr) minmax(0, 8fr)`, `minmax(0, 0.85fr) minmax(0, 1.15fr)`, `minmax(0, 0.9fr) minmax(0, 1.1fr)`, `minmax(0, 1.3fr) minmax(0, 1fr)`, `minmax(0, 1fr) 40px minmax(0, 1.15fr)`.
  - **Fluid Card & Tile Grids**: `repeat(auto-fit, minmax(min(100%, 300px), 1fr))` and `repeat(auto-fit, minmax(min(280px, 100%), 1fr))` — intrinsically responsive grids that avoid awkward orphan columns without proliferating media queries.
  - **Container-Relative Micro-Spacing**: Uses container query units (`--m: clamp(10px, 2.6cqw, 16px)`, `--c: clamp(10px, 2.8cqw, 16px)`) inside self-contained components.
- **Why It Works *(Creative interpretation)***: Tight media gaps (`6px–8px`) combined with wide outer section margins (`72px–120px`) create the visual tension of an art monograph—dense, confident work framed by calm negative space. Asymmetric `4:8` and `56px / 5fr / 9fr` tracks break the monotony of generic 50/50 SaaS sections.

### Bending Spoons — Corporate Band Cadence *(Secondary Reference)*
- **Verified Layout Architecture**:
  - Full-bleed vertical bands (`w-full`) switching cleanly between `bg-black`, `bg-white`, `bg-off-black--light` (`#141415`), and closing `bg-accent` (`#c7ff9f`), each tagged with `data-nav-theme="dark" | "light" | "green"`.
  - Generous vertical padding (`py-16 md:py-26`, `py-20 md:py-50`, `py-30`) around centred display titles (`text-center text-36 md:text-67`) and structured multi-column proof rows (10 acquired products, 8 proprietary technologies).
- **Why It Works *(Creative interpretation)***: Full-bleed tonal shifts give executives immediate orientation between *Mission*, *Portfolio Proof*, *Proprietary Capabilities*, *External Validation*, and *Action*. However, uniformly centred headings and symmetrical bands feel more institutional than creative—reinforcing why WAAW's asymmetric editorial spreads should lead Bending Waters Africa's visual system.

---

## 2. Hero Section Research

| Dimension | WAAW Design (`https://waaw.design/`, `/branding-dubai`, `/work/*`) | Bending Spoons (`https://bendingspoons.com/`, `/careers`) | Transferable Principle for Bending Waters Africa |
| --- | --- | --- | --- |
| **Container & Height** | `.hero.wrap` on `/` and `.hero.hero--page.wrap` on subpages; structured inside the editorial container rather than forcing a trapped full-viewport box. | `min-h-screen flex flex-col justify-center bg-black md:justify-around` with `.gradient-overlay`. | Prefer WAAW's disciplined editorial framing that previews content or portfolio signals cleanly without locking users in an empty `100vh` void. |
| **Headline & Hierarchy** | **Verified**: On `/` & service pages, a concise SEO kicker/chip (`<h1>` e.g. *"Design Studio in Dubai for Branding, Social Campaigns and UI/UX"*) pairs with a crisp display statement (*"We build brands from strategy to launch"*), 1-sentence value prop, and dual CTAs (*"Free brand audit"* + *"View case studies"*). On `/work`, `/about`, `/careers`, `/contact`, `h1.display.page-title` carries the primary editorial statement directly. | **Verified**: Ultra-compressed 6-word centred `<h1>` (*"We acquire and improve iconic products"*) — **Caution**: shipped with `opacity-0` in SSR HTML until client animation executes. | Combine WAAW's kicker + display statement + dual CTA structure with Bending Spoons' positioning clarity—**but render the visible Belleza `<h1>` at `opacity: 1` on initial SSR paint for LCP and SEO safety**. |
| **Visual / Media Treatment** | **Verified**: Homepage hero flows immediately into a curated 4-project horizontal strip (`Roots by Hanan`, `Southtip`, `Baseline`, `DECO`) + client marquee rather than relying on a heavy 50 MB looping hero video. Case studies use a dedicated `.cs-intro` opening frame. | **Verified**: Dark atmospheric canvas (`bg-black`) with gradient overlay leading straight into 3 stark scale metrics (`1+ billion`, `500+ million`, `9+ million`). | Replace Bending Waters' existing 51.9 MB multi-video homepage bloat with crisp, high-craft static/masked editorial imagery (or a single lightweight optimised visual with explicit `poster` and `priority` LCP image). |
| **SEO & Copy Clarity** | Immediately states **who**, **what**, **where**, and **next action** in plain HTML within the first viewport. | Relies heavily on brand recognition; too sparse for B2B commercial keyword discovery. | Follow WAAW's explicit commercial clarity—especially vital on `/` and `/real-estate-marketing`. |

---

## 3. Section Composition Pattern Catalogue

| # | Pattern Name | Reference & Source URL | Verified Structural Mechanics | Visual Purpose & UX Benefit | Responsive Considerations | Potential Bending Waters Africa Application *(Preliminary)* | Complexity |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **Inset Contrast Monograph Panel (`.panel--dark` / `.panel--soft`)** | WAAW Design (`/`, `/branding-dubai`) | `.panel` inset `clamp(10px, 2vw, 24px)` from viewport edges, `20px` squircle corners, `padding-block: clamp(56px, 6.5vw, 96px)`, scoped surface/ink CSS tokens. | Creates architectural chapter breaks without feeling like generic edge-to-edge striped templates; dark inset elevates portfolio work. | Reduces outer horizontal margin to `10px` on mobile (`clamp`) while preserving framed depth. | Frame **Selected Case Studies** or **The Five-Unit Ecosystem** inside a deep inset dark/tonal panel against a calmer primary canvas. | Low |
| 2 | **Asymmetric Index-Anchored Editorial Split** | WAAW Design (`/`, `/about`, `/branding-dubai`) | `56px minmax(0, 5fr) minmax(0, 9fr)` or `minmax(0, 4fr) minmax(0, 8fr)` with numbered/eyebrow anchor on left and expressive headline + body on right. | Guides executive scanning rhythm (`01`, `02`, `03`), prevents 100%-wide unreadable text lines, creates editorial sophistication. | Collapses cleanly to `1fr` vertical stack below `760px–900px` with index label positioned directly above title. | Present **The 3-Stage Framework** (*Foundation / Process / Flight*), **Service Scopes**, and **Real Estate Growth Methodology**. | Low |
| 3 | **Two-Column Contrast Comparison Matrix (`.vs`)** | WAAW Design (`/` — *"AI helps us work faster. Creative decision is still ours."*) | Paired columns comparing `AI` vs `Our team` inside `.panel--soft` with crisp short bulleted rows. | Clarifies complex positioning transparently in seconds without defensive paragraphs. | Stacks into two sequential comparison blocks on mobile (`≤ 760px`). | Differentiate **Bending Waters Growth Infrastructure vs. Generic Ad Agencies** on `/real-estate-marketing`, or **BW Labs AI vs. Human Creative Direction** on `/ai`. | Low |
| 4 | **Service Capability Strip + Custom Scope Banner (`.svc` + `.svc-custom`)** | WAAW Design (`/`) | Clean multi-card capability grid with frosted capability tags (`.svc-tags`) followed by a full-width dark/inverted custom-enquiry strip (`minmax(0, 1fr) auto`) linking to `/contact?service=A%20custom%20scope`. | Pairs structured commercial discovery with an immediate escape hatch for non-standard enterprise briefs. | Auto-fit card grid stacks to 1 column; custom banner stacks CTA under copy on small viewports. | Present **Core Services** (Branding, Web, SEO/AEO, Performance, Content, Data/AI) + an enterprise/developer custom-brief strip. | Low–Medium |
| 5 | **Case Study Monograph Sequence (`.cs-intro` → `.cs-sec`)** | WAAW Design (`/work/baseline-case-study`, `/work/roots-by-hanan-case-study`, `/work/southtip-case-study`) | Opening thesis frame → Problem statement → Strategic insight → Chapter display title → 5–7 focused visual deliverable sub-chapters (`--pic-gap: 6px–8px`) → *"What [Client] launched with"* summary → *"More from the studio"* → tailored CTA. | Turns a project showcase into a credible strategic narrative rather than a raw screenshot dump (fixing Bending Waters' existing `20,000px`-tall vertical image dumps!). | Single-column text chapters with full-bleed or 2-up tight media stacks on mobile. | Redesign all 10 verified `/work/*` case studies and future real estate case studies as editorial monographs. | Medium |
| 6 | **Multi-Unit Ecosystem / Portfolio Metric Showcase** | Bending Spoons (`/` — `Products`) | High-contrast light band (`bg-white`), dedicated brand header + acquisition/role metadata + 3 crisp measurable achievements + direct exploration link per unit. | Proves parent-company operating credibility across diverse business arms without visual chaos. | Vertical card/row stack per business unit with scannable 3-bullet proof list. | Structure Bending Waters Africa's **5 Verified Business Units** (*BW Marketing Collective, BW Media, BW Labs, BW Academy, BW Ventures*) with clear scope, verified proof, and cross-unit flywheel logic. | Low |
| 7 | **Proprietary Capability / System Grid (Editorial Display + Technical Descriptor)** | Bending Spoons (`/` — `Proprietary technologies`) | Dark elevated surface (`#141415`), expressive display title (`font-serif text-42`) paired with crisp functional subtitle (`text-18 font-medium`) and 1-sentence technical explanation. | Elevates technical/AI capabilities into prestigious proprietary assets instead of generic icon-boxes. | Multi-column grid collapses cleanly to 2-col tablet and 1-col mobile. | Showcase verified **BW Labs** capabilities (and confirmed tools once verified) using **Belleza** (`--font-display`) for names + **Montserrat** for functional subtitles + **Inter** for concise descriptions. | Low |
| 8 | **Editorial Proof & Quote Stage (`.quotes`)** | WAAW Design (`/`) | Single focused quote stage (`Quote 01 of 04`) with progressive-enhancement HTML fallback (first quote rendered visibly in SSR HTML when JS is off). | Prevents cluttered 3-column testimonial card walls; gives verified client words editorial gravitas. | Full-width typographic pull-quote with touch-friendly next/prev controls. | Feature verified client testimonials (once cleared by Bending Waters Africa) without inventing unverified quotes. | Low–Medium |
| 9 | **Smooth Grid-Rows FAQ Accordion (`.faq`)** | WAAW Design (`/`, `/branding-dubai`, `/web-design-dubai`) | Semantic heading questions (`h3.faq-q`) expanding smoothly via `grid-template-rows 0.55s var(--ease)`, all answers in crawlable HTML. | Answers high-intent commercial objections cleanly and feeds `FAQPage` JSON-LD without bloating visual page length. | Native full-width tap targets with generous spacing. | Essential on `/real-estate-marketing` (5 commercial developer FAQs from Phase 04 brief) and core service pages. | Low |
| 10 | **Closing Conversational Conversion Band (`.next`)** | WAAW Design (all pages) & Bending Spoons (`bg-accent`) | Dedicated closing chapter with sharp editorial question tailored to page context (*"Got a brief, or just a hunch?"*, *"Building something that should last?"*) + primary action. | Replaces abrupt footer drop-offs with a confident, high-converting invitation tied to the page topic. | Full-width compact padding (`clamp(40px, 5vw, 64px)`), large touch CTA. | Page-contextual closing CTA across `/`, `/real-estate-marketing` (*"Ready to build a predictable property lead engine?"*), `/work/*`, and `/blog/*`. | Low |

---

## 4. Scroll Experience & Visual Storytelling Rhythm

### Verified Narrative Pacing — WAAW Design (`/`)
1. **Immediate Positioning & Proof Teaser** (`hero wrap`): Value proposition + dual CTAs + 4-project visual strip + client logo loop.
2. **Thesis Statement** (`section wrap`): *"Your brand speaks, before you do."* — short editorial pause before deep proof.
3. **Dark Framed Portfolio Stage** (`panel panel--dark`): High-contrast dark inset featuring selected flagship work (*Southtip*, *Roots by Hanan*).
4. **Commercial Capability Architecture** (`section wrap svc`): 3 structured service tracks + custom scope dark banner.
5. **Point of View / Differentiation** (`panel panel--soft`): Warm stone panel explaining *AI vs. Our Team* to pre-empt modern buyer skepticism.
6. **Credibility & Process Metrics** (`section wrap #studio`): One-team model + 5 concrete operational facts (`48h`, `5 days`, `4 disciplines`, `1 team`, `100% ownership`).
7. **Social Proof & Objection Handling** (`quotes` → `section wrap faq`): Focused client voices followed by 6 direct pre-sales FAQs.
8. **Contextual Close & Living Footer** (`next` → `footer`): Conversational CTA + direct email/WhatsApp/studio presence.

### Verified Narrative Pacing — Bending Spoons (`/`)
1. **Bold Parent Positioning** (`bg-black`) → 2. **Headline Scale Metrics** (`bg-black`) → 3. **Parent Operating Model Manifesto** (`bg-black`) → 4. **Light Portfolio Proof Band** (`bg-white`) → 5. **Elevated Dark Proprietary Tech Band** (`#141415`) → 6. **External Authority / Media Interviews** (`bg-black`) → 7. **High-Contrast Accent CTA Band** (`#c7ff9f`) → 8. **Institutional Corporate Footer**.

### Synthesised Storytelling Principles for Bending Waters Africa *(Preliminary — Not Finalised Homepage Order)*
Without locking the final homepage architecture (reserved for Phase 06 / Information Architecture), the combined research shows how Bending Waters Africa can sequence its verified story without visual fatigue:
- **Alternate tonal density and layout symmetry** (open light/editorial narrative ↔ dark inset proof panels ↔ warm neutral soft panels) so long B2B pages feel curated rather than exhausting.
- **Lead with clear positioning, follow quickly with verified proof**, and anchor the **5-unit ecosystem** as one coherent growth operating model (Bending Spoons clarity) expressed through **asymmetric editorial craft** (WAAW aesthetic).
- **Weave `/real-estate-marketing` and Insights naturally into the storytelling arc** as commercial proof points and intellectual authority—not tacked-on SEO appendices.
- **Never hijack scroll or gate narrative chapters behind pinned scroll traps**: both references rely primarily on clean vertical scroll rhythm with restrained progressive disclosure rather than fragile multi-screen scroll-jacked sequences.
