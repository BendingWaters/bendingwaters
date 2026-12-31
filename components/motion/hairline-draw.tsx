"use client";

import { useRef } from "react";
import { resolveEase } from "@/lib/motion/easings";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { ensureScrollTriggerRegistered } from "@/lib/motion/scroll-trigger";
import {
  MOTION_DURATIONS,
  MOTION_MEDIA_QUERIES,
  MOTION_RESPONSIVE_SCALE,
  resolveDevMarkers,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion/tokens";
import type { MotionEaseKey } from "@/lib/motion/types";
import { cn } from "@/lib/utils";

export interface HairlineDrawProps {
  tone?: "accent" | "subtle" | "strong";
  duration?: number;
  delay?: number;
  ease?: MotionEaseKey | string;
  start?: string;
  once?: boolean;
  immediate?: boolean;
  disabled?: boolean;
  simulateReducedMotion?: boolean;
  markers?: boolean;
  className?: string;
}

const STROKE_CLASSES = {
  accent: "text-foreground",
  subtle: "text-divider",
  strong: "text-border-strong",
} as const;

/**
 * WAAW-inspired architectural SVG hairline stroke draw using native pathLength="1"
 * (zero DrawSVGPlugin dependency). Uses Pure Black / monochromatic greyscale tokens
 * and renders complete immediately under reduced motion.
 */
export function HairlineDraw({
  tone = "accent",
  duration = MOTION_DURATIONS.extended,
  delay = 0,
  ease = "easeEditorial",
  start = SCROLL_TRIGGER_DEFAULTS.startEarly,
  once = true,
  immediate = false,
  disabled = false,
  simulateReducedMotion = false,
  markers = false,
  className,
}: HairlineDrawProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      ensureScrollTriggerRegistered();
      const root = containerRef.current;
      if (!root || disabled || simulateReducedMotion) {
        return;
      }

      const line = root.querySelector<SVGLineElement>("[data-hairline-path]");
      if (!line) {
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          allowMotion: MOTION_MEDIA_QUERIES.allowMotion,
          isCompact: MOTION_MEDIA_QUERIES.compact,
          reduceMotion: MOTION_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const isCompact = Boolean(context.conditions?.isCompact);
          if (context.conditions?.reduceMotion) {
            return;
          }

          const resolvedDuration = isCompact
            ? Number(
                (duration * MOTION_RESPONSIVE_SCALE.mobileDurationFactor).toFixed(
                  3,
                ),
              )
            : duration;

          gsap.fromTo(
            line,
            { strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              duration: resolvedDuration,
              delay,
              ease: resolveEase(ease),
              clearProps: once ? "strokeDashoffset" : undefined,
              scrollTrigger: immediate
                ? undefined
                : {
                    trigger: root,
                    start,
                    once,
                    toggleActions: once
                      ? SCROLL_TRIGGER_DEFAULTS.toggleActionsOnce
                      : SCROLL_TRIGGER_DEFAULTS.toggleActionsReplay,
                    markers: resolveDevMarkers(markers),
                    invalidateOnRefresh: true,
                  },
            },
          );
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [
        duration,
        delay,
        ease,
        start,
        once,
        immediate,
        disabled,
        simulateReducedMotion,
        markers,
      ],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn("w-full overflow-hidden", STROKE_CLASSES[tone], className)}
    >
      <svg
        viewBox="0 0 1000 2"
        preserveAspectRatio="none"
        className="block h-0.5 w-full"
      >
        <line
          data-hairline-path=""
          x1="0"
          y1="1"
          x2="1000"
          y2="1"
          stroke="currentColor"
          strokeWidth="2"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={0}
        />
      </svg>
    </div>
  );
}
