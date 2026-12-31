# Motion Art Direction & Signature Experience — Bending Waters Africa *(Approved Direction)*

- **Phase**: Phase 06 — Creative Direction and Art Direction (Final Approval Update)
- **Approval Date**: `2026-12-30`
- **Governance Status**: **APPROVED MOTION & SIGNATURE ANIMATION REFERENCE (WAAW Design)** — Authoritative reference: [approved-creative-direction.md](file:///c:/Users/USER/Desktop/bendingwaters/docs/creative-direction/approved-creative-direction.md). *(Do NOT write production GSAP code during Phase 06; implementation belongs to Phase 09.)*
- **Approved Stack (Unchanged)**: `gsap` (`3.15.1`), `@gsap/react` (`2.1.2`, `useGSAP()`), `gsap/ScrollTrigger`, `gsap.matchMedia()`, and native CSS transitions. Zero Framer Motion, Lenis, Lottie, WebGL/Three.js, or wheel-hijacking scripts.

---

## 1. Approved Motion Personality (Reference: WAAW Design)

Directly adapting **WAAW Design's** verified Phase 05 motion language (`cubic-bezier(0.2, 0.7, 0.1, 1)` decelerating editorial curves, tactile restraint, and universal reduced-motion discipline), Bending Waters Africa's motion experience must feel:
- **Fluid & Refined**: Crisp initial movement settling into a long, composed deceleration (`power3.out` / `expo.out`)—never jerky, bouncy, or gimmicky.
- **Expressive & Intentional**: Amplifies hierarchy, editorial transitions, and brand distinctiveness without decorating every text line.
- **Immersive yet Controlled**: Elevates flagship brand storytelling (Hero polish, Portfolio unveils, Ecosystem interaction) while keeping reading, SEO discovery, and conversion instant.
- **Responsive & Accessible**: Partitioned strictly via `gsap.matchMedia()` across desktop fine-pointer, touch mobile, and `prefers-reduced-motion: reduce`.

---

## 2. Three-Tier Motion Hierarchy

| Tier | Scope | Engine | Bending Waters Africa Applications |
| --- | --- | --- | --- |
| **Level 1 — Functional Motion** | Buttons, links, focus rings, dropdowns, FAQ accordions, scroll-adaptive header polarity | **Native CSS Transitions** | `180ms–300ms` Black/White/Orange state glides, native `grid-template-rows` FAQ disclosures, crisp `:focus-visible` outlines, smooth `data-nav-theme` header polarity shifts. |
| **Level 2 — Editorial Motion** | Section entrances, restrained text settles, architectural `clip-path` image curtains, hairline dividers | **GSAP + `useGSAP()` + `ScrollTrigger`** (`once: true`) | Masked photography unveils inside portfolio & real estate sections, short GPU-composited `transform`/`opacity` reveals (omitting `filter: blur`), Brand Orange `pathLength="1"` SVG hairline draws. |
| **Level 3 — Signature Motion** | 1–2 rare flagship brand storytelling moments | **GSAP Timelines + `ScrollTrigger` + `gsap.matchMedia()`** | Original Bending Waters adaptation of WAAW's strongest verified signature principles (Section 4 below). |

---

## 3. Motion Characteristics Across All 12 Categories

| # | Category | Approved Execution & Timing | Responsive & Accessibility Guardrail |
| :---: | --- | --- | --- |
| **1** | **Page Entrances** | Immediate poised arrival (`0ms` LCP block; zero preloaders). Subtle `0.45s–0.65s` secondary polish only. | Primary `<h1>` & hero visual always ship at `opacity: 1` in SSR HTML (strictly overriding Bending Spoons' `opacity-0` `<h1>`). |
| **2** | **Hero Animations** *(WAAW Motion on Bending Spoons Hero Composition)* | Crisp `0.6s–0.85s` (`power3.out`) subtle settle on secondary supporting cues, crisp Brand Orange accent rule extension, and restrained media curtain settle—never obscuring or delaying the Hero headline. | Mobile simplifies motion cleanly; static crisp Hero under `prefers-reduced-motion`. |
| **3** | **Text Reveals** | Short upward settle (`y: 18px–24px → 0` + `opacity`, `0.6s–0.75s`, `once: true`) on whole semantic blocks or masked lines; zero per-character DOM splitting on SEO headings. | Reduced `12px` travel on mobile; **disabled completely inside `/blog/[slug]` body paragraphs**. |
| **4** | **Image Reveals** | WAAW-inspired vertical/horizontal `clip-path: inset(...)` architectural curtain (`0.75s–0.95s`, `power3.out`) paired with gentle inner `scale: 1.06 → 1.0` inside fixed aspect-ratio frames (`CLS = 0`). | Simplified lightweight opacity/scale on `< 1024px`; immediate unmasked image under reduced motion. |
| **5** | **Section Transitions** | Smooth `250ms–300ms` CSS header polarity switch (`data-nav-theme="dark" | "light"`) across Black (`#000000`/`#0A0A0A`/`#141414`) and White (`#FFFFFF`/`#F5F5F5`) chapters, paired with hairline rule extensions. | Colour polarity switch preserved safely across all devices without disorienting motion. |
| **6** | **Scroll-Triggered Storytelling** | Crisp Brand Orange (`#FF5722`) & monochrome hairline SVG connectors (`pathLength="1"`, `1.2s–1.6s`) drawing across Bending Waters' 3-stage framework (*Foundation → Process → Flight*) and methodology steps. | **Zero scroll-pinning (`pin: true`) on mobile**; static complete SVG under reduced motion. |
| **7** | **Portfolio Interactions** | Velvety `scale: 1.035` (`0.75s`, `power2.out`) inside framed `<article>` bounds + Brand Orange directional arrow glide (`→`) on hover and keyboard `:focus-within`. | Hover gated behind `(hover: hover)`; clear focus/border state under reduced motion. |
| **8** | **Navigation Transitions** | Desktop dropdown (`280ms` fade + `8px` drop); WAAW-inspired dark numbered mobile sheet (`01`–`06`) unveiling cleanly (`400ms`) with brisk item stagger. | Instant/crisp fade under reduced motion; focus trap + `Escape` + clean focus restoration. |
| **9** | **Button Interactions** | Crisp CSS colour/contrast transitions (`Black → Brand Orange` with Black text `6.64:1`, or `Brand Orange → Black` with White text `21:1`) + subtle arrow glide. *Optional Phase 08/09 prototype*: tiny `≤ 5px` desktop-only `gsap.quickTo()` magnetic pull on primary pills. | Zero pointer magnetism on touch screens; crisp `:focus-visible` outlines (`≥ 5.8:1`). |
| **10** | **Link Interactions** | Precision `scaleX(0 → 1)` hairline underline glide (`220ms`); persistent clear underline on inline prose links so links never rely on colour alone. | Identical clear affordance across viewports and reduced motion. |
| **11** | **Page Transitions** | Preserves Next.js 16 instant `partialPrefetching` speed (`≤ 200ms` non-blocking settle)—zero slow click-blocking exit curtains hurting INP. | Instant native response on mobile and reduced motion. |
| **12** | **Footer Entrances** | Calm closing CTA settle above crisp horizontal hairline extension into the dark corporate footer (`once: true`). | Static immediate render under reduced motion. |

---

## 4. Approved Signature Animation Direction (Reference: WAAW Design — Original Adaptation)

Translating **WAAW Design's** strongest verified Phase 05 signature craft principles (`clip-path` monograph curtains, `pathLength="1"` precision SVG stroke drawing, full-card `pointerenter`+`focusin` layered icon choreography, and tactile scroll transitions) into an original Bending Waters Africa experience—without reproducing any exact WAAW sequence or forbidden WebGL/Canvas/wheel-hijacking script:

### Primary Signature Experience — **"The Kinetic Ecosystem & Monograph Reveal"**
1. **Interactive Five-Unit Flywheel & Capability Showcase** *(Inside Framed Dark `#0A0A0A` / `#141414` Inset Panel)*:
   - Combines Bending Spoons' structured multi-unit clarity with WAAW's tactile choreography: hovering, focusing (`focusin`), or clicking Bending Waters' verified units (`01 BW Marketing Collective → 02 BW Media → 03 BW Labs → 04 BW Academy → 05 BW Ventures`) animates a crisp **Brand Orange (`#FF5722`)** hairline geometric SVG connector path smoothly to the active unit while curtain-unveiling (`clip-path`) its curated editorial plate and verified summary.
   - *Desktop*: Asymmetric interactive ledger + synchronized SVG hairline geometry via `useGSAP()` + `contextSafe()`.
   - *Mobile (`< 1024px`)*: Compact static geometric schematic above crisp native CSS `grid-template-rows` numbered disclosures (`01`–`05`).
   - *Reduced Motion*: Complete static SVG + instant state switch.
   - *SEO*: All five unit `<h3>` headings and copy render visibly in SSR HTML.
2. **Restrained Monograph Curtain Transitions (Selected Work & Case Study Openers)**:
   - Pairs WAAW-inspired `clip-path: inset(...)` showcase unveils + subtle inner counter-scale (`1.05 → 1.0`) with full-card `pointerenter` + keyboard `focusin` geometric icon micro-choreography across service & capability cards—strictly GPU-composited, non-pinned, and `gsap.matchMedia()`-gated.
3. **Optional Micro-Polish Prototype (Evaluated in Phase 08/09)**:
   - Restrained `≤ 5px` desktop fine-pointer magnetic CTA pull (`gsap.quickTo("x"/"y")`, adapting WAAW's `goo.js` safely without layout mutation).
