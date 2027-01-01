"use client";

import type { RefObject } from "react";
import { useRef } from "react";
import { resolveEase } from "@/lib/motion/easings";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { getImageClipVars } from "@/lib/motion/presets";
import { ensureScrollTriggerRegistered } from "@/lib/motion/scroll-trigger";
import {
  MOTION_DISTANCES,
  MOTION_DURATIONS,
  MOTION_MEDIA_QUERIES,
  MOTION_RESPONSIVE_SCALE,
  resolveDevMarkers,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion/tokens";
import type { ImageRevealOptions } from "@/lib/motion/types";

/**
 * Architectural WAAW-inspired media reveal hook combining clip-path curtain masks,
 * inner counter-scale settle (1.07 -> 1.0), and optional synchronized caption reveal.
 * Never mutates layout dimensions (CLS = 0) and never hides content via visibility: hidden.
 */
export function useImageReveal<T extends HTMLElement = HTMLElement>(
  containerRef: RefObject<T | null>,
  options: ImageRevealOptions = {},
): void {
  const {
    variant = "curtain-down",
    duration = MOTION_DURATIONS.editorial,
    delay = 0,
    ease = "easeEditorial",
    initialScale = 1.07,
    revealCaption = true,
    start = SCROLL_TRIGGER_DEFAULTS.startFocused,
    once = SCROLL_TRIGGER_DEFAULTS.once,
    immediate = false,
    disabled = false,
    intensity = "full",
    simulateReducedMotion = false,
    markers = false,
  } = options;

  const hasRevealedRef = useRef(false);
  const configSig = `${variant}|${duration}|${delay}|${ease}|${initialScale}|${revealCaption}|${start}|${once}|${immediate}|${intensity}|${markers}`;
  const prevConfigSigRef = useRef(configSig);

  useGSAP(
    () => {
      ensureScrollTriggerRegistered();
      const root = containerRef.current;
      if (prevConfigSigRef.current !== configSig) {
        hasRevealedRef.current = false;
        prevConfigSigRef.current = configSig;
      }

      if (!root || disabled || simulateReducedMotion) {
        hasRevealedRef.current = false;
        return;
      }

      const frame =
        root.querySelector<HTMLElement>("[data-motion-media-frame]") ?? root;
      const innerMedia =
        root.querySelector<HTMLElement>("[data-motion-media-inner]") ??
        root.querySelector<HTMLElement>("img");
      const caption = revealCaption
        ? root.querySelector<HTMLElement>(
            "[data-motion-media-caption], figcaption",
          )
        : null;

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

          if (once && !immediate && root.getBoundingClientRect().bottom < 0) {
            hasRevealedRef.current = true;
            return;
          }

          const resolvedDuration = isCompact
            ? Number(
                (duration * MOTION_RESPONSIVE_SCALE.mobileDurationFactor).toFixed(
                  3,
                ),
              )
            : duration;

          const scaleDelta =
            (initialScale - 1) *
            (isCompact ? MOTION_RESPONSIVE_SCALE.mobileDistanceFactor : 1) *
            (intensity === "subtle"
              ? MOTION_RESPONSIVE_SCALE.subtleDistanceFactor
              : 1);
          const resolvedScale = Number((1 + scaleDelta).toFixed(4));

          const tl = gsap.timeline({
            delay,
            onComplete: once
              ? () => {
                  hasRevealedRef.current = true;
                }
              : undefined,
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
          });

          // Simplify horizontal clip wipes to crisp opacity + scale on compact mobile viewports
          const useSimpleScale =
            variant === "scale" ||
            (isCompact &&
              (variant === "wipe-left" || variant === "wipe-right"));

          if (useSimpleScale) {
            tl.from(frame, {
              opacity: 0,
              y: isCompact ? MOTION_DISTANCES.small : MOTION_DISTANCES.standard,
              duration: resolvedDuration,
              ease: resolveEase(ease),
              clearProps: once ? "transform,opacity" : undefined,
            });
          } else {
            const { fromClipPath, toClipPath } = getImageClipVars(variant);

            tl.fromTo(
              frame,
              {
                clipPath: fromClipPath,
                opacity: variant === "layered" ? 0.65 : 1,
                y: variant === "layered" ? MOTION_DISTANCES.small : 0,
              },
              {
                clipPath: toClipPath,
                opacity: 1,
                y: 0,
                duration: resolvedDuration,
                ease: resolveEase(ease),
                clearProps: once ? "clipPath,opacity,transform" : undefined,
              },
              0,
            );
          }

          if (innerMedia && resolvedScale !== 1) {
            tl.from(
              innerMedia,
              {
                scale: resolvedScale,
                duration: Number((resolvedDuration * 1.28).toFixed(3)),
                ease: resolveEase(ease),
                clearProps: once ? "transform" : undefined,
              },
              0,
            );
          }

          if (caption) {
            const captionDuration = Number(
              Math.max(0.24, resolvedDuration * 0.54).toFixed(3),
            );
            tl.from(
              caption,
              {
                opacity: 0,
                y: MOTION_DISTANCES.micro,
                duration: captionDuration,
                ease: resolveEase("easeEntrance"),
                clearProps: once ? "transform,opacity" : undefined,
              },
              resolvedDuration * 0.45,
            );
          }
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [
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
      ],
      revertOnUpdate: true,
    },
  );
}
