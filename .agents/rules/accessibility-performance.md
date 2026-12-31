---
trigger: glob
globs: "app/**/*.tsx, components/**/*.tsx, app/**/*.css"
description: "WCAG 2.2 AA accessibility, mobile-first layout stability, reduced-motion, and Core Web Vitals performance guardrails for UI and CSS."
---

# Accessibility & Performance Rules

Apply these standards to every UI component, layout, page, and stylesheet. Target **WCAG 2.2 AA** compliance and strong Core Web Vitals without sacrificing usability for visual effects.

## Accessibility (WCAG 2.2 AA Target)

- Use semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) and native interactive elements (`<button>` for actions, `<a href>` / `<Link>` for navigation)—avoid clickable `<div>`/`<span>` controls.
- Guarantee full keyboard navigation (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape` for menus/dialogs) with clear, high-contrast `:focus-visible` indicators on every interactive element.
- Maintain WCAG 2.2 AA colour contrast across the light-only monochromatic design system (`DEC-025`, `2026-12-31`) using semantic tokens and `[data-surface="light | soft"]` in `app/globals.css` (`docs/design-system/colour-tokens.md`, `docs/design-system/accessibility-foundations.md`): **White `#FFFFFF`, Off White `#F5F5F5`, Light Grey `#E5E5E5`, Medium Grey `#A3A3A3` (decorative/inactive ONLY — never essential text), Dark Grey `#525252`, Near Black `#171717`, Pure Black `#000000`** (retiring `#FF5722`, `#FF5500`, `#C85C2A`, Tailwind `orange-*`, dark mode, and dark sections; enforcing `color-scheme: only light`). Pair Pure White text on Pure Black primary actions (`21.00:1` AAA; `#262626` hover `15.13:1` AAA), use `--color-text-muted` (`#666666`, `5.74:1` / `5.27:1` / `4.82:1` AA) for captions/metadata, `--color-border-strong` (`#737373`, `4.74:1` / `4.35:1` WCAG 1.4.11) for interactive control boundaries, and monochromatic status feedback communicating states via descriptive copy, icons, and distinct borders rather than colour alone.
- Provide meaningful `alt` text for informative images and `alt=""` (plus `aria-hidden="true"` / `MediaFrame decorative`) for purely decorative media.
- Associate every form input with a programmatic `<label>` and accessible error/status messaging.
- Respect `prefers-reduced-motion: reduce` in CSS transitions/animations (foundation active in `app/globals.css`) as well as GSAP motion.

## Performance & Core Web Vitals Targets

- Aim for **LCP ≤ 2.5s**, **INP ≤ 200ms**, **CLS ≤ 0.1**, and Lighthouse **Performance ≥ 90**, **SEO ≥ 95** where practical.
- Design mobile-first; verify layouts across mobile and desktop viewports with zero unintended horizontal overflow.
- Reserve explicit dimensions via `MediaFrame` (`components/media/media-frame.tsx`) or explicit `width`/`height` + accurate `sizes` on all `next/image` media to eliminate layout shift; use Next.js 16 `preload` + `fetchPriority="high"` (never deprecated `priority`) strictly for the primary above-the-fold LCP image.
- Use the self-hosted `next/font/google` roles in `lib/fonts.ts` (`Belleza 400`, `Montserrat` variable, `Inter` variable) via `font-display`, `font-heading`, and `font-body`; never load duplicate fonts or artificially synthesise bold Belleza.
- Keep client JavaScript lean by minimising `"use client"` boundaries, avoiding heavy unused libraries, and deferring non-critical third-party scripts (`next/script`).
- Never sacrifice legibility, contrast, keyboard usability, or loading speed for decorative visual treatments.
