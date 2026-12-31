import type { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export type EditorialGridVariant =
  | "12"
  | "2-col"
  | "3-col"
  | "asymmetric-4-8"
  | "asymmetric-5-7"
  | "asymmetric-13-10"
  | "index-split"
  | "split-screen"
  | "auto-fit";

export type EditorialGridGap =
  | "none"
  | "media"
  | "compact"
  | "default"
  | "editorial";

export type EditorialGridAlign =
  | "start"
  | "center"
  | "end"
  | "stretch"
  | "baseline";

const VARIANT_CLASSES: Record<EditorialGridVariant, string> = {
  "12": "grid-cols-4 md:grid-cols-8 lg:grid-cols-12",
  "2-col": "grid-cols-1 md:grid-cols-2",
  "3-col": "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  "asymmetric-4-8": "grid-cols-1 lg:grid-asymmetric-4-8",
  "asymmetric-5-7": "grid-cols-1 lg:grid-asymmetric-5-7",
  "asymmetric-13-10": "grid-cols-1 lg:grid-asymmetric-13-10",
  "index-split":
    "grid-cols-1 md:grid-index-split-tablet lg:grid-index-split-desktop",
  "split-screen": "grid-cols-1 lg:grid-cols-2",
  "auto-fit": "grid-auto-fit",
};

const GAP_CLASSES: Record<EditorialGridGap, string> = {
  none: "gap-0",
  media: "gap-media",
  compact: "gap-component",
  default: "gap-grid",
  editorial: "gap-editorial",
};

const ALIGN_CLASSES: Record<EditorialGridAlign, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
};

export type GridElement = "div" | "ul" | "ol" | "section" | "article";

export type EditorialGridProps<T extends GridElement = "div"> = {
  as?: T;
  variant?: EditorialGridVariant;
  gap?: EditorialGridGap;
  align?: EditorialGridAlign;
} & Omit<ComponentPropsWithRef<T>, "as" | "variant" | "gap" | "align">;

/**
 * Responsive native CSS Grid foundation supporting WAAW-inspired asymmetric
 * spreads, index-anchored narrative splits, tight gallery grids, and 4/8/12-col layouts.
 */
export function EditorialGrid<T extends GridElement = "div">({
  as,
  variant = "12",
  gap = "default",
  align = "stretch",
  className,
  children,
  ...props
}: EditorialGridProps<T>) {
  const Component = (as ?? "div") as ElementType;

  return (
    <Component
      className={cn(
        "grid min-w-0",
        VARIANT_CLASSES[variant],
        GAP_CLASSES[gap],
        ALIGN_CLASSES[align],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

type MobileSpan = 1 | 2 | 3 | 4 | "full";
type TabletSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | "full";
type DesktopSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | "full";
type DesktopStart = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

const SPAN_BASE: Record<MobileSpan, string> = {
  1: "col-span-1",
  2: "col-span-2",
  3: "col-span-3",
  4: "col-span-4",
  full: "col-span-full",
};

const SPAN_MD: Record<TabletSpan, string> = {
  1: "md:col-span-1",
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
  5: "md:col-span-5",
  6: "md:col-span-6",
  7: "md:col-span-7",
  8: "md:col-span-8",
  full: "md:col-span-full",
};

const SPAN_LG: Record<DesktopSpan, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
  9: "lg:col-span-9",
  10: "lg:col-span-10",
  11: "lg:col-span-11",
  12: "lg:col-span-12",
  full: "lg:col-span-full",
};

const START_LG: Record<DesktopStart, string> = {
  1: "lg:col-start-1",
  2: "lg:col-start-2",
  3: "lg:col-start-3",
  4: "lg:col-start-4",
  5: "lg:col-start-5",
  6: "lg:col-start-6",
  7: "lg:col-start-7",
  8: "lg:col-start-8",
  9: "lg:col-start-9",
  10: "lg:col-start-10",
  11: "lg:col-start-11",
  12: "lg:col-start-12",
};

export type GridItemElement = "div" | "li" | "article" | "aside";

export type GridItemProps<T extends GridItemElement = "div"> = {
  as?: T;
  span?: MobileSpan;
  mdSpan?: TabletSpan;
  lgSpan?: DesktopSpan;
  lgStart?: DesktopStart;
} & Omit<ComponentPropsWithRef<T>, "as" | "span" | "mdSpan" | "lgSpan" | "lgStart">;

/**
 * Optional grid column span & offset helper for 4/8/12-column EditorialGrid tracks.
 */
export function GridItem<T extends GridItemElement = "div">({
  as,
  span,
  mdSpan,
  lgSpan,
  lgStart,
  className,
  children,
  ...props
}: GridItemProps<T>) {
  const Component = (as ?? "div") as ElementType;

  return (
    <Component
      className={cn(
        "min-w-0",
        span !== undefined && SPAN_BASE[span],
        mdSpan !== undefined && SPAN_MD[mdSpan],
        lgSpan !== undefined && SPAN_LG[lgSpan],
        lgStart !== undefined && START_LG[lgStart],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
