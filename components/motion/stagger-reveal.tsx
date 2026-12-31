"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { useStaggerReveal } from "@/hooks/motion/use-stagger-reveal";
import type { StaggerRevealOptions } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

export interface StaggerRevealProps extends StaggerRevealOptions {
  as?: "div" | "ul" | "ol" | "section";
  className?: string;
  children: ReactNode;
}

/**
 * Scoped staggered reveal container targeting [data-motion-item] descendants
 * (or a custom itemSelector) with automatic total-stagger capping.
 * Pair with the Server Component <StaggerItem> from components/motion/stagger-item.tsx.
 */
export function StaggerReveal({
  as = "div",
  className,
  children,
  itemSelector,
  direction,
  distance,
  duration,
  delay,
  stagger,
  maxTotalStagger,
  ease,
  start,
  once,
  immediate,
  disabled,
  intensity,
  simulateReducedMotion,
  markers,
}: StaggerRevealProps) {
  const ref = useRef<HTMLElement>(null);

  useStaggerReveal(ref, {
    itemSelector,
    direction,
    distance,
    duration,
    delay,
    stagger,
    maxTotalStagger,
    ease,
    start,
    once,
    immediate,
    disabled,
    intensity,
    simulateReducedMotion,
    markers,
  });

  const classes = cn("min-w-0", className);

  switch (as) {
    case "ul":
      return (
        <ul ref={ref as React.RefObject<HTMLUListElement | null>} className={classes}>
          {children}
        </ul>
      );
    case "ol":
      return (
        <ol ref={ref as React.RefObject<HTMLOListElement | null>} className={classes}>
          {children}
        </ol>
      );
    case "section":
      return (
        <section ref={ref} className={classes}>
          {children}
        </section>
      );
    default:
      return (
        <div ref={ref as React.RefObject<HTMLDivElement | null>} className={classes}>
          {children}
        </div>
      );
  }
}
