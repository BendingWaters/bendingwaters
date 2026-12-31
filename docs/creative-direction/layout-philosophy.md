# Layout Philosophy & Responsive Art Direction — Bending Waters Africa *(Approved Direction)*

- **Phase**: Phase 06 — Creative Direction and Art Direction (Final Approval Update)
- **Approval Date**: `2026-12-30`
- **Governance Status**: **APPROVED LAYOUT REFERENCE (WAAW Design)** — Authoritative reference: [approved-creative-direction.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/creative-direction/approved-creative-direction.md). *(Final numerical grid, spacing, and breakpoint tokens belong to Phase 08; final page section ordering belongs to Phase 07.)*
- **Palette Reconciliation**: All surface references below use Bending Waters Africa's approved **White (`#FFFFFF`), Soft Neutral (`#F5F5F5`), Black (`#000000` / `#0A0A0A` / `#141414`), and Brand Orange (`#FF5722`)** system (superseding earlier preliminary alabaster/limestone/slate drafts).

---

## 1. Approved Layout Philosophy — *WAAW Design Editorial Craft Over Agency Templates*

Explicitly assigned to **WAAW Design (`https://waaw.design/`)**, Bending Waters Africa's layout architecture rejects repetitive corporate card stacks in favour of **art-directed editorial pacing**—combining asymmetrical grids, intentional negative space, framed contrast panels, large-format imagery, and deliberate density shifts from chapter to chapter.

### Core Governing Principles
1. **Asymmetrical Editorial Grids**: Prioritise WAAW's verified asymmetric tracks (`4:8`, `5:7`, `0.85:1.15`, `1.3:1`, and index-anchored `56px / 5fr / 9fr`) over monotonous `50/50` splits. The narrower anchor rail holds orientation (`01`, kickers, or sticky section titles); the wider field holds rich narrative depth or large-format visual proof.
2. **Intentional Whitespace**: Generous open **White (`#FFFFFF`)** and **Black (`#000000` / `#0A0A0A`)** negative space acts as primary structural architecture—giving Bending Spoons-scale **Belleza** display headlines dramatic room to command attention.
3. **Framed Contrast Inset Panels (WAAW `.panel--dark` / `.panel--soft` Principle)**: Break vertical scroll monotony by framing flagship chapters (Selected Portfolio Work, Five-Unit Ecosystem, or Real Estate Proof) inside crisp inset **Dark Charcoal (`#0A0A0A` / `#141414`)** or **Soft Neutral (`#F5F5F5`)** panels pulled subtly inward from viewport edges with generous internal padding.
4. **Large-Format Imagery & Tight Gallery Gutters**: Contrast generous inter-section breathing room (`~72px–120px` conceptual scale) against tight, museum-catalogue image grids (`~6px–8px` gutters) inside `/work/[slug]` monographs and showcase spreads.
5. **Anti-Card Discipline**: Do **not** wrap every service, benefit, or paragraph in repetitive grey rounded boxes with drop shadows. Use clean `1px` hairline dividers (`#E5E5E5` / `#262626`), numbered indices (`01`–`06`), and asymmetric spacing so pages feel curated rather than templatised.
6. **Exception Note for Hero**: Per the Approved Matrix, the **Homepage Hero visual composition** follows **Bending Spoons** (bold first-screen corporate clarity), transitioning smoothly into WAAW Design's asymmetric editorial layout rhythm across the rest of the page.

---

## 2. Structural System Principles (10 Dimensions)

*Exact numerical CSS tokens are locked in Phase 08.*

