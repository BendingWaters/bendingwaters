"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { useTextReveal } from "@/hooks/motion/use-text-reveal";
import type { TextRevealOptions } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

export interface TextRevealProps extends TextRevealOptions {
  className?: string;
  children: ReactNode;
}

/**
 * Accessible typography reveal leaf wrapper using GSAP 3.15.1 SplitText.
 * Preserves semantic <Heading> and nested inline <HeadingEmphasis> elements,
 * supports responsive re-splitting (autoSplit), and reverts cleanly on completion/cleanup.
 */
export function TextReveal({
  className,
  children,
  mode,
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
  targetSelector,
}: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useTextReveal(ref, {
    mode,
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
    targetSelector,
  });

  return (
    <div ref={ref} className={cn("min-w-0", className)}>
      {children}
    </div>
  );
}
