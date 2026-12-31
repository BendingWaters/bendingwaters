"use client";

import type { RefObject } from "react";
import { resolveEase } from "@/lib/motion/easings";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { computeParallaxScale } from "@/lib/motion/presets";
import { ensureScrollTriggerRegistered } from "@/lib/motion/scroll-trigger";
import {
  MOTION_MEDIA_QUERIES,
  MOTION_PARALLAX,
  resolveDevMarkers,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion/tokens";
import type { ParallaxOptions } from "@/lib/motion/types";

/**
 * Restrained scroll-linked parallax hook using native browser scrolling.
 * Dynamically recalculates scale overscan on resize/refresh so no blank image edges appear,
 * disables on mobile by default, and removes motion completely under prefers-reduced-motion.
 */
export function useParallax<T extends HTMLElement = HTMLElement>(
  containerRef: RefObject<T | null>,
  options: ParallaxOptions = {},
): void {
  const {
    distance = MOTION_PARALLAX.subtle,
    scrub = MOTION_PARALLAX.defaultScrub,
    start = SCROLL_TRIGGER_DEFAULTS.parallaxStart,
    end = SCROLL_TRIGGER_DEFAULTS.parallaxEnd,
    enableOnMobile = false,
    disabled = false,
    simulateReducedMotion = false,
    markers = false,
  } = options;

  useGSAP(
    () => {
      ensureScrollTriggerRegistered();
      const container = containerRef.current;
      const clampedDistance = Math.min(
        Math.abs(distance),
        MOTION_PARALLAX.maxDistance,
      );

      if (
        !container ||
        disabled ||
        simulateReducedMotion ||
        clampedDistance === 0
      ) {
        return;
      }

      const target = container.querySelector<HTMLElement>(
        "[data-motion-parallax-target]",
      );
      if (!target) {
        return;
      }

      const mm = gsap.matchMedia();

      mm.add(
        {
          allowMotion: MOTION_MEDIA_QUERIES.allowMotion,
          isDesktop: MOTION_MEDIA_QUERIES.desktop,
          reduceMotion: MOTION_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.isDesktop);
          const reduceMotion = Boolean(context.conditions?.reduceMotion);

          if (reduceMotion || (!isDesktop && !enableOnMobile)) {
            return;
          }

          const effectiveDistance = isDesktop
            ? clampedDistance
            : Math.round(clampedDistance * 0.5);
          const halfTravel = effectiveDistance / 2;

          const getDynamicScale = () =>
            computeParallaxScale(
              effectiveDistance,
              container.offsetHeight || 400,
            );

          // Apply initial overscan and keep it synchronized dynamically on viewport refresh
          gsap.set(target, { scale: getDynamicScale() });

          gsap.fromTo(
            target,
            { y: -halfTravel },
            {
              y: halfTravel,
              ease: resolveEase("easeLinear"),
              scrollTrigger: {
                trigger: container,
                start,
                end,
                scrub,
                markers: resolveDevMarkers(markers),
                invalidateOnRefresh: true,
                onRefresh: () => {
                  gsap.set(target, { scale: getDynamicScale() });
                },
              },
            },
          );
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [
        distance,
        scrub,
        start,
        end,
        enableOnMobile,
        disabled,
        simulateReducedMotion,
        markers,
      ],
      revertOnUpdate: true,
    },
  );
}
