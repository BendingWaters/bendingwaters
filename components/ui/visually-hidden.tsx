import type { ComponentPropsWithoutRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export interface VisuallyHiddenProps extends ComponentPropsWithoutRef<"span"> {
  as?: "span" | "div" | "p";
  /**
   * When true, becomes visibly revealed when focused via keyboard
   * (useful for Skip-to-Content landmarks).
   */
  focusable?: boolean;
}

/**
 * Accessible visually hidden content utility keeping semantic labels
 * available to assistive technologies without affecting visual layout.
 */
export function VisuallyHidden({
  as = "span",
  focusable = false,
  className,
  children,
  ...props
}: VisuallyHiddenProps) {
  const Component: ElementType = as;

  return (
    <Component
      className={cn(focusable ? "skip-link" : "sr-only", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
