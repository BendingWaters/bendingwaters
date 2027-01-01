import type { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export type SectionLabelElement = "p" | "span" | "div";
export type SectionLabelTone = "primary" | "secondary" | "muted";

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
} & Omit<ComponentPropsWithRef<T>, "as" | "index" | "tone">;

/**
 * Tracked uppercase Montserrat section eyebrow / coordinate label.
 * Relies strictly on typography, tracking, alignment, and monochromatic contrast
 * — never decorative horizontal strokes, bars, dots, or geometric shapes.
 */
export function SectionLabel<T extends SectionLabelElement = "p">({
  as,
  index,
  tone = "secondary",
  className,
  children,
  ...props
}: SectionLabelProps<T>) {
  const Component = (as ?? "p") as ElementType;

  return (
    <Component
      className={cn(
        "inline-flex items-center gap-2 font-heading text-label font-semibold uppercase",
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    >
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
