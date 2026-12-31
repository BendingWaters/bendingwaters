import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface StaggerItemProps {
  as?: "div" | "li" | "article";
  className?: string;
  children: ReactNode;
}

/**
 * Pure React Server Component child marker paired with <StaggerReveal>.
 * Keeps child markup server-rendered without introducing unnecessary client boundaries.
 */
export function StaggerItem({
  as = "div",
  className,
  children,
}: StaggerItemProps) {
  const Component: ElementType = as;

  return (
    <Component data-motion-item="" className={cn("min-w-0", className)}>
      {children}
    </Component>
  );
}
