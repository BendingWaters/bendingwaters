"use client";

import type { RefObject } from "react";
import { useRef } from "react";
import { resolveEase } from "@/lib/motion/easings";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { getRevealFromVars } from "@/lib/motion/presets";
import { ensureScrollTriggerRegistered } from "@/lib/motion/scroll-trigger";
import {
  MAX_STAGGER_TOTAL,
  MOTION_DURATIONS,
  MOTION_MEDIA_QUERIES,
  MOTION_RESPONSIVE_SCALE,
  MOTION_STAGGERS,
  resolveCappedStagger,
  resolveDevMarkers,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion/tokens";
import type { StaggerRevealOptions } from "@/lib/motion/types";

/**
 * Scoped staggered entrance hook for structured content groups (service rows,
 * portfolio grids, editorial lists). Automatically caps total stagger spread on
 * large groups and simplifies motion on compact viewports.
 */
export function useStaggerReveal<T extends HTMLElement = HTMLElement>(
  containerRef: RefObject<T | null>,
  options: StaggerRevealOptions = {},
): void {
  const {
    itemSelector = "[data-motion-item]",
    direction = "up",
    distance,
    duration = MOTION_DURATIONS.editorial,
    delay = 0,
    stagger = MOTION_STAGGERS.element,
    maxTotalStagger = MAX_STAGGER_TOTAL,
    ease = "easeEditorial",
    start = SCROLL_TRIGGER_DEFAULTS.start,
    once = SCROLL_TRIGGER_DEFAULTS.once,
    immediate = false,
    disabled = false,
    intensity = "full",
    simulateReducedMotion = false,
    markers = false,
  } = options;

  const hasRevealedRef = useRef(false);
  const configSig = `${itemSelector}|${direction}|${distance ?? ""}|${duration}|${delay}|${stagger}|${maxTotalStagger}|${ease}|${start}|${once}|${immediate}|${intensity}|${markers}`;
  const prevConfigSigRef = useRef(configSig);

  useGSAP(
    () => {
      ensureScrollTriggerRegistered();
      const container = containerRef.current;
      if (prevConfigSigRef.current !== configSig) {
        hasRevealedRef.current = false;
        prevConfigSigRef.current = configSig;
      }

      if (!container || disabled || simulateReducedMotion) {
        hasRevealedRef.current = false;
        return;
      }

      const items = Array.from(container.querySelectorAll<HTMLElement>(itemSelector));
      if (items.length === 0) {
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
          const reduceMotion = Boolean(context.conditions?.reduceMotion);

          if (reduceMotion || (once && hasRevealedRef.current)) {
            return;
          }

          if (once && !immediate && container.getBoundingClientRect().bottom < 0) {
            hasRevealedRef.current = true;
            return;
          }

          const fromVars = getRevealFromVars(direction, {
            distance,
            isCompact,
            intensity,
          });

          const resolvedDuration = isCompact
            ? Number(
                (duration * MOTION_RESPONSIVE_SCALE.mobileDurationFactor).toFixed(
                  3,
                ),
              )
            : duration;

          const responsiveStagger = isCompact
            ? stagger * MOTION_RESPONSIVE_SCALE.mobileStaggerFactor
            : stagger;

          const cappedStagger = resolveCappedStagger(
            responsiveStagger,
            items.length,
            maxTotalStagger,
          );

          gsap.from(items, {
            ...fromVars,
            duration: resolvedDuration,
            delay,
            stagger: cappedStagger,
            ease: resolveEase(ease),
            clearProps: once ? "transform,opacity" : undefined,
            onComplete: once
              ? () => {
                  hasRevealedRef.current = true;
                }
              : undefined,
            scrollTrigger: immediate
              ? undefined
              : {
                  trigger: container,
                  start,
                  once,
                  toggleActions: once
                    ? SCROLL_TRIGGER_DEFAULTS.toggleActionsOnce
                    : SCROLL_TRIGGER_DEFAULTS.toggleActionsReplay,
                  markers: resolveDevMarkers(markers),
                  invalidateOnRefresh: true,
                },
          });
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [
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
      ],
      revertOnUpdate: true,
    },
  );
}
