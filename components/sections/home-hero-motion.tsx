"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { useHeroMotion } from "@/hooks/motion/use-hero-motion";
import { cn } from "@/lib/utils";

export interface HomeHeroMotionProps {
  className?: string;
  children: ReactNode;
}

/**
 * Narrow `"use client"` motion boundary for the Production Homepage Hero.
 * Receives Server-Component-rendered hero content as `children` so 100% of
 * headings, positioning copy, links, and media remain pure SSR HTML.
 */
export function HomeHeroMotion({ className, children }: HomeHeroMotionProps) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useHeroMotion(scopeRef);

  return (
    <div ref={scopeRef} className={cn("min-w-0", className)}>
      {children}
    </div>
  );
}
