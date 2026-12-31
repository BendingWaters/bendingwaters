# Brand Identity & Digital Asset Inventory — Bending Waters Africa

- **Audit Date**: 2026-12-29
- **Source Audited**: `https://www.bendingwaters.africa/` public HTML, 2 compiled CSS chunks (`b036f806cca99f89.css`, `0d9666d08b57890d.css`), `/icon.svg`, `/opengraph-image`, and `HEAD` inspection of local/Sanity media URLs.
- **Important Governance Note**: Publicly accessible assets on the existing site are **NOT automatically approved for reuse**, and colours observed in the existing site's CSS are **NOT assumed to be official brand guidelines** without confirmation. No assets were downloaded into the new repository during Phase 03.

---

## 1. Existing Visual Identity Breakdown

### Confirmed Brand Guidelines (Approved So Far)
- **Approved Redesign Typography** *(confirmed in Phase 02 — do not replace based on existing site)*:
  - `--font-display`: **Belleza** (Regular `400` only; no faux-bold synthesis).
  - `--font-heading`: **Montserrat** (secondary headings and stronger typographic emphasis).
  - `--font-body`: **Inter** (body text and interface typography).
  - Integration method: Next.js native `next/font/google` during the global design system implementation phase.
- **Official Brand Style Guide (Colours, Logo Specs, Photography Direction)**: **Not yet supplied** — requires confirmation from Bending Waters Africa before finalising the redesign colour palette.

### Observed Website Styling (Existing Live Site Only)
- **Overall Mode**: Dark-first editorial presentation (`<html lang="en" class="dark">`).
- **Observed Surface & Neutral Colours (Homepage HTML & CSS)**:
  - Primary dark surfaces: `#080808` (page canvas), `#0A0907`, `#0a0a0a`, `#050505`, `#0f0f0f`, `#111009`, `#1a1a1a`, `#2a2a2a`, `#000000` (`bg-black`, `bg-zinc-950`).
  - Deep cool dark accent surface: `#0A1F2E` (deep navy/slate surface observed on homepage).
  - Light / contrast surfaces & text: `#ffffff`, `#F5EDE3` (warm ivory/cream text), `#ededed`, neutral/white opacity scales (`text-white/75`, `text-white/60`, `text-white/50`, `text-neutral-300`, `text-neutral-400`).
- **Observed Brand / Accent Colours**:
  - **Warm Terracotta / Burnt Rust**: `#C85C2A` (`bg-[#C85C2A]`, `bg-[#C85C2A]/30`, `bg-[#C85C2A]/6`, `border-[#C85C2A]/25`) — appears intentionally used as Bending Waters' distinctive warm earth accent.
  - **Bright Orange / Red Accents (Suspected NP Digital Template Tokens)**: `#ff5500`, `#ff5722`, `#fe6e00`, `#f05100`, `#ff8b1a`, `bg-orange-600`, `bg-red-600`, alongside legacy CSS class `text-np-grey`. *Must be audited with Bending Waters Africa to confirm whether `#C85C2A` vs bright orange (`#ff5722`/`#ff5500`) belongs to the real brand.*
- **Observed Existing Typography (5 Font Families + 1 Orphaned Variable)**:
  - Loaded via `@font-face` / 12 `<link rel="preload">` tags on homepage: `bierika` (local `.otf` custom font), `Poppins` (weights 300–700), `Jost`, `Sora`, `Playfair Display`, plus CSS reference to undefined `--font-monda` falling back to `Courier New`.
  - *Redesign Note*: Replacing these 5 fragmented fonts with the approved 3-font `next/font/google` system (**Belleza**, **Montserrat**, **Inter**) will dramatically improve typographic cohesion and loading performance.
- **Visual Patterns & Iconography**:
  - Uses dark glass/translucent border surfaces (`border-white/10`, `border-white/15`), subtle radial-gradient ambient glows (e.g., in footer), numbered index labels (`01`–`13`), editorial horizontal marquees, and inline SVGs.
  - Live visual rendering of photography, illustration, and motion styles on screen was **Not verified (browser unavailable)**.

---

## 2. Logo & Brand Mark Inventory

