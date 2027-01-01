# Homepage GSAP Motion Architecture & Choreography — Phase 13

- **Engine**: GSAP `3.15.1` + `@gsap/react` `2.1.2` + `ScrollTrigger` + `SplitText` consumed strictly through Phase 09 modular entrypoints (`lib/motion/{gsap,scroll-trigger,split-text,tokens,easings,presets}.ts`).
- **Motion Personality**: WAAW Design (`"bwEditorial"` = `cubic-bezier(0.2, 0.7, 0.1, 1)`), composed deceleration, short spatial travel (`10–24px`), zero scroll hijacking, zero scroll pinning, zero competing CSS transitions on GSAP-animated properties.

---

## 1. Section-Specific Motion Map (Intentional Variation — Zero Repetitive Fade-Ups)

| Section | Motion Tier | Choreography Technique | Trigger & Cleanup | Mobile (`< 1024px`) & Reduced-Motion Behaviour |
| --- | :---: | --- | --- | --- |
| **`HP-01` Hero** | Level 2 (Preserved) | Soft-settle entrance (`<h1>` & Tile 1 `opacity: 1` invariant) + desktop-only scroll counter-drift (`0 → -18px`) + `<MagneticCta>` | Mount + `#hero` ScrollTrigger scrub | Simplified mobile cadence; static under reduced motion. |
| **`HP-02` Brand Thesis** | Level 2 | `<TextReveal mode="lines">` masked Belleza line unveil (reverts DOM on `onComplete`) + `ThesisArcMotion` (`scaleX: 0→1` horizontal track + circular node pulse + sequential stage settle) | Scroll (`top 85%`, `once: true`) | Track draw omitted on `< 1024px` (vertical stage stack); instant complete display under reduced motion. |
| **`HP-03` Five-Unit Ecosystem** | **Level 3 Signature** | Interactive **Five-Node Flywheel Conduit** (`pathLength="1"` `strokeDashoffset: 1→0`) + `clip-path` specification plate unveil + metadata settle | Desktop hover (`pointerType === "mouse"`), click, or Enter/Space (`useGSAP` + `revertOnUpdate: true`) | Desktop GSAP gated strictly to `>= 1024px` via `gsap.matchMedia()`; mobile uses crisp CSS `grid-template-rows` disclosures; instant switch under reduced motion. |
| **`HP-04` Capabilities & Stages** | Level 1–2 | `<StaggerReveal>` hairline rows + `<InteractiveCardMotion>` (`[data-rig-layer]` multi-part SVG micro-choreography on mouse `pointerenter` & keyboard focus entry) | Scroll (`top 85%`, `once: true`) + pointer/focus | Stagger damped on mobile; icon rig disabled under reduced motion. |
| **`HP-05` Selected Work** | Level 2 | Alternating architectural `<ImageReveal>` curtains (`curtain-down`, `curtain-up`, `wipe-left`) + stationary-border-safe bounded `<Parallax distance={24}>` on flagship `Ama-Zuma` plate + `<StaggerReveal>` on archive rows | Scroll (`top 78%`/`85%`, `once: true`) + desktop scrub parallax | `wipe-left` simplifies cleanly to opacity/y on `< 1024px`; parallax disabled on `< 1024px`; instant unmasked frames under reduced motion. |
| **`HP-06` Real Estate Spotlight** | Level 2 | `<Reveal>` narrative & proof panel (never clipping interactive `<TextLink>`s) + architectural `<ImageReveal variant="curtain-down">` strictly on the non-interactive architectural schematic + `<MagneticCta>` on primary pill | Scroll (`top 85%` / `top 78%`, `once: true`) | Mobile stacks narrative & primary CTA immediately; static under reduced motion. |
| **`HP-07` Insights** | Level 1–2 | Restrained publication settle (`<Reveal>` lead + tight `<StaggerReveal>` 3-article index) preserving calm editorial reading focus + CSS hover underlines | Scroll (`top 85%`, `once: true`) | Immediate legibility; zero prose distractions; static under reduced motion. |
| **`HP-08` Final Conversion** | Level 2 | `<TextReveal mode="lines">` closing statement + `<Reveal>` pill CTA pair + `<MagneticCta strength={4}>` | Scroll (`top 85%`, `once: true`) | Compact mobile travel; static under reduced motion. |

---

## 2. Lifecycle Hardening & Stress-Test Verification

### Diagnosed & Resolved GSAP `3.15.1` Resize Edge Case
During Stage 3 browser verification, resizing across `1024px` (`1440px → 390px`) while scrolled to the bottom of the page triggered `TypeError: Cannot read properties of undefined (reading 'end')` inside `ScrollTrigger.js` (`_onMediaChange` recreating already-completed `once: true` ScrollTriggers mid-refresh).

**Root-Cause Fix Applied Across `useReveal`, `useStaggerReveal`, `useImageReveal`, `useTextReveal`, and `ThesisArcMotion`**:
1. Track `hasRevealedRef.current = true` **strictly inside `onComplete`** (preserving React 19 Strict Mode double-mount safety and preventing un-reverted `SplitText` masks under `autoSplit`).
2. Skip creating dead `once: true` triggers for elements already scrolled completely past above the viewport (`element.getBoundingClientRect().bottom < 0`).
3. Preserve live `isCompact` / `isDesktop` conditions inside `gsap.matchMedia()` so pre-scroll viewport changes still adapt animation physics dynamically, while resetting `hasRevealedRef` cleanly when explicit configuration props change (preserving `/motion-playground` live tuning controls).

### Verified Lifecycle Matrix (Production Build — `verification-report.json`)
- **Initial Load & Hard Refresh**: `0` console errors, `0` page errors, `0` hydration warnings, `HP-01` `<h1>` & Tile 1 immediately `opacity: 1`.
- **Full Scroll, Rapid Scroll & Reverse Scroll (`0 → 11500 → 0 → 11500 → 0`)**: `0` stuck hidden sections (`stuckHiddenAfterRapidScroll: 0`), `bodyOverflow: "visible"`.
- **11-Viewport Resize Sweeps Across `1024px` & `768px`**: `0` console errors, `0` page errors, `0` layout shifts, `0px` horizontal overflow.
- **Navigation Away (`/about`) & `history.back()` to `/`**: Restores `/` cleanly (`sectionCount: 8`, `bodyOverflow: "visible"`, `0` orphaned ScrollTrigger errors).
- **Reduced-Motion Emulation (`prefers-reduced-motion: reduce`)**: `hiddenCountOnImmediateLoad: 0`; all 8 sections and 36 headings immediately visible at `opacity: 1`.
