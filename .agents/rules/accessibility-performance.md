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
- Maintain WCAG AA colour contrast for body text, large text, icons, and UI states.
- Provide meaningful `alt` text for informative images and `alt=""` (plus `aria-hidden="true"` where appropriate) for purely decorative media.
- Associate every form input with a programmatic `<label>` and accessible error/status messaging.
- Respect `prefers-reduced-motion: reduce` in CSS transitions/animations as well as GSAP motion.

## Performance & Core Web Vitals Targets

- Aim for **LCP ≤ 2.5s**, **INP ≤ 200ms**, **CLS ≤ 0.1**, and Lighthouse **Performance ≥ 90**, **SEO ≥ 95** where practical.
- Design mobile-first; verify layouts across mobile and desktop viewports with zero unintended horizontal overflow.
- Reserve explicit dimensions (`width`/`height` or aspect-ratio container with `fill` and accurate `sizes`) on all `next/image` media to eliminate layout shift; reserve `priority` / `preload` strictly for the primary above-the-fold LCP image.
- Load approved brand fonts (`Belleza` `400`, `Montserrat`, `Inter`) efficiently via `next/font/google` during the design system phase with proper fallback sizing to avoid layout shift and invisible text; never artificially synthesise unsupported weights on Belleza (use Montserrat for stronger typographic emphasis).
- Keep client JavaScript lean by minimising `"use client"` boundaries, avoiding heavy unused libraries, and deferring non-critical third-party scripts (`next/script`).
- Never sacrifice legibility, contrast, keyboard usability, or loading speed for decorative visual treatments.