| Layout Dimension | Approved Art-Direction Principle |
| --- | --- |
| **1. Page Margins** | Fluid breathing gutters scaling smoothly from compact mobile floors (`~16px–20px`) to spacious desktop margins (`~40px–64px`); inset framed panels sit slightly closer to viewport edges for layered depth. |
| **2. Content Containers** | Disciplined editorial ceiling (`~1200px–1320px` conceptual width) keeping copy crisp on `1920px+` monitors while allowing full-bleed hero/footer bands and inset panels to breathe generously. |
| **3. Grid Behaviour** | Invisible 12-column editorial backbone supporting `4/8`, `5/7`, `3/9`, and `1-index / 4-head / 7-body` asymmetric splits, paired with intrinsic CSS `auto-fit` media grids (`minmax(min(100%, ...), 1fr)`) eliminating awkward tablet orphans. |
| **4. Section Spacing** | Generous vertical chapter cadence (`~72px–128px` conceptual fluid ramp) paired with tight internal clustering (kicker → headline → lede) so hierarchy reads effortlessly. |
| **5. Image Placement** | Three deliberate scales: **(a) Monumental Full-Width / Framed Anchor Plates**, **(b) Asymmetric Offset Editorial Plates**, and **(c) Tight-Gutter Curated Spreads (`6px–8px`)**. |
| **6. Text Placement** | Centred monumental statements reserved selectively for Bending Spoons-style Hero & standalone manifesto anchors; left-aligned editorial reading rails everywhere else (`60ch–70ch` strict prose cap; `44ch–54ch` intro decks). |
| **7. Alignment** | Shared vertical rail alignment stitching asymmetric chapters visually down the length of every page. |
| **8. Visual Balance** | Counterweight large photography against quiet White/Black negative space and concise Belleza typography—never stuffing filler copy just to equalise column heights. |
| **9. Responsive Stacking** | Logical single-column narrative stacking on `< 768px` preserving natural DOM reading order (Index → Headline → Copy → Media) with zero disorienting visual reorder traps. |
| **10. Full-Width vs. Inset** | Reserve full-bleed edge-to-edge bands for Hero, major full-contrast corporate chapters, and Closing CTA/Footer; deploy WAAW inset panels for curated showcase chapters inside editorial page flows. |

---

## 3. Responsive Art Direction (`1920px` Down to `360px`)

Mobile is designed as an **intentional, crisp vertical editorial experience**—critical for Nigeria's mobile-first B2B and diaspora real estate audience:

| Viewport Tier | Width | Layout, Typography & Interaction Adaptation |
| --- | --- | --- |
| **Large Desktop** | `≥ 1440px` | Reading container caps cleanly (`~1280px–1320px`); full 12-column asymmetric splits, inset panels, sticky desktop `/blog/[slug]` ToC rail, full desktop WAAW GSAP choreography. |
| **Standard Desktop** | `1280px–1439px` | Primary design sweet spot; balanced gutters (`~40px`), full 3-track header, clean 2/3-col editorial grids. |
| **Compact Laptop** | `1024px–1279px` | WAAW `max-height: 760px` short-viewport guard ensures Hero headline, value proposition, and primary CTA sit cleanly above the fold on `1280×720` screens. |
| **Tablet** | `768px–1023px` | Fluid `clamp()` scales Belleza smoothly; complex 3-track spreads simplify to 2-column or clean editorial stack; blog sticky rail converts to collapsible top "In This Article" disclosure; navigation transitions cleanly to numbered mobile sheet. |
| **Mobile** | `390px–767px` | `Inter` body holds crisp `16px–17px` floor (`1.6–1.7` leading); `Belleza` display sits cleanly around `36px–44px` (`text-wrap: balance`); crisp Black/White contrast resists outdoor Lagos daylight glare; numbered dark mobile sheet (`01`–`06`); `≥ 48px` primary CTA tap height; zero scroll-pinning. |
| **Small Mobile** | `360px–389px` | Strict `min(100%, ...)` grid floors and `overflow-wrap: break-word` guarantee **zero horizontal scroll** even on long keywords (*"Real Estate Marketing Agency in Nigeria"*); blog tables scroll inside safe overflow containers; lightweight `< 120 KB` WebP/AVIF visuals protect 4G LCP. |
