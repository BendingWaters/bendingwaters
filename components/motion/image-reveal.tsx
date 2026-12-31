"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { useImageReveal } from "@/hooks/motion/use-image-reveal";
import type { ImageRevealOptions } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

export interface ImageRevealProps extends ImageRevealOptions {
  className?: string;
  children: ReactNode;
}

/**
 * WAAW-inspired architectural media reveal wrapper built to compose seamlessly
 * around Phase 08's <MediaFrame> without altering aspect ratios or inducing CLS.
 */
export function ImageReveal({
  className,
  children,
  variant,
  duration,
  delay,
  ease,
  initialScale,
  revealCaption,
  start,
  once,
  immediate,
  disabled,
  intensity,
  simulateReducedMotion,
  markers,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useImageReveal(ref, {
    variant,
    duration,
    delay,
    ease,
    initialScale,
    revealCaption,
    start,
    once,
    immediate,
    disabled,
    intensity,
    simulateReducedMotion,
    markers,
  });

  return (
    <div ref={ref} className={cn("min-w-0 overflow-hidden", className)}>
      {children}
    </div>
  );
}
