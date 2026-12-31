# Accessibility & Reduced-Motion Architecture — Bending Waters Africa

- **Target Standard**: **WCAG 2.2 AA** across all animation levels (`Functional`, `Editorial`, `Signature`).
- **Core Rule**: Reduced motion is implemented as genuine **accessible presentation alternatives** — never merely shortening durations to `0.01s` while still running disruptive spatial shifts or DOM splits.

---

## 1. Reduced-Motion Architecture (`prefers-reduced-motion: reduce`)

### Dual-Layer Enforcement
1. **CSS Baseline (`app/globals.css`)**: `@media (prefers-reduced-motion: reduce)` collapses all CSS transitions/animations to `0.01ms` and resets `scroll-behavior: auto`.
2. **GSAP `gsap.matchMedia()` + Live `useMotionPreference()`**:
   - Every scroll hook (`useReveal`, `useStaggerReveal`, `useTextReveal`, `useImageReveal`, `useParallax`, `HairlineDraw`) runs inside `gsap.matchMedia()` evaluating `allowMotion` (`prefers-reduced-motion: no-preference`) vs. `reduceMotion` (`prefers-reduced-motion: reduce`).
   - Mid-session OS preference toggles automatically revert active GSAP contexts and ScrollTriggers cleanly without reloading the page.
   - `useMotionPreference()` (`hooks/motion/use-motion-preference.ts`) uses stable module-level `useSyncExternalStore` bindings (100% hydration-safe, zero listener churn) so interactive prototypes (`MagneticCta`, `InteractiveCardMotion`, `NavigationTimelinePrototype`, `SignatureEcosystemPrototype`) adapt live.

### Per-Pattern Reduced-Motion Alternatives

| Motion Pattern | Reduced-Motion Behaviour |
| --- | --- |
| `<Reveal>` / `<StaggerReveal>` | Skips GSAP setup completely; renders immediate static content at `opacity: 1`. |
| `<TextReveal>` (`SplitText`) | **Never splits DOM nodes**; renders pristine original semantic heading/paragraph immediately. |
| `<ImageReveal>` | Skips `clip-path` and scale; renders immediately unmasked crisp `<MediaFrame>`. |
| `<Parallax>` | **Completely removed**; static centered image at `scale: 1`. |
| `<HairlineDraw>` | Renders complete static hairline (`stroke-dashoffset: 0`). |
| `<MagneticCta>` / `<InteractiveCardMotion>` | Disconnects pointer tracking and icon rigs; retains standard high-contrast CSS hover/focus. |
| `NavigationTimelinePrototype` | Snaps cleanly between `tl.progress(0)` and `tl.progress(1)` with full keyboard & focus management intact. |
| `SignatureEcosystemPrototype` | Switches active plate & static SVG highlight instantaneously with zero `clip-path` wipe or travel. |

---

## 2. Keyboard, Screen-Reader & Semantic Content Guarantees

1. **No `visibility: hidden` (`autoAlpha: 0`) on Public Scroll Content**:
   - All scroll-triggered public reveals (`useReveal`, `useStaggerReveal`, `useTextReveal`, `useImageReveal`) animate **`opacity`** (never `autoAlpha: 0` / `visibility: hidden`). Off-screen links, buttons, and headings remain 100% reachable via keyboard `Tab` (triggering native browser scroll-into-view), screen-reader element lists, and `Ctrl+F`.
   - `autoAlpha: 0` is reserved strictly for genuinely closed modal overlays (`NavigationTimelinePrototype`) that must be inert while hidden.
2. **Screen-Reader-Safe `SplitText`**:
   - `SplitText` always executes with `aria: "auto"` (preserving `aria-label` on the single original heading and setting `aria-hidden="true"` on temporary wrappers), preserves inline `<HeadingEmphasis>` via `deepSlice: true`, and reverts back to original DOM on `once: true` completion.
3. **Modal Focus Containment & Restoration**:
   - `NavigationTimelinePrototype` ensures sheet `visibility: "visible"` before focusing the close control, contains `Tab`/`Shift+Tab` inside `role="dialog" aria-modal="true"`, supports `Escape` and backdrop dismissal, and restores focus synchronously to the trigger button *before* rendering `aria-hidden="true"`.
4. **No Improper Tab Stops & Valid HTML5**:
   - Interactive cards wrap genuine links/buttons (`<TextLink>`, `<Button>`) rather than attaching `tabIndex={0}` to non-interactive `<div>` elements; mobile disclosure panels render as valid HTML5 siblings outside `<button>` with `aria-controls` and `invisible` when collapsed.
5. **Continuous Motion Policy (WCAG 2.2 SC 2.2.2)**:
   - Phase 09 introduces **zero** uncontrolled looping or auto-playing decorative motion. Any future continuous marquee (e.g., cleared partner logos) must pause on `:hover` and `:focus-within` and convert into a static wrapping grid under `prefers-reduced-motion: reduce`.
