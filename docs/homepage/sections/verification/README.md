# Phase 13 Visual & Technical Verification Evidence

- **Capture Target**: Next.js `16.5.3` Production Server (`next start -p 3014`, `http://127.0.0.1:3014/`)
- **Browser Engine**: Isolated Headless Chromium (`C:\Program Files\Google\Chrome\Application\chrome.exe --headless=new`)
- **Date**: `2027-01-01`
- **Note**: Interactive Chrome DevTools MCP (`DevToolsActivePort`) was unavailable on this workstation; headless Chromium CDP captured full-pixel production screenshots, interactive states, multi-viewport overflow telemetry, OS dark-mode emulation, reduced-motion verification, lifecycle stress tests, and localhost production CWV metrics.

## Captured Artifacts

### 1. Full-Page Complete Homepage Captures
- `desktop-1440x900-full.png` — Complete 8-section homepage (`HP-01`–`HP-08`) at `1440×900`
- `mobile-390x844-full.png` — Complete 8-section homepage (`HP-01`–`HP-08`) at `390×844`

### 2. Individual Section & Interactive Captures (`1440×900` & `390×844`)
- `section-hp01-hero-1440.png` — Preserved approved `HP-01` Hero
- `section-hp02-thesis-1440.png` — `HP-02` Brand Thesis & Three-Stage Growth Arc (updated post-fix with solid progression track)
- `section-hp03-ecosystem-1440.png` — `HP-03` Five-Unit Ecosystem (default Unit 01 `BW Marketing Collective`)
- `section-hp03-ecosystem-bwlabs-1440.png` — `HP-03` Interactive state after selecting Unit 03 `BW Labs`
- `section-hp03-ecosystem-mobile-390.png` — `HP-03` Mobile CSS disclosure stack at `390×844`
- `section-hp04-capabilities-1440.png` — `HP-04` Core Capabilities numbered ledger & stage track
- `section-hp05-work-lead-1440.png` — `HP-05` Flagship `16:9` lead spread (`Ama-Zuma Group`)
- `section-hp05-work-pair-1440.png` — `HP-05` Asymmetric `1.3:1` monograph pair (`OaksPlace Montessori` & `Exepath`)
- `section-hp05-work-archive-1440.png` — `HP-05` Reversed `5:7` feature (`NIDC Foundation`) & 4-row verified archive ledger
- `section-hp06-real-estate-1440.png` — `HP-06` Framed inset Real Estate Marketing vertical spotlight
- `section-hp07-insights-1440.png` — `HP-07` `1.3:1` Editorial Insights magazine spread
- `section-hp07-insights-mobile-390.png` — `HP-07` Mobile Featured Playbook cover & article layout at `390×844`
- `section-hp08-conversion-1440.png` — `HP-08` Centered framed soft inset final conversion chapter

### 3. Multi-Viewport, Theme & Reduced-Motion Captures
- `desktop-1920x1080-top.png` · `laptop-1280x720-top.png` · `tablet-1024x768-top.png` · `tablet-768x1024-top.png` · `mobile-360x800-top.png` · `mobile-320x568-top.png` · `mobile-landscape-844x390.png`
- `os-dark-mode-check-1440.png` — Light-only Pure White enforcement under `prefers-color-scheme: dark`
- `reduced-motion-hp06-1440.png` — Immediate static full-opacity rendering under `prefers-reduced-motion: reduce`

### 4. Structured Telemetry
- `verification-report.json` — Raw CWV, 11-viewport overflow, heading outline, link inventory, lifecycle, dark-mode, reduced-motion, and console/exception audit JSON.
