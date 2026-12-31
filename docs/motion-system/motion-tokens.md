# Motion Tokens — Bending Waters Africa

- **Single Authoritative Source**: `lib/motion/tokens.ts`, `lib/motion/easings.ts`, `lib/motion/presets.ts`
- **SSR Compatibility**: 100% pure constants & helpers (safe to import in Server and Client Components).

---

## 1. Duration Tokens (`MOTION_DURATIONS`)

Calibrated from verified WAAW Design timings (`0.45s–1.2s` editorial pacing) and unified with Phase 08 CSS micro-interaction durations (`--duration-fast: 160ms`, `--duration-base: 240ms`, `--duration-editorial: 420ms`):

| Token Key | Desktop Duration | Compact (`< 1024px`, `× 0.78`) | Intended Application |
| --- | :---: | :---: | --- |
| `immediate` | `0.14s` | `0.11s` | Tactile press & instant micro-feedback. |
| `fast` | `0.24s` | `0.19s` | Button/link states, backdrop fades, menu icon morphs. |
| `standard` | `0.42s` | `0.33s` | Navigation drawers, captions, supporting reveals. |
| `editorial` *(default)* | `0.78s` | `0.61s` | Content reveals, masked typography, image clip-path curtains. |
| `extended` | `1.10s` | `0.86s` | Inner image counter-scale settle (`1.07 → 1.0`) & SVG hairline draws. |
| `signature` | `1.35s` | `1.05s` | Coordinated multi-part flagship storytelling timelines. |

---

## 2. Stagger Tokens & Cumulative Capping (`MOTION_STAGGERS`)

| Token Key | Desktop Interval | Compact (`× 0.72`) | Max Total Cap (`MAX_STAGGER_TOTAL`) | Intended Application |
| --- | :---: | :---: | :---: | --- |
| `char` | `0.022s` | Simplifies to `words` | `0.48s` | Short signature display headings (`≤ ~35` chars) only. |
| `word` | `0.045s` | `0.032s` | `0.48s` | Concise brand statements & overlay navigation items. |
| `line` | `0.090s` | `0.065s` | `0.48s` | Masked vertical line reveals on Belleza display headlines. |
| `element` | `0.085s` | `0.061s` | `0.48s` | Capability ledgers, service rows, portfolio grids. |
| `editorial` | `0.120s` | `0.086s` | `0.48s` | Major asymmetric 2-up monograph pairings. |

`resolveCappedStagger(baseEach, itemCount, maxTotal = 0.48)` automatically compresses per-item intervals whenever `baseEach * (itemCount - 1) > maxTotal`, preventing long queues on larger lists.

---

## 3. Semantic Easing System (`MOTION_EASINGS`)

| Semantic Key | GSAP Value | Physics & Role |
| --- | --- | --- |
| **`easeEditorial`** *(default)* | **`"bwEditorial"`** (`CustomEase`: `0.2, 0.7, 0.1, 1`) | Reproduces WAAW Design's verified editorial deceleration curve (`--ease-editorial` in `app/globals.css`), unifying Level 1 CSS and Level 2/3 GSAP motion feel. |
| `easeFunctional` | `"power2.out"` | Crisp functional UI interactions and icon micro-choreography. |
| `easeEntrance` | `"power3.out"` | Smooth standard entrances and caption settles. |
| `easeExit` | `"power2.in"` | Clean dismissals and reverse exits. |
| `easeSignature` | `"expo.out"` | Cinematic long-tail settle for rare flagship hero/signature beats. |
| `easeInOut` | `"power3.inOut"` | Symmetric overlays and bidirectional transitions. |
| `easeLinear` | `"none"` | Directly scroll-scrubbed parallax and reading progress bars. |

*Explicitly excluded*: Excessive `bounce`, `elastic`, and exaggerated `back` overshoots are omitted to preserve corporate executive restraint.

---

## 4. Transform Distance & Parallax Tokens (`MOTION_DISTANCES`, `MOTION_PARALLAX`)

| Token | Desktop Value | Compact (`< 1024px`) | Subtle Intensity (`× 0.55`) | Guardrail |
| --- | :---: | :---: | :---: | --- |
| `micro` | `8px` | `5px` | `4px` | Dropdowns, captions, hover nudges. |
| `small` | `16px` | `10px` | `9px` | Supporting paragraphs (`TextReveal mode="block"`). |
| `standard` | `24px` | `15px` | `13px` | Default vertical content & stagger reveals. |
| `editorial` | `36px` | `22px` | `20px` | Major desktop display blocks. |
| `horizontal` | `28px` | **Capped `≤ 12px`** | `15px` | Hard compact cap (`COMPACT_MAX_HORIZONTAL_TRAVEL = 12`) keeps horizontal slides inside the `16px` mobile gutter so `360px` viewports never overflow. |
| `parallax.subtle` | `28px` | Disabled (`0px`) | — | Default restrained scroll-linked depth (`±14px`). |
| `parallax.editorial` | `44px` | Disabled (`0px`) | — | Large monograph imagery (`±22px`), max ceiling `64px`. |
| `MAGNETIC_MAX_OFFSET` | `5px` | Disabled (`0px`) | — | Fine-pointer desktop only (`(hover: hover) and (pointer: fine)`). |

---

## 5. Responsive Breakpoint Queries (`MOTION_MEDIA_QUERIES`)

Aligned with Phase 08 Tailwind v4 breakpoints using a `0.02px` upper-bound epsilon to prevent fractional-DPR gaps under 125%/150% display scaling or browser zoom:
- `largeDesktop`: `"(min-width: 1440px)"`
- `desktop`: `"(min-width: 1024px)"`
- `tablet`: `"(min-width: 768px) and (max-width: 1023.98px)"`
- `mobile`: `"(max-width: 767.98px)"`
- `compact`: `"(max-width: 1023.98px)"`
- `finePointer`: `"(hover: hover) and (pointer: fine)"`
- `reduceMotion`: `"(prefers-reduced-motion: reduce)"`
- `allowMotion`: `"(prefers-reduced-motion: no-preference)"`
