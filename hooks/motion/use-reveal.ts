"use client";

import type { RefObject } from "react";
import { useRef } from "react";
import { resolveEase } from "@/lib/motion/easings";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { getRevealFromVars } from "@/lib/motion/presets";
import { ensureScrollTriggerRegistered } from "@/lib/motion/scroll-trigger";
import {
  MOTION_DURATIONS,
  MOTION_MEDIA_QUERIES,
  MOTION_RESPONSIVE_SCALE,
  resolveDevMarkers,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion/tokens";
import type { RevealOptions } from "@/lib/motion/types";

/**
 * Scoped editorial content reveal hook with automatic ScrollTrigger cleanup,
 * live responsive breakpoint adaptation via gsap.matchMedia(), and reduced-motion bypass.
 * Uses opacity (never visibility: hidden) so below-fold content remains reachable
 * via keyboard Tab, screen readers, and browser Find-in-Page.
 */
export function useReveal<T extends HTMLElement = HTMLElement>(
  ref: RefObject<T | null>,
  options: RevealOptions = {},
): void {
  const {
    direction = "up",
    distance,
    duration = MOTION_DURATIONS.editorial,
    delay = 0,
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
  const configSig = `${direction}|${distance ?? ""}|${duration}|${delay}|${ease}|${start}|${once}|${immediate}|${intensity}|${markers}`;
  const prevConfigSigRef = useRef(configSig);

  useGSAP(
    () => {
      ensureScrollTriggerRegistered();
      const element = ref.current;
      if (prevConfigSigRef.current !== configSig) {
        hasRevealedRef.current = false;
        prevConfigSigRef.current = configSig;
      }

      if (!element || disabled || simulateReducedMotion) {
        hasRevealedRef.current = false;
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

          // Skip dead once-only triggers for elements already scrolled past above the viewport
          if (once && !immediate && element.getBoundingClientRect().bottom < 0) {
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

          gsap.from(element, {
            ...fromVars,
            duration: resolvedDuration,
            delay,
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
                  trigger: element,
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
      scope: ref,
      dependencies: [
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
      ],
      revertOnUpdate: true,
    },
  );
}
