"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { useReveal } from "@/hooks/motion/use-reveal";
import type { RevealOptions } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

export interface RevealProps extends RevealOptions {
  as?: "div" | "article" | "section" | "li" | "aside";
  className?: string;
  children: ReactNode;
}

/**
 * Progressive-enhancement editorial reveal leaf wrapper.
 * Server Components can pass SSR children directly inside <Reveal> without
 * converting the parent route or section into a Client Component.
 */
export function Reveal({
  as = "div",
  className,
  children,
  direction,
  distance,
  duration,
  delay,
  ease,
  start,
  once,
  immediate,
  disabled,
  intensity,
  simulateReducedMotion,
  markers,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useReveal(ref, {
    direction,
    distance,
    duration,
    delay,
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
    case "article":
      return (
        <article ref={ref} className={classes}>
          {children}
        </article>
      );
    case "section":
      return (
        <section ref={ref} className={classes}>
          {children}
        </section>
      );
    case "aside":
      return (
        <aside ref={ref} className={classes}>
          {children}
        </aside>
      );
    case "li":
      return (
        <li ref={ref as React.RefObject<HTMLLIElement | null>} className={classes}>
          {children}
        </li>
      );
    default:
      return (
        <div ref={ref as React.RefObject<HTMLDivElement | null>} className={classes}>
          {children}
        </div>
      );
  }
}
