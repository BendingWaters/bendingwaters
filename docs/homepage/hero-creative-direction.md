# Homepage Hero Creative Direction — Bending Waters Africa (`DEC-027`)

- **Phase**: Phase 11 — Homepage Hero Redesign & Creative Direction Amendment
- **Date**: `2026-12-31`
- **Primary Hero Reference**: **WAAW Design** (`https://waaw.design/`) — *Explicitly supersedes Bending Spoons as primary hero visual composition reference under `DEC-027` while leaving unrelated Bending Spoons category approvals untouched.*
- **Surface & Theme Lock**: Light-Only Monochromatic (`DEC-025`: `#FFFFFF` Pure White canvas, `#F5F5F5` Off White, `#E5E5E5` Light Grey, `#525252` Dark Grey, `#171717` Near Black, `#000000` Pure Black primary accent; zero orange UI tokens, zero dark mode, zero glassmorphism).
- **Label Rule Lock**: Zero decorative horizontal label strokes, bars, dots, or geometric markers (`DEC-026`).

---

## 1. Verified Live WAAW Design Reference Analysis (`https://waaw.design/`)

Extracted verbatim from WAAW Design's live homepage HTML and compiled `site.css` (`226,969` B) on `2026-12-31` *(live rendered Chrome screenshots blocked by missing `DevToolsActivePort` — see [hero-verification.md](hero-verification.md))*:

| Hero Dimension | WAAW Design Verified Observation | Bending Waters Africa Original Adaptation |
| --- | --- | --- |
| **Composition & Alignment** | Centered, airy editorial stack (`text-align: center`), `padding-top: clamp(120px, 11vw, 160px)`, zero dividers, zero sidebars. | Centered editorial stack on Pure White (`#FFFFFF`), `pt-header` + `pt-10..xl:pt-16` (`short-desktop:pt-8`), zero horizontal or vertical separators, zero eyebrow/location/sidebar clutter. |
| **Headline Proportions** | `6–7` words across 2 balanced lines; `--t-display: clamp(42px, 3.4vw + 14px, 64px)`, `line-height: 1.04`, `max-width: 12.5em`. | `6` natural words (`"We build brands and grow businesses."`) across 2 balanced lines (`max-w-xl`) in **Belleza Regular `400`** using hero-scoped `@utility text-hero-editorial` (`clamp(2.25rem, 1.45rem + 2.3vw, 3.75rem)` = `36px` mobile → `53–60px` desktop, `lh: 1.08`). |
| **Supporting Copy** | `21` words (`clamp(18px, 0.5vw + 15px, 22px)`), `max-width: 33em`, `margin-top: 22px`. | Single concise `22`-word sentence in **Inter `400`** (`text-body`: `16px` mobile → `18px` desktop, `max-w-xl`, `mt-5 sm:mt-6`, Dark Grey `#525252`). |
| **CTA Treatment** | Centered inline pill pair (`gap: 12px`, `mt: 34px`, `min-height: 46px`, `padding: 0 22px`, `15px`, `rounded-full`). | Centered monochromatic pill pair (`ButtonLink shape="pill" size="sm"`, `min-h-11` `44px`, `px-5.5`, `14–15px`): Pure Black primary pill (`Book a consultation` → `/contact`) + refined bordered light pill (`Explore our work` → `/work`). |
| **Immediate Work Showcase** | Full-bleed horizontal staggered `.strip` (`margin-top: clamp(48px, 5.5vw, 80px)`), `4` large `3:2` project tiles (`width: clamp(360px, 47vw, 678px)`), even tiles offset `32px` desktop / `20px` mobile, tight gaps, hover zoom (`1.035`), hover/focus caption pill. | Edge-to-edge staggered horizontal `<ul>` rail (`px-bleed-align` + `scroll-px-bleed-align`) showcasing **4 verified Bending Waters Africa client projects** in original full colour (`Ama-Zuma Group`, `NIDC Foundation`, `OaksPlace Montessori`, `Exepath`), `3:2` tiles, alternating `mt-5 sm:mt-6 lg:mt-8` stagger, `scale-[1.03]` hover zoom, non-glassmorphic monochromatic caption pills (zero `backdrop-blur`), plus understated gallery footer & focus-preserving Previous/Next buttons. |

---

## 2. Problems Identified & Eliminated From Previous Hero (`HP-01` v1)

1. **Oversized `100px` headline & `24px` lead copy** overwhelmed the viewport and pushed imagery below the fold → replaced by restrained `36px → 53–60px` Belleza `<h1>` and `16px → 18px` Inter body copy.
2. **Dense 9-word corporate headline & 30-word capability list** read like an executive memo → replaced by crisp 6-word headline and 22-word value proposition.
3. **Competing hero elements & separators** (`Strategic Growth Infrastructure` eyebrow, `Lagos, Nigeria` coordinate, full-width `<Divider />`, vertical `border-s`, Real Estate `<aside>`, and 3-column `<dl>` table) cluttered the opening frame → removed cleanly from `HP-01` and preserved in their designated IA sections (`HP-02`, `HP-03`, `HP-06`, `GL-FOOTER`, and global navigation).
4. **Generic architectural placeholder photo & chunky rectangular buttons** lacked authentic creative studio proof → replaced by 4 authentic, vibrant verified Bending Waters Africa client projects in original full colour and slim WAAW-proportioned monochromatic pills.
