# Motion System Verification Report — Phase 09

- **Verification Date**: `2026-12-30` *(Light-Only Monochromatic Amendment `DEC-025` Re-Verified `2026-12-31`)*
- **2026-12-31 Amendment Verification Summary (`DEC-025`)**:
  - `npx --no-install tsc --noEmit`, `npm run lint`, and `npm run build`: **PASS** (all exit `0`; `/motion-playground` verified `404` + `noindex` in production build; `HairlineDraw`, `/motion-playground`, and all 3 prototypes updated to monochromatic semantic tokens while preserving 100% of GSAP hooks, tokens, easings, ScrollTrigger, SplitText, and reduced-motion logic).
  - Live Browser Motion Inspection (`1440px`, `768px`, `390px`): **UNVERIFIED (Blocked)** — Chrome DevTools MCP failed to connect (`ENOENT: DevToolsActivePort` at `C:\Users\USER\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`).
- **Verified Stack**: `next@16.5.3` (Turbopack, `cacheComponents: true`, `partialPrefetching: true`), `react@19.3.1`, `typescript@5.9.3`, `tailwindcss@4.3.3`, `gsap@3.15.1`, `@gsap/react@2.1.2`, `eslint@10.17.0`.

---

## 1. Executive Verification Matrix

| Check | Status | Evidence & Notes |
| --- | :---: | --- |
| **TypeScript (`npx --no-install tsc --noEmit`)** | **PASS** | Exit code `0`; zero errors under `strict: true`. |
| **ESLint (`npm run lint`)** | **PASS** | Exit code `0`; zero errors or warnings under ESLint 10 + React 19 rules (`react-hooks/refs` verified clean). |
| **Production Build (`npm run build`)** | **PASS** | Compiled in `7.6s`; TypeScript `12.5s`; `6/6` static pages generated in `521ms`; exit code `0`. |
| **Production Lock on `/motion-playground`** | **PASS** | Verified `.next/server/app/motion-playground.meta` (`"status": 404`) and `.next/server/app/motion-playground.html` (`Has noindex: True`, `Has __next_error__: True`, `Leaks Playground title: False`). |
| **Zero-Motion Route Bundle Isolation** | **PASS** | Verified `.next/server/app/index.html` contains zero GSAP/ScrollTrigger/SplitText references (`Home references gsap: False`). |
| **Independent Senior Motion Review (Section 38)** | **PASS (All Findings Resolved)** | Executed via read-only `GSAP Motion Architecture Reviewer` subagent inspecting all 25 files directly against `node_modules/gsap@3.15.1`. Surfaced **2 Critical, 3 High, 6 Medium, 2 Low** findings — **100% verified and resolved**, then re-validated with `tsc`, `eslint`, and `next build`. |
| **Live Browser Visual, Motion & Multi-Viewport Verification (`1920px–360px`)** | **UNVERIFIED (Blocked)** | **Chrome remote debugging unavailable** (`DevToolsActivePort` missing at `C:\Users\USER\AppData\Local\Google\Chrome\User Data\DevToolsActivePort`). Live rendered timing, console/hydration logs, rapid click/resize/back-forward testing, FPS traces, screenshots, and motion recordings could **not** be executed. |

---

## 2. Independent Motion Review Findings & Verified Resolutions (Section 38)

An independent read-only review subagent audited every Phase 09 file directly against `node_modules/gsap/gsap-core.js`, `ScrollTrigger.js`, `SplitText.js`, and React 19 rules:

