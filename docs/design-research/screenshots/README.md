# Phase 05 Visual Evidence & Screenshots Log

- **Research Date**: 2026-12-30
- **Status**: **Live screenshots not captured (Chrome remote debugging unavailable)**

## Access Limitation Disclosure

During Phase 05 browser exploration, automated Chrome DevTools could not connect (`ENOENT: no such file or directory, open 'C:\Users\USER\AppData\Local\Google\Chrome\User Data\DevToolsActivePort'`). Because live browser rendering was unavailable, no screenshots were captured or fabricated.

All Phase 05 findings in `docs/design-research/*.md` are grounded strictly in verified public HTML, CSS stylesheets (`site.css`, Next.js CSS chunks), declared design tokens, `@media` breakpoints, fluid `clamp()` formulas, and public motion scripts—with live visual paint, interactive frame feel, and multi-viewport screenshots explicitly marked **Unverified (browser unavailable)**.

## Planned Organisation (Ready Once Chrome Remote Debugging Is Enabled)

```text
docs/design-research/screenshots/
├── waaw/
│   ├── desktop/      # 1920x1080, 1440x900, 1280x800
│   ├── tablet/       # 1024x768, 768x1024
│   ├── mobile/       # 390x844, 360x800
│   ├── navigation/   # Floating dock, Services dropdown, numbered mobile sheet
│   ├── typography/   # Display/kicker pairings, editorial statements
│   ├── portfolio/    # /work index & /work/baseline-case-study monograph
│   └── motion/       # Scroll reveals, clip-path wipes, FAQ & quote states
└── bending-spoons/
    ├── desktop/      # 1440x900 hero, Products band, Proprietary Tech band
    ├── tablet/       # 768x1024
    ├── mobile/       # 390x844
    ├── corporate/    # Scale metrics, Operating System narrative, Footer
    ├── navigation/   # Minimal header & data-nav-theme contrast shifts
    └── portfolio/    # Products grid & Proprietary Tech serif cards
```

**Governance Rule**: Reference screenshots captured in the future are strictly for internal design analysis and must **never** be reused as production assets.
