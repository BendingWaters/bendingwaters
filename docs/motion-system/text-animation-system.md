# Text Animation System — Bending Waters Africa

- **Implementation**: `hooks/motion/use-text-reveal.ts` + `components/motion/text-reveal.tsx` + `lib/motion/split-text.ts`
- **Engine**: Verified GSAP `3.15.1` **`SplitText`** (`aria: "auto"`, `mask: "lines"`, `deepSlice: true`, `autoSplit: true`).

---

## 1. Five Supported Text Reveal Patterns

| Pattern | `mode` Prop | Visual Choreography | Best Application | Mobile & Reduced-Motion Behaviour |
| --- | :---: | --- | --- | --- |
| **Pattern A — Masked Line Reveal** *(Default)* | `"lines"` | Each wrapped line rises (`yPercent: 108 → 0`, `opacity: 0 → 1`) from an `overflow: clip` baseline mask (`stagger: 0.09s`). | Major **Belleza** display headlines, section `<h2>` statements, editorial chapters. | Faster compact timing (`× 0.78`); static unsplit DOM under reduced motion. |
| **Pattern B — Word Stagger** | `"words"` | Sequential word rise (`y: 20px → 0`, `stagger: 0.045s`). | Short brand manifestos & concise callouts. | Shorter travel (`× 0.62`); static under reduced motion. |
| **Pattern C — Character Reveal** | `"chars"` | Crisp staggered character entrance (`y: 16px → 0`, `stagger: 0.022s`, total capped `≤ 0.48s`). | Short signature phrases (`≤ ~35` chars) ONLY. | **Automatically simplifies to `"words"` on compact/mobile (`< 1024px`)**; static under reduced motion. |
| **Pattern D — Supporting Paragraph Entrance** | `"block"` | Single subtle fade-up (`y: 16px → 0`, `opacity: 0 → 1`) with **zero DOM splitting**. | Lead paragraphs & concise section intros. *(Never apply to `/blog/[slug]` long-form prose!)* | Compact `10px` travel; static under reduced motion. |
| **Pattern E — Mixed-Font Single Heading Reveal** | `"lines"` / `"words"` | Splits Belleza headlines containing inline Montserrat `<HeadingEmphasis>` across line wraps via `deepSlice: true` without breaking inline styles or heading semantics. | Flagship brand theses & hero sub-chapters. | Identical responsive/reduced-motion safety. |

---

## 2. Accessibility, Font Loading & Clean DOM Reversion

1. **Single Semantic Heading Preserved**: `<TextReveal>` never creates duplicate `<h1>`/`<h2>` tags. `SplitText` runs with `aria: "auto"`, preserving the full plain-text string in `aria-label` on the original heading and marking temporary split spans `aria-hidden="true"` so screen readers read one seamless sentence.
2. **Automatic Revert on `once: true` Completion**:
   - While waiting to enter the viewport, `autoSplit: true` handles late webfont swaps (`document.fonts` `loadingdone`) and viewport resizes automatically.
   - As soon as a one-shot (`once: true`) animation finishes, `onComplete` calls **`self.revert()`**, restoring the exact original heading HTML, disconnecting the internal `ResizeObserver` and font listener, removing `overflow: clip` masks, and restoring native text selection cleanly.
3. **Belleza Tight-Leading Descender Protection**:
   - Because Phase 08 sets `Belleza` display scales at tight line-heights (`1.02–1.06`), `"lines"` mode applies `linesClass: "pb-[0.1em] -mb-[0.1em]"` during the reveal so descenders (`g`, `p`, `y`, `q`, `j`) are never clipped inside the mask, before reverting completely on completion.
4. **Never Delay LCP `<h1>`**:
   - Above-the-fold primary hero `<h1>` headlines must ship visible at `opacity: 1` in SSR HTML and must **not** be gated behind long scroll or character delays.

---

## 3. Usage Example

```tsx
import { TextReveal } from "@/components/motion/text-reveal";
import { Heading, HeadingEmphasis } from "@/components/typography/heading";

export function ManifestoHeading() {
  return (
    <TextReveal mode="lines" ease="easeEditorial">
      <Heading as="h2" size="statement">
        Strategic growth{" "}
        <HeadingEmphasis weight="semibold" tone="accent">
          infrastructure
        </HeadingEmphasis>{" "}
        built for lasting outcomes.
      </Heading>
    </TextReveal>
  );
}
```