| ID | Severity | Verified Finding | Resolution Implemented |
| :---: | :---: | --- | --- |
| **C1** | **Critical** | `gsap.matchMedia()` `mm.add()` callbacks only execute when at least one condition matches; `{ isCompact, reduceMotion }` left desktop (`>= 1024px`, `no-preference`) unmatched, silently disabling desktop reveals and `HairlineDraw` everywhere. Also 1px fractional-DPR gap (`1023px` vs `1024px`). | Added `allowMotion: "(prefers-reduced-motion: no-preference)"` to every `mm.add()` map and changed upper bounds to `1023.98px` / `767.98px` in `lib/motion/tokens.ts`. |
| **C2** | **Critical** | `autoAlpha: 0` (`visibility: hidden`) on scroll-revealed public page content hid below-fold headings/links from keyboard `Tab`, screen readers, and `Ctrl+F`. | Switched all public scroll reveals (`presets.ts`, `useTextReveal`, `useImageReveal`) to `opacity: 0` (keeping `autoAlpha: 0` strictly on closed modal overlays). |
| **H1** | **High** | `NavigationTimelinePrototype` attempted `.focus()` while `visibility: hidden`, deferred focus restoration past `aria-hidden="true"`, put `rAF` in a state updater, and lacked modal `Tab` trapping / reachable backdrop. | Flipped `visibility: "visible"` synchronously before `.focus()`, moved focus restoration before `setIsOpen(false)`, removed side effects from state updaters, upgraded to `role="dialog" aria-modal="true"` with `Tab`/`Shift+Tab` trap and clickable inset backdrop. |
| **H2** | **High** | `SplitText` (`autoSplit: true`) never reverted on `once: true` completion, risking post-reveal resize jumps, permanent descender clipping on tight Belleza leading, and media timeline teardown in `SignatureMonographPrototype`. | Reverted `SplitText` inside `onComplete` when `once: true`, added `pb-[0.1em] -mb-[0.1em]` mask bleed during line animation, and decoupled media/hairline timelines from `SplitText` `onSplit` in `SignatureMonographPrototype`. |
| **H3** | **High** | `SignatureEcosystemPrototype` ran GSAP before React committed new image/copy, left stale SVG `stroke-dashoffset`, double-fired hover+click, leaked on reduced-motion toggle, and placed `<p>` inside `<button>`. | Moved transitions into post-commit `useGSAP` with `revertOnUpdate: true` + `clearProps: "strokeDashoffset"`, guarded duplicate selection, and moved mobile disclosure outside `<button>` as a valid HTML5 sibling (`aria-controls`, `invisible`). |
| **M1** | **Medium** | `useMotionPreference` / `useMotionCapabilities` recreated `subscribe` inline every render, churning `MediaQueryList` listeners. | Hoisted stable module-level `useSyncExternalStore` bindings. |
| **M2** | **Medium** | `MagneticCta` read `getBoundingClientRect()` on the transformed element every `pointermove`, risking layout reads and edge jitter. | Separated stationary outer `boundsRef` (cached on `pointerenter`) from transformed inner `targetRef` and wired `onPointerCancel`. |
| **M3** | **Medium** | `useParallax` baked static `overscanScale` once at mount and returned `1.12` when `distance={0}`. | Returned `1` for `distance <= 0`, early-returned on `0`, and recalculated scale dynamically inside `ScrollTrigger` `onRefresh`. |
| **M4** | **Medium** | `InteractiveCardMotion` lacked `revertOnUpdate` / `clearProps: "transform"` / intra-card focus guard; Playground had `tabIndex={0}` on non-interactive `<div>` cards. | Added `disabled`, `revertOnUpdate`, `tlRef`, `clearProps: "transform"`, `relatedTarget` focus guard, React 19-clean event `contextSafe()`, and real `<TextLink>` controls inside Playground cards. |
| **M5** | **Medium** | Monolithic `lib/motion/gsap.ts` bundled `ScrollTrigger`, `SplitText`, and `CustomEase` into every consumer and mutated global `gsap.defaults`. | Split into modular `gsap.ts`, `scroll-trigger.ts`, and `split-text.ts` entrypoints and removed global `gsap.defaults` mutation. |
| **M6** | **Medium** | Horizontal `<Reveal direction="left">` started at `17px` on `360px` mobile (exceeding `16px` gutter). | Added `COMPACT_MAX_HORIZONTAL_TRAVEL = 12` cap in `tokens.ts` / `presets.ts`. |
| **L1–L2** | **Low** | Unused `end` prop on non-scrub reveals, polymorphic `HTMLDivElement` refs, client-bundled `StaggerItem`, global refresh cancel on unmount, redundant revert callbacks, and stale Playground ScrollTrigger counter. | Removed unused `end`, fixed polymorphic refs (`reveal.tsx`, `stagger-reveal.tsx`), extracted pure RSC `stagger-item.tsx`, added `HairlineDraw` `disabled` + mobile damping, scoped `ScrollRefreshCoordinator`, and synced Playground telemetry to `ScrollTrigger` `refresh`/`scrollEnd` events. |

---

## 3. Browser Verification Limitation (Explicit Disclosure)

Attempted live verification of `http://localhost:3000/motion-playground` via Antigravity's `browser` subagent against the running Next.js development server. Chrome DevTools connection failed immediately:

```text
Could not connect to Chrome. Check if Chrome is running and remote debugging is enabled by going to chrome://inspect/#remote-debugging.
Cause: Could not find DevToolsActivePort for chrome at C:\Users\USER\AppData\Local\Google\Chrome\User Data\DevToolsActivePort
```

See [verification/README.md](verification/README.md) for the exact manual/automated verification checklist to execute once Chrome remote debugging is enabled.
