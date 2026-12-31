# Signature Motion Concepts & Prototypes — Bending Waters Africa

Both isolated Level 03 signature prototypes live strictly inside the development-only `/motion-playground` route (`app/motion-playground/_prototypes/`) for project owner review prior to Phase 10+ production builds. Neither clones a reference website's exact sequence, uses forbidden WebGL/Canvas/smooth-scroll dependencies, or builds production homepage sections.

---

## 1. Signature Prototype 01 — *Kinetic Five-Node Conduit & Plate Unveil*

- **File**: `app/motion-playground/_prototypes/signature-ecosystem-prototype.tsx`
- **Target Production Application (Phase 10+)**: Homepage `HP-03` (*Five-Unit Growth Ecosystem*) & `/ecosystem`.
- **Creative Rationale**: Translates Bending Spoons' structured parent-brand clarity (*five interconnected units*) into WAAW Design's tactile visual craft (`clip-path` curtain unveils, native SVG `pathLength="1"` hairline drawing, and mouse + keyboard focus parity) rendered strictly in the light-only monochromatic palette (`#FFFFFF`, `#F5F5F5` framed inset, `#E5E5E5` dividers, `#525252` secondary copy, and `#000000` Pure Black conduits & display labels — `DEC-025`).
- **Animation Sequence**:
  1. Selecting, hovering (`pointerType === "mouse"`), or keyboard-focusing any node (`01`–`05`) updates React state cleanly.
  2. Post-commit `useGSAP(..., { dependencies: [activeIndex, isReduced, durationScale, ease], revertOnUpdate: true })` runs three synchronized beats (`bwEditorial` = `0.2, 0.7, 0.1, 1`):
     - Active Pure Black SVG conduit path draws from parent hub to active node (`strokeDashoffset: 1 → 0`, `0.78s`, `clearProps: "strokeDashoffset"`).
     - Editorial plate unveils top-to-bottom (`clipPath: inset(0% 0% 100% 0%) → inset(0% 0% 0% 0%)`, `0.78s`) paired with subtle inner counter-scale (`1.07 → 1.0`, `1.10s`).
     - Supporting metadata enters cleanly (`opacity: 0 → 1`, `y: 12px → 0`, `0.42s`).
- **Required Production Assets**: Minimal `< 2 KB` inline geometric conduit SVG + 5 curated `4:3` unit editorial plates (or typographic fallback plates where photography is pending `DEC-012`).
- **Responsive Behaviour**:
  - Desktop (`≥ 1024px`): Asymmetric `5fr : 7fr` interactive ledger beside geometric SVG conduit & live editorial plate.
  - Mobile (`< 1024px`): Valid HTML5 sibling disclosures (`grid-template-rows: 0fr → 1fr`, `aria-controls`, `invisible` when collapsed) — zero hover dependency, zero scroll-pinning.
- **Accessibility & SEO**: All 5 headings and descriptions remain present in SSR HTML; `aria-expanded`, `aria-controls`, `role="region" aria-live="polite"`, and full keyboard `Tab` parity. Under `prefers-reduced-motion`, transitions snap instantaneously with complete static SVG.
- **Performance**: Lean core GSAP only (`lib/motion/gsap.ts` — zero ScrollTrigger/SplitText overhead); `< 2 KB` SVG; GPU-composited properties only.

---

## 2. Signature Prototype 02 — *Coordinated Typographic & Monograph Curtain Sequence*

- **File**: `app/motion-playground/_prototypes/signature-monograph-prototype.tsx`
- **Target Production Application (Phase 10+)**: Flagship Selected Work showcase (`HP-05`), `/work/[slug]` monograph openers, and `/real-estate-marketing` visual proof spreads.
- **Creative Rationale**: Synthesises Bending Spoons' monumental display scale (Belleza `400` + inline Montserrat `<HeadingEmphasis>`) with WAAW Design's museum-catalogue `1.3fr : 1fr` editorial spreads, architectural `clip-path` curtains, Pure Black hairline anchor rules, and restrained desktop scroll depth.
- **Animation Sequence**:
  1. **Decoupled Masked Typography**: `SplitText` (`type: "lines"`, `mask: "lines"`, `aria: "auto"`, `deepSlice: true`, descender-safe `split-line-mask`) lifts lines (`yPercent: 108 → 0`, `stagger: 0.09s`, `0.78s`) and calls `self.revert()` on completion so responsive resizing never disturbs finished copy.
  2. **Independent Media & Hairline Timeline**: Runs synchronized on the same viewport entrance (`start: "top 78%"`, `once: true`)—drawing the full-width Pure Black `2px` hairline SVG (`1.10s`), staggering `clip-path` unveils across the `1.3fr` and `1fr` plates (`stagger: 0.12s`), settling inner image scale (`1.08 → 1.0`), and revealing narrative notes—clearing all inline props on completion.
  3. **Bounded Desktop Depth**: Wraps the lead `1.3fr` frame inside `<Parallax distance={34}>` (keeping `<figcaption>` fixed outside `<Parallax>`), automatically disabled on `< 1024px` and reduced motion.
- **Required Production Assets**: Curated `16:9` & `4:3` client case study studio mockups (`DEC-013`) or licensed architectural photography (`DEC-014`).
- **Performance & Accessibility**: Zero scroll pinning, zero layout shift (`CLS = 0`), single semantic `<h3>`/`<h2>`, and immediate static rendering under `prefers-reduced-motion`.

---

## 3. Recommended Signature Direction for Production

**Adopt both prototypes selectively — strictly capped at 1–2 signature beats per page:**
1. **Deploy Prototype 01** as the signature interactive centerpiece for `HP-03` (*Five-Unit Ecosystem*) and `/ecosystem`.
2. **Deploy Prototype 02** sparingly on flagship portfolio & real estate monograph spreads (`HP-05`, `HP-06`, `/work/[slug]`), omitting `<Parallax>` on mobile and keeping `/blog/[slug]` prose 100% animation-free.