| Asset | Source URL | Type | Observed Size / Format | Current Usage | Quality & Issues | Ownership / Confirmation Status |
| --- | --- | --- | --- | --- | --- | --- |
| Primary Logo (Raster) | `/images/logo.png` | PNG | `32.4 KB` (`120×50` rendered in header; also loaded at `w=3840` in footer!) | Header & Footer on all 32 pages | Raster PNG rather than crisp vector SVG; header `alt="lod"` typo; dark/light variant flexibility unclear | Likely company-owned; **request official vector SVG logo pack** (primary, dark, light, monogram) |
| Favicon / Brand Mark | `/icon.svg` (`?icon.05aa3b83.svg`) | SVG | `viewBox="0 0 1500 1500"` (uses monochrome `#ffffff`/`#000000` with `<filter>`/`<mask>` export — likely Canva export) | Browser tab icon | Complex filter/mask SVG export; should be cleaned into a lightweight optimised SVG mark + ICO/Apple icon | Likely company-owned; **request clean vector source** |
| Default Open Graph Image | `/opengraph-image` | PNG | `66.7 KB` (`1200×630`) | Shared across ALL 32 pages identically | Good dimensions (`1200×630`), but reused across every page/blog post instead of page-specific OG visuals | Likely company-owned; redesign per-route OG templates |

---

## 3. Suspected Template / Unverified Client Logos *(DO NOT REUSE WITHOUT PROOF)*

| Asset | Source URL | Observed `alt` Label | Source Size | Where Used | Risk Assessment |
| --- | --- | --- | --- | --- | --- |
| `client-1.png` | `/images/client-1.png` | `RefiJet` | **4,274.9 KB (4.27 MB)** | Homepage (`Trusted partners`) | **Critical Risk**: Matches NP Digital client list; massive uncompressed PNG. **Do not carry over** unless officially confirmed. |
| `client-2.png` | `/images/client-2.png` | `ZAGG` | **3,065.5 KB (3.07 MB)** | Homepage (`Trusted partners`) | **Critical Risk**: Suspected NP Digital template asset; 3 MB raw PNG. |
| `client-3.png` | `/images/client-3.png` | `Adobe` | **5,979.9 KB (5.98 MB)** | Homepage (`Trusted partners`) | **Critical Risk**: Suspected NP Digital template asset; 6 MB raw PNG. |
| `client-4.png` – `client-7.png` | `/images/client-4.png` to `client-7.png` | `Claire's`, `Universal Technical Institute`, `SoFi`, `CNN` | Not individually `HEAD`-checked | Homepage (`Trusted partners`) | **Critical Risk**: Suspected NP Digital template assets. Replace with verified Bending Waters Africa client logos (e.g., Ama-Zuma, Okpako & Company, WaterHouse Analytics, StudyBridge, NIDC Foundation, OaksPlace, etc.) with permission. |

---

## 4. Photography & Editorial Image Inventory

| Asset Group | Source URL(s) | Type | Verified File Size / Dimensions | Current Usage | Quality & Issues | Reuse / Action |
| --- | --- | --- | --- | --- | --- | --- |
| Team / Careers Gallery (`career-1` to `career-8`) | `/images/career-1.png` – `/images/career-8.png` | PNG | **5.42 MB – 10.94 MB each** (`career-7.png` = `10.94 MB`, `career-8.png` = `10.09 MB`; total ~66 MB across 8 PNGs!) | Homepage Careers gallery (`career-1..4` preloaded in `<head>`!) | Severely unoptimised source PNGs; preloading bottom-of-page images harms LCP | **Confirm authenticity** (real Bending Waters team vs stock/template); if real & approved, re-export as optimised WebP/AVIF (<250 KB each) |
| Homepage Creative Visual | `/images/creative.png` | PNG | **9,367.5 KB (9.37 MB)** | Homepage (`alt=""`) | Uncompressed 9.4 MB PNG; missing descriptive alt text if informative | Confirm ownership & purpose; optimise heavily if retained |
| Subpage Header Banner | `/images/news_header.png` | PNG | **6,036.3 KB (6.04 MB)** | Shared banner on `/work`, `/blog`, `/careers`, `/ai` | 6 MB uncompressed PNG; copy-pasted `alt="Our Work"` on `/blog`, `/careers`, and `/ai` | Replace with page-appropriate optimised visuals |
| Global Locations Map | `/images/map-with-dots-1030x499.webp` | WebP | `181.8 KB` (`1030×499`) | Homepage Locations section (`alt="World Map"`) | Reasonably sized WebP; note dots/locations may reflect NP Digital's 28-country map rather than Bending Waters' actual footprint | **Verify accuracy** against real African/EMEA markets before reuse |
| SMB Service Imagery (5 files) | `/images/design_service.png`, `writing_service.png`, `social_media_service.png`, `photography_service.png`, `videography_service.png` | PNG | `590.8 KB – 879.7 KB` each | `/smb` service marquee cards (duplicated 3× in DOM) | Moderate PNG size; confirm whether original photography or licensed stock | Confirm licensing; convert to WebP/AVIF if reused |
| Blog Featured Images (13 files) | `https://cdn.sanity.io/images/i41qhcmr/production/*.png` | PNG (Sanity CDN) | Card crops `1200×675`; article hero `2240×1260` (served via `/_next/image`) | `/blog` index + all 12 `/blog/*` posts + `/blog/undefined` card | Consistent 16:9 framing & matching `alt` text (article titles); visual aesthetics not verified without browser | Confirm ownership/licensing (likely custom/AI-generated via Sanity); reuse or refresh during blog migration |

