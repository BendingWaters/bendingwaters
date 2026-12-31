"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { useParallax } from "@/hooks/motion/use-parallax";
import type { ParallaxOptions } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

export interface ParallaxProps extends ParallaxOptions {
  className?: string;
  children: ReactNode;
}

/**
 * Bounded, overflow-clipped parallax wrapper that overscans inner media
 * automatically so no blank image edges appear during scroll.
 * Uses native scrolling only; disabled on mobile by default and under reduced motion.
 */
export function Parallax({
  className,
  children,
  distance,
  scrub,
  start,
  end,
  enableOnMobile,
  disabled,
  simulateReducedMotion,
  markers,
}: ParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useParallax(containerRef, {
    distance,
    scrub,
    start,
    end,
    enableOnMobile,
    disabled,
    simulateReducedMotion,
    markers,
  });

  return (
    <div
      ref={containerRef}
      className={cn("relative min-w-0 overflow-hidden", className)}
    >
      <div data-motion-parallax-target="" className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
