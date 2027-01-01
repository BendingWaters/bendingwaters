"use client";

import type { RefObject } from "react";
import { useRef } from "react";
import { resolveEase } from "@/lib/motion/easings";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { ensureScrollTriggerRegistered } from "@/lib/motion/scroll-trigger";
import { ensureSplitTextRegistered, SplitText } from "@/lib/motion/split-text";
import {
  MAX_STAGGER_TOTAL,
  MOTION_DISTANCES,
  MOTION_DURATIONS,
  MOTION_MEDIA_QUERIES,
  MOTION_RESPONSIVE_SCALE,
  MOTION_STAGGERS,
  resolveCappedStagger,
  resolveDevMarkers,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion/tokens";
import type { TextRevealOptions } from "@/lib/motion/types";

function getDefaultStaggerForMode(mode: NonNullable<TextRevealOptions["mode"]>): number {
  switch (mode) {
    case "chars":
      return MOTION_STAGGERS.char;
    case "words":
      return MOTION_STAGGERS.word;
    case "lines":
      return MOTION_STAGGERS.line;
    case "block":
      return 0;
  }
}

/**
 * Accessible typography reveal hook powered by GSAP 3.15.1 SplitText.
 *
 * - Preserves semantic headings (aria: "auto" maintains aria-label on heading and hides split wrappers).
 * - Preserves nested inline elements such as <HeadingEmphasis> across line wraps (deepSlice: true).
 * - Adapts to font loading and container resizes via autoSplit: true prior to reveal completion.
 * - Reverts SplitText DOM immediately upon once: true completion (restoring pristine heading HTML,
 *   disconnecting ResizeObserver, and preventing permanent descender clipping on tight Belleza leading).
 */
export function useTextReveal<T extends HTMLElement = HTMLElement>(
  containerRef: RefObject<T | null>,
  options: TextRevealOptions = {},
): void {
  const {
    mode = "lines",
    duration = MOTION_DURATIONS.editorial,
    delay = 0,
    stagger,
    maxTotalStagger = MAX_STAGGER_TOTAL,
    ease = "easeEditorial",
    start = SCROLL_TRIGGER_DEFAULTS.start,
    once = SCROLL_TRIGGER_DEFAULTS.once,
    immediate = false,
    disabled = false,
    intensity = "full",
    simulateReducedMotion = false,
    markers = false,
    targetSelector,
  } = options;

  const hasRevealedRef = useRef(false);
  const configSig = `${mode}|${duration}|${delay}|${stagger ?? ""}|${maxTotalStagger}|${ease}|${start}|${once}|${immediate}|${intensity}|${markers}|${targetSelector ?? ""}`;
  const prevConfigSigRef = useRef(configSig);

  useGSAP(
    () => {
      ensureScrollTriggerRegistered();
      if (mode !== "block") {
        ensureSplitTextRegistered();
      }

      const root = containerRef.current;
      if (prevConfigSigRef.current !== configSig) {
        hasRevealedRef.current = false;
        prevConfigSigRef.current = configSig;
      }

      if (!root || disabled || simulateReducedMotion) {
        hasRevealedRef.current = false;
        return;
      }

      const target = targetSelector
        ? root.querySelector<HTMLElement>(targetSelector)
        : (root.firstElementChild as HTMLElement | null) ?? root;

      if (!target) {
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

          const baseStagger = stagger ?? getDefaultStaggerForMode(mode);
          const responsiveStagger = isCompact
            ? baseStagger * MOTION_RESPONSIVE_SCALE.mobileStaggerFactor
            : baseStagger;

          // Pattern D: Supporting paragraph / block entrance without DOM splitting
          if (mode === "block") {
            const travel = Math.round(
              MOTION_DISTANCES.small *
                (isCompact ? MOTION_RESPONSIVE_SCALE.mobileDistanceFactor : 1) *
                (intensity === "subtle"
                  ? MOTION_RESPONSIVE_SCALE.subtleDistanceFactor
                  : 1),
            );

            gsap.from(target, {
              opacity: 0,
              y: travel,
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
            return;
          }

          // Simplify character reveals to word staggers on compact/mobile screens
          // to protect frame pacing and legibility on narrow viewports.
          const effectiveMode = isCompact && mode === "chars" ? "words" : mode;
          const splitType =
            effectiveMode === "lines"
              ? "lines"
              : effectiveMode === "words"
                ? "words"
                : "words,chars";

          let hasCompletedOnce = false;

          SplitText.create(target, {
            type: splitType,
            mask: effectiveMode === "lines" ? "lines" : undefined,
            // Subtle bottom bleed protects Belleza descenders (g, p, y, q) during masked line clip
            linesClass:
              effectiveMode === "lines" ? "split-line-mask" : undefined,
            aria: "auto",
            deepSlice: true,
            autoSplit: effectiveMode === "lines",
            onSplit(self) {
              if (hasCompletedOnce || (once && hasRevealedRef.current)) {
                self.revert();
                return;
              }

              const elements =
                effectiveMode === "lines"
                  ? self.lines
                  : effectiveMode === "words"
                    ? self.words
                    : self.chars;

              if (elements.length === 0) {
                return;
              }

              const cappedStagger = resolveCappedStagger(
                responsiveStagger,
                elements.length,
                maxTotalStagger,
              );

              const fromVars: gsap.TweenVars =
                effectiveMode === "lines"
                  ? {
                      yPercent: intensity === "subtle" ? 70 : 108,
                      opacity: 0,
                    }
                  : effectiveMode === "words"
                    ? {
                        y: intensity === "subtle" ? 12 : 20,
                        opacity: 0,
                      }
                    : {
                        y: intensity === "subtle" ? 10 : 16,
                        opacity: 0,
                      };

              return gsap.from(elements, {
                ...fromVars,
                duration: resolvedDuration,
                delay,
                stagger: cappedStagger,
                ease: resolveEase(ease),
                onComplete: once
                  ? () => {
                      hasCompletedOnce = true;
                      hasRevealedRef.current = true;
                      // Restore pristine original heading DOM and disconnect ResizeObserver
                      self.revert();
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
            },
          });
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [
        mode,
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
        targetSelector,
      ],
      revertOnUpdate: true,
    },
  );
}