---

## 5. Video Asset Inventory

| Asset | Source URL | Verified Size | Current Usage | Quality & Performance Issues | Reuse / Action |
| --- | --- | --- | --- | --- | --- |
| `helping-builders.mp4` | `/videos/helping-builders.mp4` | **14,932.9 KB (14.9 MB)** | Homepage (rendered **4×** in DOM, no `poster`) | Extremely heavy raw MP4; duplicated 4 times in HTML | Confirm ownership & visual content; if kept, transcode to lightweight WebM/MP4 (<2–3 MB), add `poster` frame, never duplicate 4× in DOM |
| `helping-builders-2.mp4` | `/videos/helping-builders-2.mp4` | **13,232.7 KB (13.2 MB)** | Homepage (rendered **4×** in DOM, no `poster`) | Same as above | Same as above |
| `helping-builders-3.mp4` | `/videos/helping-builders-3.mp4` | **12,793.0 KB (12.8 MB)** | Homepage (rendered **4×** in DOM, no `poster`) | Same as above | Same as above |
| `helping-builders-4.mp4` | `/videos/helping-builders-4.mp4` | **10,317.0 KB (10.3 MB)** | Homepage (rendered **4×** in DOM, no `poster`) | Same as above | Same as above |
| `videeo.mp4` *(typo in filename)* | `/videos/videeo.mp4` | `702.2 KB` | Homepage Solutions section & `/about` ("2024 Annual Recap" — `02:47` label) | Lightweight file, typo in filename; `/about` context cites NP Digital's 2024 recap (`Ubersuggest`/`AnswerThePublic`) | **Must verify visual content** before any reuse — high risk of being a placeholder/third-party video |

---

## 6. Portfolio / Case Study Assets (Sanity CDN)

All 10 portfolio showcase images are hosted on Sanity CDN (`cdn.sanity.io/images/i41qhcmr/production/`). On each `/work/[slug]` page, the exact same image is rendered **twice** in HTML:

| Project | Sanity Source Dimensions | Observed Issue |
| --- | --- | --- |
| Okpako & Company | `2841×2015` PNG | Reasonable landscape aspect ratio; duplicated twice on detail page |
| Scott's Legal | `2841×2015` PNG | Reasonable landscape ratio; duplicated twice |
| Ardwatter | `2841×2015` PNG | Trailing space in `alt="Ardwatter "`; duplicated twice |
| StudyBridge Advisory | `2404×1705` PNG | Reasonable landscape ratio; duplicated twice |
| TrendsWatch | `2404×1705` PNG | Reasonable landscape ratio; duplicated twice |
| WaterHouse Analytics | `2404×1705` PNG | Reasonable landscape ratio; duplicated twice |
| Ama-Zuma Oil & Gas | `5026×3565` PNG | Very high-res source (`5026px` wide); duplicated twice |
| NIDC Foundation | **`2880×20178` PNG** | **Extreme full-page scroll capture** (`20,178px` tall); degrades thumbnail cropping and sharpness |
| Exepath | **`2880×24682` PNG** | **Extreme full-page scroll capture** (`24,682px` tall) |
| OaksPlace Montessori | **`2880×11268` PNG** | **Extreme full-page scroll capture** (`11,268px` tall) |

---

## 7. Missing Brand & Redesign Assets to Request from Company

1. **Official Brand Guidelines Document**: Confirmed primary/secondary colour hex codes (specifically confirming `#C85C2A` terracotta vs `#0A1F2E` deep navy vs orange tokens) and light/dark usage rules.
2. **Vector Brand Logo Package**: Clean SVG primary wordmark, icon/monogram mark, dark-background and light-background variants, and favicon assets.
3. **Verified Client & Partner Logos**: Permission-cleared SVG/PNG logos of actual Bending Waters Africa clients (replacing suspected NP Digital logos).
4. **Authentic Team, Leadership & Office Photography**: Verified high-resolution imagery of Bending Waters Africa's Lagos team/workspace (plus confirmation of whether `career-1..8.png` are authentic company photos).
5. **Real Estate Marketing Visual Assets**: Licensed or client-approved Lagos/African real estate project imagery, campaign previews, or architectural visuals for `/real-estate-marketing`.
6. **Curated Portfolio Mockups**: Clean, framed 16:9 / 4:3 hero mockups for NIDC Foundation, Exepath, and OaksPlace Montessori (replacing `11k–24k px` vertical scroll dumps).
7. **Author Headshots**: Team/author portraits for blog E-E-A-T attribution.
