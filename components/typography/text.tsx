import type { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export type TextElement = "p" | "span" | "div" | "figcaption" | "li";

export type TextVariant =
  | "lead"
  | "body-lg"
  | "body"
  | "body-sm"
  | "caption"
  | "meta";

export type TextTone =
  | "primary"
  | "secondary"
  | "muted"
  | "success"
  | "warning"
  | "error";

export type TextMeasure = "none" | "narrow" | "prose" | "wide";

const VARIANT_CLASSES: Record<TextVariant, string> = {
  lead: "font-body text-lead font-normal",
  "body-lg": "font-body text-body-lg font-normal",
  body: "font-body text-body font-normal",
  "body-sm": "font-body text-body-sm font-normal",
  caption: "font-body text-caption font-normal",
  meta: "font-body text-meta font-medium tabular-nums",
};

const TONE_CLASSES: Record<TextTone, string> = {
  primary: "text-text-primary",
  secondary: "text-text-secondary",
  muted: "text-text-muted",
  success: "text-success",
  warning: "text-warning",
  error: "text-error",
};

const MEASURE_CLASSES: Record<TextMeasure, string> = {
  none: "",
  narrow: "measure-narrow",
  prose: "measure-prose",
  wide: "measure-wide",
};

export type TextProps<T extends TextElement = "p"> = {
  as?: T;
  variant?: TextVariant;
  tone?: TextTone;
  measure?: TextMeasure;
  pretty?: boolean;
} & Omit<ComponentPropsWithRef<T>, "as" | "variant" | "tone" | "measure" | "pretty">;

/**
 * Reusable Inter body and supporting typography primitive.
 * Consumes light-only monochromatic semantic tokens (`#171717` primary, `#525252` secondary, `#666666` muted).
 */
export function Text<T extends TextElement = "p">({
  as,
  variant = "body",
  tone,
  measure = "none",
  pretty = true,
  className,
  children,
  ...props
}: TextProps<T>) {
  const Component = (as ?? "p") as ElementType;
  const resolvedTone =
    tone ?? (variant === "caption" || variant === "meta" ? "muted" : "secondary");

  return (
    <Component
      className={cn(
        VARIANT_CLASSES[variant],
        TONE_CLASSES[resolvedTone],
        MEASURE_CLASSES[measure],
        pretty && "text-pretty",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
