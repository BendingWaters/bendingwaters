# Media Animation System — Bending Waters Africa

- **Implementation**: `hooks/motion/use-image-reveal.ts`, `components/motion/image-reveal.tsx`, `hooks/motion/use-parallax.ts`, `components/motion/parallax.tsx`
- **Phase 08 Integration**: Composes directly with `<MediaFrame>` (`components/media/media-frame.tsx`, which exposes `data-motion-media-frame=""` so `<ImageReveal>` clips strictly the visual frame while settling `<figcaption>` underneath).

---

## 1. Image Reveal Variants (`<ImageReveal>`)

| Variant | Visual Choreography | Mobile (`< 1024px`) Adaptation | Reduced Motion |
| --- | --- | --- | --- |
| `"curtain-down"` *(default)* | Top-to-bottom WAAW architectural `clip-path: inset(0% 0% 100% 0%) → inset(0% 0% 0% 0%)` + inner image counter-scale (`1.07 → 1.0`). | Preserved with shorter duration (`× 0.78`) and gentler scale (`1.04 → 1.0`). | Immediately visible unmasked image. |
| `"curtain-up"` | Bottom-to-top architectural `clip-path` unveil + inner counter-scale. | Faster & gentler scale. | Immediate static image. |
| `"wipe-right"` / `"wipe-left"` | Horizontal architectural wipe + inner counter-scale. | **Auto-simplifies to crisp `scale` + `opacity` settle** to eliminate horizontal visual strain on narrow screens. | Immediate static image. |
| `"scale"` | Lightweight `opacity` + `y` + inner `scale` settle without `clip-path`. | Identical lightweight settle. | Immediate static image. |
| `"layered"` | Vertical curtain combined with gentle `opacity` (`0.65 → 1`) and `16px` vertical slide. | Compact vertical settle. | Immediate static image. |

- **Synchronised Captions**: When `revealCaption={true}` (default), `<figcaption>` or `[data-motion-media-caption]` enters smoothly at `45%` of the frame reveal duration (`opacity` + `8px` rise) and clears inline styles on completion.
- **Zero Layout Shift (`CLS = 0`)**: Never animates `width`, `height`, or aspect ratio; `<MediaFrame>` reserves fixed dimensions before hydration.
- **LCP Rule**: Never wrap an above-the-fold `preload={true}` hero LCP image in a scroll-gated or delayed `ImageReveal`.

---

## 2. Controlled Bounded Parallax (`<Parallax>`)

Restrained vertical scroll-linked depth powered by native browser scrolling + `ScrollTrigger` (`scrub: 0.6`, `ease: "none"`):
- **Dynamic Edge-Safe Overscan**: `computeParallaxScale(distance, container.offsetHeight)` computes the exact minimum scale buffer (`1.08–1.32×`) required for `± distance / 2` travel plus a `6px` safety margin on each edge, and recalculates on `ScrollTrigger` `onRefresh` so responsive desktop resizing never exposes blank frame edges.
- **Hard Travel Cap**: `distance` is clamped strictly to `≤ 64px` (recommended `28px–44px`).
- **Caption Rule**: When pairing `<Parallax>` with a captioned `<MediaFrame>`, wrap `<MediaFrame>` (without `caption`) inside `<Parallax>` and place `<figcaption>` outside `<Parallax>` inside `<figure>` so captions stay fixed while only the image moves.
- **Mobile & Reduced-Motion Defaults**: Disabled by default on viewports `< 1024px` (`enableOnMobile = false`) and **completely removed** under `prefers-reduced-motion: reduce`.

---

## 3. Usage Examples

```tsx
import { MediaFrame } from "@/components/media/media-frame";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Parallax } from "@/components/motion/parallax";

// Architectural curtain + caption reveal
<ImageReveal variant="curtain-down">
  <MediaFrame
    src={projectPlate}
    alt="Descriptive client deliverable framing"
    aspectRatio="16/9"
    caption="Monograph Plate 01"
  />
</ImageReveal>

// Bounded desktop parallax with fixed caption
<figure>
  <Parallax distance={36} className="rounded-frame">
    <MediaFrame src={heroEditorial} alt="..." aspectRatio="4/3" />
  </Parallax>
  <figcaption className="mt-3 text-caption text-text-muted">
    Editorial study
  </figcaption>
</figure>
```
