import type { ComponentPropsWithoutRef, Ref } from "react";
import { cn } from "@/lib/utils";

export type DividerOrientation = "horizontal" | "vertical";
export type DividerTone = "subtle" | "strong";
export type DividerAccent = "none" | "start" | "center";

export interface DividerProps extends ComponentPropsWithoutRef<"hr"> {
  orientation?: DividerOrientation;
  tone?: DividerTone;
  /** Optional 40px Pure Black architectural anchor rule along horizontal dividers. */
  accent?: DividerAccent;
  ref?: Ref<HTMLHRElement>;
}

/**
 * Crisp 1px monochromatic graphic rule separating editorial rows and chapters.
 */
export function Divider({
  orientation = "horizontal",
  tone = "subtle",
  accent = "none",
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

  if (accent === "none") {
    return (
      <hr
        ref={ref}
        className={cn("h-px w-full border-0", lineColor, className)}
        {...props}
      />
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      className={cn("relative flex w-full items-center", className)}
    >
      <span className={cn("h-px w-full", lineColor)} aria-hidden="true" />
      <span
        aria-hidden="true"
        className={cn(
          "absolute h-0.5 w-10 bg-foreground",
          accent === "center" ? "left-1/2 -translate-x-1/2" : "left-0",
        )}
      />
    </div>
  );
}
