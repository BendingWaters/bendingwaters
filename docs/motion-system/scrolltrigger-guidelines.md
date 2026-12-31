# ScrollTrigger Guidelines — Bending Waters Africa

- **Module**: `lib/motion/scroll-trigger.ts` + `components/motion/scroll-refresh-coordinator.tsx`
- **Configuration**: `ScrollTrigger.config({ ignoreMobileResize: true })` (prevents mobile browser address-bar show/hide height changes from recalculating triggers mid-scroll).

---

## 1. Trigger Conventions (`SCROLL_TRIGGER_DEFAULTS`)

| Preset | Start Value | Recommended Usage |
| --- | :---: | --- |
| `startEarly` | `"top 90%"` | Horizontal hairline draws (`<HairlineDraw>`) and wide full-bleed transitions near the bottom edge of the viewport. |
| `start` *(default)* | `"top 85%"` | Standard content reveals (`<Reveal>`), staggered ledgers (`<StaggerReveal>`), and text entrances (`<TextReveal>`). |
| `startFocused` | `"top 78%"` | Architectural image curtains (`<ImageReveal>`) and signature showcase sequences where the frame should sit comfortably in view before unveiling. |
| `parallaxStart` / `parallaxEnd` | `"top bottom"` → `"bottom top"` | Continuous scrubbed parallax (`scrub: 0.6`, `ease: "none"`). |

### Playback & Markers Rules
- **One-Shot Default (`once: true`)**: Editorial reveals play once (`toggleActions: "play none none none"`), clear inline styles (`clearProps`), and self-terminate their ScrollTrigger instance—reducing active scroll listeners as the visitor reads down the page.
- **Selective Replay (`once: false`)**: Reserve bidirectional `play none none reverse` strictly for isolated exploratory/utility demonstrations, never on primary reading copy.
- **Debug Markers**: `resolveDevMarkers(markers)` enforces `process.env.NODE_ENV === "development" && Boolean(markers)` so ScrollTrigger markers can **never** leak into production builds.

---

## 2. Pinning & Scroll-Linked Storytelling Guidance (Section 24)

- **Native Scrolling Default**: Never install Lenis, ScrollSmoother, or wheel interceptors.
- **Zero Mobile Pinning**: Never use `pin: true` on viewports `< 1024px`.
- **Desktop Pinning Restraint**: Neither Phase 06 nor Phase 07 requires scroll-pinned homepage sections (`HP-01`–`HP-08` all operate in clean document flow without scroll traps). If a future isolated case study or campaign ever proposes desktop pinning (`≥ 1024px`), it must:
  1. Stay scoped inside `gsap.matchMedia()` for `(min-width: 1024px) and (prefers-reduced-motion: no-preference)`.
  2. Cap scroll distance to a concise ratio (never trapping keyboard or scroll-wheel users).
  3. Preserve keyboard focusability and full document-flow parity on mobile and under `prefers-reduced-motion`.

---

## 3. Refresh Strategy & Future CMS Content Integration

- **Single Coalesced Refresh (`scheduleScrollTriggerRefresh`)**: Debounces multiple layout-change signals into one rAF-aligned `ScrollTrigger.refresh()` call—never call `ScrollTrigger.refresh()` inside scroll listeners or repeatedly from dozens of individual cards.
- **Route & Font Coordinator (`<ScrollRefreshCoordinator>`)**: Mount optionally on motion-heavy routes (NOT on zero-motion long-form `/blog/[slug]` or legal pages) to schedule one coalesced refresh after `document.fonts.ready` and on App Router `usePathname()` transitions.
- **Future Dynamic / CMS Guidance**:
  - Always reserve image aspect ratios upfront with `<MediaFrame>` (`CLS = 0`) so lazy-loaded Sanity images do **not** shift downstream ScrollTrigger positions.
  - Only invoke `scheduleScrollTriggerRefresh()` after intentional dynamic height mutations (such as expanding a large disclosure/filter group or injecting paginated results).

---

## 4. Cleanup Discipline

- Never call `ScrollTrigger.killAll()` during individual component unmounts.
- Rely on `useGSAP({ scope, dependencies, revertOnUpdate: true })` (plus `gsap.matchMedia()` auto-registration) so every component kills and reverts strictly its own ScrollTrigger instances on unmount, React 19 Strict Mode double-mount, and Next.js App Router navigation.
