"use client";

import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";
import { useMotionCapabilities } from "@/hooks/motion/use-motion-preference";
import { resolveEase } from "@/lib/motion/easings";
import { ensureGsapCoreRegistered, gsap, useGSAP } from "@/lib/motion/gsap";
import { MAGNETIC_MAX_OFFSET, MOTION_DURATIONS } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";

export interface MagneticCtaProps {
  /** Maximum transform pull in pixels (clamped strictly <= 5px). */
  strength?: number;
  disabled?: boolean;
  simulateReducedMotion?: boolean;
  className?: string;
  children: ReactNode;
}

/**
 * Isolated WAAW goo.js-inspired restrained desktop fine-pointer magnetic CTA wrapper.
 * Measures a stationary outer hit wrapper while transforming an inner target via
 * gsap.quickTo (<= 5px), eliminating edge-oscillation feedback and layout thrash.
 * Disables automatically on touch screens and under prefers-reduced-motion.
 */
export function MagneticCta({
  strength = MAGNETIC_MAX_OFFSET,
  disabled = false,
  simulateReducedMotion = false,
  className,
  children,
}: MagneticCtaProps) {
  const boundsRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const cachedRectRef = useRef<DOMRect | null>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);

  const { prefersReducedMotion, isFinePointer, isDesktop } =
    useMotionCapabilities();
  const isActive =
    !disabled &&
    !simulateReducedMotion &&
    !prefersReducedMotion &&
    isFinePointer &&
    isDesktop;

  const maxPull = Math.min(Math.max(0, strength), MAGNETIC_MAX_OFFSET);

  useGSAP(
    () => {
      ensureGsapCoreRegistered();
      const target = targetRef.current;
      if (!target || !isActive) {
        quickXRef.current = null;
        quickYRef.current = null;
        cachedRectRef.current = null;
        if (target) {
          gsap.set(target, { clearProps: "transform" });
        }
        return;
      }

      quickXRef.current = gsap.quickTo(target, "x", {
        duration: MOTION_DURATIONS.standard,
        ease: resolveEase("easeEditorial"),
      });
      quickYRef.current = gsap.quickTo(target, "y", {
        duration: MOTION_DURATIONS.standard,
        ease: resolveEase("easeEditorial"),
      });

      return () => {
        quickXRef.current = null;
        quickYRef.current = null;
        cachedRectRef.current = null;
      };
    },
    {
      scope: boundsRef,
      dependencies: [isActive],
      revertOnUpdate: true,
    },
  );

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    if (!isActive || event.pointerType !== "mouse" || !boundsRef.current) {
      return;
    }
    // Cache stationary outer bounds once on pointer entry rather than per pointermove frame
    cachedRectRef.current = boundsRef.current.getBoundingClientRect();
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      !isActive ||
      event.pointerType !== "mouse" ||
      !quickXRef.current ||
      !quickYRef.current
    ) {
      return;
    }

    const rect =
      cachedRectRef.current ?? boundsRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) {
      return;
    }

    const relX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const relY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    quickXRef.current(Math.max(-1, Math.min(1, relX)) * maxPull);
    quickYRef.current(Math.max(-1, Math.min(1, relY)) * maxPull);
  };

  const handlePointerReset = () => {
    cachedRectRef.current = null;
    quickXRef.current?.(0);
    quickYRef.current?.(0);
  };

  return (
    <div
      ref={boundsRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerReset}
      onPointerCancel={handlePointerReset}
      onBlur={handlePointerReset}
      className={cn("inline-flex", className)}
    >
      <div ref={targetRef} className="inline-flex w-full">
        {children}
      </div>
    </div>
  );
}
