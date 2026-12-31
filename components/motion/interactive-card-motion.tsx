"use client";

import type { FocusEvent, ReactNode } from "react";
import { useRef } from "react";
import { useMotionPreference } from "@/hooks/motion/use-motion-preference";
import { resolveEase } from "@/lib/motion/easings";
import { ensureGsapCoreRegistered, gsap, useGSAP } from "@/lib/motion/gsap";
import { MOTION_DURATIONS } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";

export interface InteractiveCardMotionProps {
  disabled?: boolean;
  /** Disables GSAP micro-choreography (falls back to static clean icon state). */
  simulateReducedMotion?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * WAAW glass-motion-inspired full-card interactive wrapper.
 * Triggers coordinated SVG layer micro-choreography on BOTH mouse pointerenter
 * AND keyboard focus entry across descendant [data-rig-layer] elements.
 * Uses lean core GSAP registration (never bundles ScrollTrigger or SplitText).
 */
export function InteractiveCardMotion({
  disabled = false,
  simulateReducedMotion = false,
  className,
  children,
}: InteractiveCardMotionProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const prefersReducedMotion = useMotionPreference();
  const isInactive = disabled || prefersReducedMotion || simulateReducedMotion;

  const { contextSafe } = useGSAP(
    () => {
      ensureGsapCoreRegistered();
      return () => {
        activeTlRef.current?.kill();
        activeTlRef.current = null;
      };
    },
    {
      scope: cardRef,
      dependencies: [isInactive],
      revertOnUpdate: true,
    },
  );

  const triggerRig = () => {
    if (isInactive || !cardRef.current) {
      return;
    }

    const runInContext = contextSafe(() => {
      const card = cardRef.current;
      if (!card) {
        return;
      }

      const layers = card.querySelectorAll<SVGElement>("[data-rig-layer]");
      if (layers.length === 0) {
        return;
      }

      activeTlRef.current?.kill();

      const tl = gsap.timeline({ defaults: { overwrite: "auto" } });
      tl.to(layers, {
        y: (index) => (index % 2 === 0 ? -3 : 2),
        x: (index) => (index === 0 ? 0 : index * 1.5),
        rotation: (index) => (index % 2 === 0 ? -4 : 4),
        transformOrigin: "50% 50%",
        duration: MOTION_DURATIONS.fast,
        stagger: 0.04,
        ease: resolveEase("easeFunctional"),
      }).to(layers, {
        x: 0,
        y: 0,
        rotation: 0,
        duration: MOTION_DURATIONS.standard,
        stagger: 0.04,
        ease: resolveEase("easeEditorial"),
        clearProps: "transform",
      });

      activeTlRef.current = tl;
    });

    runInContext();
  };

  const handleFocus = (event: FocusEvent<HTMLDivElement>) => {
    // Only trigger when focus enters the card from outside (not between sibling controls inside)
    if (!cardRef.current?.contains(event.relatedTarget as Node | null)) {
      triggerRig();
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          triggerRig();
        }
      }}
      onFocus={handleFocus}
      className={cn("min-w-0", className)}
    >
      {children}
    </div>
  );
}
