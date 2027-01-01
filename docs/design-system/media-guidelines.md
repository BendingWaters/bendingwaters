# Media Presentation Guidelines — Bending Waters Africa

- **Primitive**: `MediaFrame` (`components/media/media-frame.tsx`)
- **Art Direction Reference**: **Bending Spoons** photography clarity + **WAAW Design** tight monograph framing
- **Framework Compliance**: Verified against bundled `node_modules/next/dist/docs/app/api-reference/components/image.md` (Next.js `16.5.3`)

---

## 1. Standardised Aspect Ratios & Framing

Never render raw uncropped uploads (such as the legacy site's `11,000px–24,000px`-tall vertical PNG dumps). Reserve explicit dimensions via `MediaFrame` aspect ratios so `CLS = 0`:

| Aspect Ratio | Primary Application |
| :---: | --- |
| **`16/9`** *(default)* | Flagship hero anchor frames, wide editorial blog leads, video posters, architectural plates. |
| **`4/3`** | Portfolio case study previews, split editorial spreads, desktop UI mockups. |
| **`3/2`** | Documentary corporate photography & wide editorial features. |
| **`4/5` / `3/4`** | Human-centred team/leadership portraits & vertical architectural photography. |
| **`1/1`** | Editorial author headshots (`AuthorBioCard`) & compact square monograph pairs. |
| **`21/9`** | Ultra-wide architectural panoramic dividers (used sparingly). |

### Radii, Light Studio Mats, Responsive Framing & Selective Photographic Tone (`DEC-025`, `2026-12-31`)
- **Responsive Aspect Overrides & Parallax Layering (Phase 11)**: Pass `frameClassName` (e.g., `aspectRatio="16/9"` with `frameClassName="md:aspect-panorama"`) for breakpoint-adaptive framing without CLS, and pass `enableParallaxLayer` when driving an isolated `[data-motion-parallax-target]` inner scroll layer beneath a stationary bordered frame. Default `quality` is `75` to match Next.js `16.5.3`'s built-in `images.qualities: [75]` without dev coercion warnings.
- **Tight Monograph Galleries**: Pair `radius="none"` with `<EditorialGrid gap="media">` (`6px–8px`) for WAAW-inspired case study visual sequences.
- **Standard Editorial Plates**: Use `radius="frame"` (`8px`) on standalone images and preview cards.
- **Light Greyscale Studio Mats (`surfaceMat`)**: Frame diverse client work on `surfaceMat="soft"` (`#F5F5F5`) or `surfaceMat="muted"` (`#EBEBEB`) mats so authentic portfolio photography integrates cleanly into the light-only monochromatic layout (dark/charcoal mats are retired).
- **Selective Non-Destructive Monochrome Treatment (`tone="natural" | "monochrome"`)**:
  - Defaults strictly to `tone="natural"` — **never** automatically apply grayscale filters to every image or video.
  - Use `tone="monochrome"` (CSS `grayscale`, non-destructive — never permanently edit original source image files) selectively only where black-and-white editorial photography strengthens the art direction.
  - **Always preserve original colours (`tone="natural"`)** for company logos, client logos, case study evidence, portfolio work, authentic company photography, and any visual that depends on colour for accurate interpretation.

---

## 2. Responsive `sizes` & Image Positioning

- Always supply accurate `sizes` matching the rendered grid track width so Next.js generates optimal `srcset` breakpoints instead of defaulting to `100vw`:
  - Full-width standard container: `"(max-width: 1320px) 100vw, 1320px"`
  - Two-column / asymmetric 50–56% frame: `"(max-width: 1024px) 100vw, 56vw"`
  - Three-column grid: `"(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"`
- Use `objectFit="cover"` (default) for photography and `objectFit="contain"` for diagrams/logos inside studio mats.
- Use `objectPosition="top"` on portraits so faces and heads are never awkwardly cropped.

---

## 3. Next.js 16 Loading & LCP Preload Discipline

In Next.js `16.5.3`, **`priority` on `next/image` is deprecated** in favour of **`preload`**, **`loading`**, and **`fetchPriority`**:
- **Below-the-Fold Media (Default)**: Omit `preload`; `MediaFrame` defaults to `loading="lazy"`.
- **Primary Above-the-Fold LCP Image ONLY** (max 1 per route): Pass `preload={true}` and `fetchPriority="high"` (note `MediaFrame` automatically omits `loading` when `preload` is true to comply with Next.js 16 API rules).
- **Never preload every image** or assign `fetchPriority="high"` globally.

---

## 4. Alternative Text & Captions

- **Informative Media**: Provide concise, descriptive `alt` text conveying subject and business/editorial context without repeating surrounding `<figcaption>` verbatim.
- **Purely Decorative Media**: Pass `decorative={true}` (with `alt=""`), which sets `alt=""` and `aria-hidden="true"` so screen readers skip decorative visuals cleanly.
- **Editorial Captions**: Pass `caption` to render semantic `<figure>` + `<figcaption>` markup in `text-caption text-text-muted`.

---

## 5. Static Video Poster Presentation

Passing `videoPoster={{ label, duration }}` overlays a crisp light monochromatic static video indicator bar (`bg-background/95`, `border-border`, Pure Black play badge with Pure White glyph) onto a `next/image` frame while downloading **zero video bytes** on initial load. When future verified click-to-play videos are added (Phase 11+), they must preserve explicit poster dimensions, WebVTT captions, transcripts, and mobile/reduced-motion static fallbacks.

---

## 6. Asset Authenticity Rule

- Never add third-party stock photography or reference website imagery as production assets in `public/`.
- All Phase 08 preview imagery lives exclusively as clearly labelled geometric development placeholders under `app/design-system/_placeholders/` (unavailable in production builds where `/design-system` returns `404`).
- Production assets (`DEC-009`, `DEC-012`, `DEC-013`, `DEC-014`) remain tracked in [project-decisions.md](../project-decisions.md).
