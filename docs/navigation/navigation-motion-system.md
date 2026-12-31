# Navigation Motion System — Bending Waters Africa

- **Phase**: Phase 10 — Production Navigation and Header Development
- **Engine**: Phase 09 lean core GSAP (`lib/motion/gsap.ts` — `gsap@3.15.1`, `@gsap/react@2.1.2`, `CustomEase` `"bwEditorial"` = `0.2, 0.7, 0.1, 1`) + Tailwind CSS Level 1 micro-interactions.
- **Bundle Discipline**: **Zero `ScrollTrigger` and zero `SplitText`** imported anywhere in global navigation (`HOME_BUNDLES_SCROLLTRIGGER_PLUGIN: false`, `HOME_BUNDLES_SPLITTEXT_PLUGIN: false`).

---

## 1. Tailwind CSS vs. GSAP Boundary

| Surface / Interaction | Engine | Properties Animated | Rationale |
| --- | :---: | --- | --- |
| Header bar transparent ↔ solid white scrolled border | **Tailwind CSS** (`duration-base ease-editorial`) | `background-color`, `border-color`, `color` | Simple Level 1 state transition; zero GSAP or dark/light polarity switching needed. |
| Desktop link hairline underline & descriptor arrows (`→`) | **Tailwind CSS** (`duration-base ease-editorial`) | `transform` (`scaleX`, `translateX`), `color` | Level 1 tactile affordance with `motion-reduce:transition-none`. |
| `MenuTrigger` 2-line ↔ `×` glyph & mobile accordion disclosures | **Tailwind CSS** (`duration-base ease-editorial`) | `transform`, `grid-template-rows`, `opacity` | Native CSS Grid height disclosure; zero JS height measurement. |
| **Mobile full-screen editorial sheet (`NavigationMenu`)** | **GSAP Timeline** (`useNavigationMotion`) | `clipPath`, `autoAlpha`, `opacity`, `y` | Coordinated multi-step curtain + staggered `01`–`06` rows + footer with mid-flight reversal. |
| **Desktop 3-zone Services panel (`ServicesDropdown`)** | **GSAP Timeline** (`useNavigationMotion`) | `autoAlpha` (backdrop + panel), `clipPath`, `opacity`, `y`, `rotation` (chevron) | Synchronised backdrop veil, architectural curtain, staggered columns, and chevron turn with smooth interruption reversal. |

**Non-Competing Property Rule**: No GSAP-tweened element carries competing Tailwind `transition-transform`, `transition-opacity`, or `transition-all` utilities.

---

## 2. Motion Tokens Consumed (`lib/motion/`)

- **Easing**: `resolveEase("easeEditorial")` → CustomEase `"bwEditorial"` (`0.2, 0.7, 0.1, 1`), matching Phase 08 CSS `--ease-editorial` for unified WAAW motion physics.
- **Durations**: `MOTION_DURATIONS.fast` (`0.24s`), `MOTION_DURATIONS.standard` (`0.42s`), Services curtain `0.30s`.
- **Responsive Mobile Damping**: Applies `MOTION_RESPONSIVE_SCALE.mobileDurationFactor` (`0.78`), `mobileDistanceFactor` (`0.62`, yielding `10px` row travel), and `mobileStaggerFactor` (`0.72`, yielding `~0.032s` row stagger across 6 items = `~0.16s` total spread, well under `MAX_STAGGER_TOTAL = 0.48s`).

---

## 3. Opening & Closing Sequences

### A. Mobile / Tablet Full-Screen Sheet (`NavigationMenu`)
1. **`0.00s`**: `gsap.set(sheet, { visibility: "visible" })` runs synchronously so keyboard focus can move immediately into the dialog without dropping; sheet curtains downward via `clipPath: "inset(0% 0% 100% 0%)" → "inset(0% 0% 0% 0%)"` + `autoAlpha: 0 → 1` (`0.42s`).
2. **`0.04s`**: Internal top bar (`[data-mobile-nav-bar]`) settles cleanly (`opacity: 0 → 1`, `0.24s`).
3. **`0.08s`**: Numbered `01`–`06` directory rows (`[data-mobile-nav-row]`) stagger upward (`y: 10px → 0`, `opacity: 0 → 1`, `0.33s`, stagger `0.032s`).
4. **`0.18s`**: Pinned bottom conversion bar (`[data-mobile-nav-footer]`) settles (`y: 8px → 0`, `opacity: 0 → 1`, `0.24s`).
5. **Total open time**: `~0.57s` (links become interactive immediately; users never wait to close or tap).
6. **Close sequence**: `tl.timeScale(1.3).reverse()` (`~0.44s`), returning seamlessly to `autoAlpha: 0` (`visibility: hidden`).

### B. Desktop Services Descriptor Panel (`ServicesDropdown`)
1. **`0.00s`**: Backdrop veil fades in (`autoAlpha: 0 → 1`, `0.24s`), Services panel reveals via architectural vertical curtain (`clipPath: inset(0% 0% 100% 0%) → inset(0% 0% 0% 0%)`, `autoAlpha: 0 → 1`, `0.30s`), and trigger chevron rotates `0° → 180°` (`0.24s`).
2. **`0.06s`**: Three editorial zones (`Core Capabilities`, `By Growth Stage`, `Real Estate Spotlight`) settle upward (`y: 8px → 0`, `opacity: 0 → 1`, `0.24s`, stagger `0.04s`).
3. **Close sequence**: `tl.timeScale(1.25).reverse()` (`~0.30s`).

---

## 4. Interruption Handling, State Model & Cleanup

- **Four-State Lifecycle**: Each surface exposes `closed | opening | open | closing` via `data-nav-mobile-state` and `data-nav-services-state`.
- **Single Paused Reversible Timeline**: Built once inside `useGSAP({ scope: scopeRef, revertOnUpdate: true })`; toggles never destroy/recreate timelines on click.
- **Same-Frame Interruption Guard (`C-03` Hardened)**: Calling `tl.play()` leaves `tl.progress() === 0` until the next animation frame. If close fires within the same frame (rapid double-click, fast hover brush, instant `Escape`), the hook explicitly calls `tl.pause(0, true)` and resets `gsap.set(..., { autoAlpha: 0 })` so an unpaused timeline can never play open while `inert`.
- **Stale Callback Protection**: `onComplete` and `onReverseComplete` check monotonic `desiredMobileOpenRef` / `desiredServicesOpenRef` before committing `"open"` / `"closed"`.
- **Live Reduced-Motion Parity (`M-01` Hardened)**: Subscribes to hydration-safe `useMotionPreference()`. Under `prefers-reduced-motion: reduce`, snaps instantly via `tl.progress(isOpen ? 1 : 0, true).pause()` (suppressing duplicate events). If reduced motion toggles OFF while already open at `progress === 1`, explicitly settles `tl.reversed(false).pause(tl.duration(), true)` and marks `"open"` so state never hangs at `"opening"`.
- **Cleanup**: `useGSAP` automatically reverts all tweens, inline styles, and timelines on component unmount (including dev-route isolation unmount/remount).
