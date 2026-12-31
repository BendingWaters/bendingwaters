import type { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export type HeadingElement =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "div";

export type HeadingSize =
  | "hero"
  | "statement"
  | "h1"
  | "h2"
  | "subdisplay"
  | "h3"
  | "h4"
  | "h5"
  | "h6";

export type HeadingFont = "display" | "heading";

export type HeadingTone = "primary" | "secondary" | "muted";

const SIZE_CLASSES: Record<HeadingSize, string> = {
  hero: "text-hero",
  statement: "text-statement",
  h1: "text-h1",
  h2: "text-h2",
  subdisplay: "text-subdisplay",
  h3: "text-h3",
  h4: "text-h4",
  h5: "text-h5",
  h6: "text-h6",
};

const DEFAULT_FONT_BY_SIZE: Record<HeadingSize, HeadingFont> = {
  hero: "display",
  statement: "display",
  h1: "display",
  h2: "display",
  subdisplay: "display",
  h3: "heading",
  h4: "heading",
  h5: "heading",
  h6: "heading",
};

const FONT_CLASSES: Record<HeadingFont, string> = {
  display: "font-display font-normal",
  heading: "font-heading font-semibold",
};

const TONE_CLASSES: Record<HeadingTone, string> = {
  primary: "text-foreground",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
};

function resolveDefaultSize(as: HeadingElement): HeadingSize {
  if (
    as === "h1" ||
    as === "h2" ||
    as === "h3" ||
    as === "h4" ||
    as === "h5" ||
    as === "h6"
  ) {
    return as;
  }
  return "h2";
}

export type HeadingProps<T extends HeadingElement = "h2"> = {
  /** Semantic HTML element, independent of visual scale. */
  as?: T;
  /** Visual typography tier from the responsive fluid scale. */
  size?: HeadingSize;
  /** Font role override: Belleza display (400 only) or Montserrat heading (600). */
  font?: HeadingFont;
  tone?: HeadingTone;
  /** Balances line widths across wrapped editorial headlines. */
  balance?: boolean;
} & Omit<ComponentPropsWithRef<T>, "as" | "size" | "font" | "tone" | "balance">;

/**
 * Semantic heading primitive decoupling document outline (h1-h6) from visual scale.
 * Enforces Belleza Regular 400 (zero faux-bold synthesis) on display sizes and
 * Montserrat SemiBold on structural subheadings using monochromatic contrast.
 */
export function Heading<T extends HeadingElement = "h2">({
  as,
  size,
  font,
  tone = "primary",
  balance = true,
  className,
  children,
  ...props
}: HeadingProps<T>) {
  const tag = (as ?? "h2") as HeadingElement;
  const Component = tag as ElementType;
  const resolvedSize = size ?? resolveDefaultSize(tag);
  const resolvedFont = font ?? DEFAULT_FONT_BY_SIZE[resolvedSize];

  return (
    <Component
      className={cn(
        SIZE_CLASSES[resolvedSize],
        FONT_CLASSES[resolvedFont],
        TONE_CLASSES[tone],
        balance && "text-balance",
        "wrap-break-word",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

export type HeadingEmphasisElement = "span" | "em" | "strong";

export type HeadingEmphasisProps<T extends HeadingEmphasisElement = "span"> = {
  as?: T;
  weight?: "medium" | "semibold";
  tone?: "inherit" | "primary" | "secondary" | "muted";
} & Omit<ComponentPropsWithRef<T>, "as" | "weight" | "tone">;

const EMPHASIS_TONE_CLASSES = {
  inherit: "",
  primary: "text-foreground",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
} as const;

const EMPHASIS_WEIGHT_CLASSES = {
  medium: "font-medium",
  semibold: "font-semibold",
} as const;

/**
 * Inline Montserrat emphasis span optically calibrated (0.86em) to sit inside
 * Belleza display headlines without splitting a single semantic heading element.
 * Establishes hierarchy through typography, scale, and weight rather than colour.
 */
export function HeadingEmphasis<T extends HeadingEmphasisElement = "span">({
  as,
  weight = "medium",
  tone = "inherit",
  className,
  children,
  ...props
}: HeadingEmphasisProps<T>) {
  const Component = (as ?? "span") as ElementType;

  return (
    <Component
      className={cn(
        "font-heading not-italic text-[0.86em] tracking-tight",
        EMPHASIS_WEIGHT_CLASSES[weight],
        EMPHASIS_TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
