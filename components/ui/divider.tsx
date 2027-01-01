import type { ComponentPropsWithoutRef, Ref } from "react";
import { cn } from "@/lib/utils";

export type DividerOrientation = "horizontal" | "vertical";
export type DividerTone = "subtle" | "strong";

export interface DividerProps extends ComponentPropsWithoutRef<"hr"> {
  orientation?: DividerOrientation;
  tone?: DividerTone;
  ref?: Ref<HTMLHRElement>;
}

/**
 * Clean 1px structural divider separating distinct editorial chapters and rows.
 * Strictly structural — never carries short decorative accent strokes.
 */
export function Divider({
  orientation = "horizontal",
  tone = "subtle",
  className,
  ref,
  ...props
}: DividerProps) {
  const lineColor = tone === "strong" ? "bg-border-strong" : "bg-divider";

  if (orientation === "vertical") {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn("w-px self-stretch shrink-0", lineColor, className)}
      />
    );
  }

  return (
    <hr
      ref={ref}
      className={cn("h-px w-full border-0", lineColor, className)}
      {...props}
    />
  );
}
