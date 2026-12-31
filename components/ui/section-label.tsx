import type { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export type SectionLabelElement = "p" | "span" | "div";
export type SectionLabelTone = "primary" | "secondary" | "muted";
export type SectionLabelMarker = "none" | "bar" | "square";

const TONE_CLASSES: Record<SectionLabelTone, string> = {
  primary: "text-foreground",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
};

export type SectionLabelProps<T extends SectionLabelElement = "p"> = {
  as?: T;
  /** Optional structural index marker (e.g., "01", "02") rendered in tabular numerals. */
  index?: string;
  tone?: SectionLabelTone;
  marker?: SectionLabelMarker;
} & Omit<ComponentPropsWithRef<T>, "as" | "index" | "tone" | "marker">;

/**
 * Tracked uppercase Montserrat section eyebrow / coordinate marker.
 * Establishes editorial hierarchy through Pure Black markers, tracking, and
 * WCAG 2.2 AA monochromatic contrast without coloured UI accents.
 */
export function SectionLabel<T extends SectionLabelElement = "p">({
  as,
  index,
  tone = "secondary",
  marker = "none",
  className,
  children,
  ...props
}: SectionLabelProps<T>) {
  const Component = (as ?? "p") as ElementType;

  return (
    <Component
      className={cn(
        "inline-flex items-center gap-2.5 font-heading text-label font-semibold uppercase",
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
      {marker === "bar" && (
        <span
          aria-hidden="true"
          className="inline-block h-0.5 w-6 shrink-0 bg-foreground"
        />
      )}
      {marker === "square" && (
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 shrink-0 bg-foreground"
        />
      )}
      {index ? (
        <span className="inline-flex items-center gap-2 tabular-nums text-foreground">
          <span>{index}</span>
          <span aria-hidden="true" className="text-medium-grey">
            /
          </span>
        </span>
      ) : null}
      <span>{children}</span>
    </Component>
  );
}
