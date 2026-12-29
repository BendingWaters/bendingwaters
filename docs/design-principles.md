# Design Principles — Bending Waters Africa

## 1. Design Direction

The redesigned Bending Waters Africa website must combine executive corporate authority with distinctive creative craft. Every screen should feel:

- Premium, confident, and contemporary.
- Creative, editorial, and visually distinctive.
- Intelligent, technologically progressive, and business-oriented.

Every layout, typographic, colour, and motion decision must serve a clear communication or usability purpose.

## 2. Reference Website Principles

The two reference websites serve as conceptual direction only. Neither is a template to clone.

### Primary Reference — Bending Spoons (`https://bendingspoons.com/`)

Draw inspiration from:
- Authoritative corporate positioning and executive clarity.
- Strong, disciplined typographic hierarchy.
- Clear presentation of a multi-part business portfolio and capabilities.
- Structured content sections with strategic storytelling flow.
- Confident, generous use of whitespace and polished presentation.

### Secondary Reference — WAAW Design (`https://waaw.design/`)

Draw inspiration from:
- Creative art direction and bespoke visual compositions.
- Editorial layouts and expressive typography.
- Thoughtful visual experimentation balanced with legibility.
- Compelling portfolio storytelling and interactive moments.
- Refined, purposeful motion design.

### Strict Non-Cloning Boundary

- Never copy exact page layouts, proprietary visuals, icons, copy, brand tokens, or source code from either reference site.
- Synthesise the structural rigour of Bending Spoons and the creative editorial craft of WAAW Design into an original digital experience built around Bending Waters Africa's brand.

## 3. Brand Identity Requirements

- Bending Waters Africa's authentic brand identity is non-negotiable.
- Use approved brand assets, logos, imagery, colour palettes, and verified business copy.
- Do **not** invent an unapproved colour palette or rebrand prior to completing the brand audit and design research phase.
- Where brand assets or guidelines are unavailable, use clearly labelled neutral placeholders and request confirmation.

## 4. Typography & Layout Philosophy

### Approved Typography System

The following three font families are approved for Bending Waters Africa and must be integrated natively via `next/font/google` during the global design system implementation phase (no local font files required):

| Token | Font Family | Role | Weight Guidance |
| --- | --- | --- | --- |
| `--font-display` | **Belleza** | Primary display and heading typography | Available in **Regular (`400`)** only. Never artificially synthesise unsupported font weights (no faux bold). |
| `--font-heading` | **Montserrat** | Secondary headings and selected typographic emphasis | Use when stronger typographic weight or contrast is required alongside Belleza. |
| `--font-body` | **Inter** | Body text and interface typography | Use across prose, metadata, controls, and UI copy for high legibility. |

### Layout Principles

- **Editorial Hierarchy**: Use deliberate scale contrast, line height, measure, and weight to establish immediate visual scanning order from headline to supporting narrative to action.
- **Whitespace as Structure**: Use generous, rhythmic spacing rather than heavy boxes or borders to separate ideas and elevate perceived quality.
- **Compositional Variety**: Vary section rhythm intentionally to match narrative content (e.g., editorial statements, structured capability grids, case-study storytelling) while keeping an underlying grid discipline.
- **Mobile-First Clarity**: Design layouts to read cleanly on narrow screens first, expanding gracefully across tablet and desktop breakpoints without awkward crowding or horizontal overflow.

## 5. Visual Consistency

- Define and reuse systematic design tokens for colour, typography, spacing, border radius, and elevation once the design system is approved.
- Maintain consistent section padding, container widths, heading scales, and interactive state styling across all routes.
- Ensure every interactive element has clear hover, active, and keyboard focus states aligned with the visual language.

## 6. Design Restrictions (Anti-Patterns to Avoid)

Explicitly avoid:
- Generic corporate website templates or cookie-cutter SaaS landing page patterns.
- Unnecessary background gradients or glowing decorative effects.
- Excessive rounded cards wrapping every piece of content.
- Random decorative shapes, stickers, or visual clutter without narrative purpose.
- Gratuitous animations that delay reading or distract from content.
- Overcrowded sections with competing focal points.
- Inconsistent spacing, misaligned grids, or repetitive identical card bands down an entire page.
- Sacrificing contrast, legibility, accessibility, or Core Web Vitals for visual novelty.
