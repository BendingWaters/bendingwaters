# Responsive Visual Verification — Phase 12

- **Phase**: Phase 12 — Homepage Visual Review and Creative Refinement
- **Date**: `2026-12-31`
- **Test Engine**: Headless Chromium (`chrome.exe --headless=new`, DPR `2`, touch emulation enabled on mobile/tablet portrait & landscape) against the Next.js `16.5.3` production server (`http://localhost:3012/`)
- **Screenshots Stored**: `docs/homepage/refinement/verification/baseline/` (Before) & `docs/homepage/refinement/verification/after/` (After)

---

## 1. Ten-Viewport Responsive Verification Matrix (Post-Refinement)

| Viewport | Device Class | `scrollWidth === innerWidth` | `<h1>` Size & Lines | Copy Lines | Hero CTAs Same Row | Header Logo `x` === Tile 1 `x` | Tile 1 (`w×h`) & Above-Fold | Even Tile Stagger (`Δy`) | Client Truncated? | Gallery Link + Buttons Same Row |
| --- | --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`1920×1080`** | Large Desktop | **PASS** (`1920`) | `60.0px` · **2** | 3 | **Yes** | `376.0 === 376.0` | `620×414` · **100% above fold** | **`32.0px`** | **No** | **Yes** |
| **`1440×900`** | Standard Desktop | **PASS** (`1440`) | `56.3px` · **2** | 3 | **Yes** | `118.0 === 118.0` | `620×414` · **100% above fold** (`bottom: 893.8`) | **`32.0px`** | **No** | **Yes** |
| **`1280×720`** | 13" Short Laptop (`short-desktop`) | **PASS** (`1280`) | `52.6px` · **2** | 3 | **Yes** | `52.0 === 52.0` | `563×376` · **80% above fold** (`y: 418.8`) | **`32.0px`** | **No** | **Yes** |
| **`1024×768`** | Compact Desktop / Tablet Landscape | **PASS** (`1024`) | `46.8px` · **2** | 3 | **Yes** | `42.4 === 42.4` | `451×301` · **100% above fold** (`bottom: 705.5`) | **`32.0px`** | **No** | **Yes** |
| **`768×1024`** | Tablet Portrait | **PASS** (`768`) | `40.9px` · **2** *(Fixed from 1!)* | 3 | **Yes** | `32.8 === 32.8` | `460×307` · **100% above fold** | **`24.0px`** | **No** | **Yes** |
| **`430×932`** | Large Mobile | **PASS** (`430`) | `36.0px` · **2** | 4 | **Yes** | `20.1 === 20.1` | `330×221` · **100% above fold** | **`20.0px`** | **No** | **Yes** |
| **`390×844`** | Standard Mobile | **PASS** (`390`) | `36.0px` · **2** | 4 | **Yes** | `18.6 === 18.6` | `320×214` · **100% above fold** | **`20.0px`** | **No** | **Yes** |
| **`360×800`** | Compact Android Mobile | **PASS** (`360`) | `36.0px` · **2** | 4 | **Yes** *(Fixed!)* | `17.5 === 17.5` | `295×198` · **100% above fold** | **`20.0px`** | **No** *(Fixed!)* | **Yes** *(Fixed!)* |
| **`320×568`** | Ultra-Narrow Mobile | **PASS** (`320`) | `36.0px` · **2** | 5 | Clean centered stack | `16.0 === 16.0` | `262×176` · Top visible above fold | **`20.0px`** | **No** *(Fixed!)* | **Yes** |
| **`844×390`** | Mobile Landscape (`short-landscape`) | **PASS** (`844`) | `42.6px` · **2** | 3 | **Yes** | `35.6 === 35.6` | `460×307` · Top peeks above fold (`y: 362.4`) | **`24.0px`** | **No** | **Yes** |

### Additional Responsive Checks
- **200% Browser Zoom Reflow (`640×450` CSS viewport)**: `scrollWidth === 640`, `overflowX: false`, `h1FontSize: 37.92px` — **PASS**.
- **Short-Laptop `ServicesDropdown` (`1024×580`)**: Panel height `468px` fits completely inside `580px` (`fitsOrScrollsSafely: true`) and scrolls cleanly (`overflow-y: auto`) if zoomed or opened on shorter heights — **PASS**.
- **Touch vs. Fine-Pointer Adaptation**:
  - Touch (`< 1024px` or coarse pointer): Solid monochromatic caption pills remain cleanly visible at rest (`pillOpacity: "1"`) without relying on hover; Tile 2 peeks in from the right edge inviting native horizontal swipe (`snap-x snap-mandatory`).
  - Desktop fine-pointer (`@custom-variant hover-fine`): Caption pills stay hidden at rest (`pillOpacity: "0"`) to keep the visual gallery calm and reveal cleanly on hover or keyboard `:focus-visible` (`pillOpacity: "1"`).

---

## 2. Before-vs-After Responsive Highlights

1. **`768×1024` Tablet Portrait**: Headline moved from an awkward single horizontal line (`574.5px` wide) to a balanced 2-line editorial stack (`We build brands and` / `grow businesses.`), paired with a rounded pill `Menu` trigger matching the hero pills.
2. **`360×800` Compact Android (Primary Lagos Mobile Target)**:
   - Pills moved from two stacked lines (`343.6px` & `399.6px`) to a single side-by-side row (`y = 327.6px`), lifting Tile 1 up by **`92px`** (`y = 503.6 → 411.6px`).
   - Client name `"Ama-Zuma Group"` no longer truncates to `"Ama-Zuma G..."` (`clientTruncated: false`); only secondary discipline gracefully elides where tight.
   - Gallery footer moved from 3 left-stacked rows pushed off screen (`bottom: 902.8px`) to a balanced 2-row layout fully above the fold (`bottom: 742.8px <= 800px`).
3. **`1440×900` Standard Desktop**: Tile 1 lifted `48px` (`bottom: 941.8 → 893.8px`) so 100% of Tile 1 and its hover caption pill sit inside the opening viewport, while `Services ⌄` chevron gap tightened from `~25px` to `6px` and header/hero pills achieved 100% visual symmetry.
4. **`844×390` Mobile Landscape**: `@custom-variant short-landscape` lifted CTAs up by `60px` (`y: 350.4 → 290.4px`), bringing the full copy stage, both pill CTAs, and the top edge of the work strip cleanly inside `390px` viewport height.
