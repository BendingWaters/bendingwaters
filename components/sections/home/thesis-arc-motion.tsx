"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { resolveEase } from "@/lib/motion/easings";
import { ensureGsapCoreRegistered, gsap, useGSAP } from "@/lib/motion/gsap";
import { ensureScrollTriggerRegistered } from "@/lib/motion/scroll-trigger";
import {
  MOTION_DISTANCES,
  MOTION_DURATIONS,
  MOTION_MEDIA_QUERIES,
  MOTION_RESPONSIVE_SCALE,
  MOTION_STAGGERS,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion/tokens";

export interface ThesisArcMotionProps {
  children: ReactNode;
}

/**
 * Scoped motion leaf for HP-02's Three-Stage Growth Arc (`01 -> 02 -> 03`).
 * Draws the functional geometric progression connector (`pathLength="1"`) on desktop
 * and coordinates a restrained sequential entrance across the three stages while
 * preserving immediate static rendering under `prefers-reduced-motion`.
 */
export function ThesisArcMotion({ children }: ThesisArcMotionProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const hasRevealedRef = useRef(false);

  useGSAP(
    () => {
      ensureGsapCoreRegistered();
      ensureScrollTriggerRegistered();

      const root = scopeRef.current;
      if (!root) {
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
          if (context.conditions?.reduceMotion || hasRevealedRef.current) {
            return;
          }

          if (root.getBoundingClientRect().bottom < 0) {
            hasRevealedRef.current = true;
            return;
          }

          const isDesktop = Boolean(context.conditions?.isDesktop);
          const ease = resolveEase("easeEditorial");
          const connector = root.querySelector<HTMLElement>(
            "[data-thesis-connector]",
          );
          const nodes = Array.from(
            root.querySelectorAll<HTMLElement>("[data-thesis-node]"),
          );
          const stages = Array.from(
            root.querySelectorAll<HTMLElement>("[data-thesis-stage]"),
          );

          const tl = gsap.timeline({
            onComplete: () => {
              hasRevealedRef.current = true;
            },
            scrollTrigger: {
              trigger: root,
              start: SCROLL_TRIGGER_DEFAULTS.start,
              once: true,
              invalidateOnRefresh: true,
            },
          });

          if (isDesktop && connector) {
            tl.fromTo(
              connector,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: MOTION_DURATIONS.extended,
                ease,
                clearProps: "transform",
              },
              0,
            );
          }

          if (isDesktop && nodes.length > 0) {
            tl.from(
              nodes,
              {
                scale: 0.4,
                opacity: 0,
                duration: MOTION_DURATIONS.standard,
                stagger: 0.22,
                ease,
                clearProps: "transform,opacity",
              },
              0.08,
            );
          }

          if (stages.length > 0) {
            const distance = isDesktop
              ? MOTION_DISTANCES.small
              : Math.round(
                  MOTION_DISTANCES.small *
                    MOTION_RESPONSIVE_SCALE.mobileDistanceFactor,
                );
            const duration = isDesktop
              ? MOTION_DURATIONS.editorial * 0.85
              : Number(
                  (
                    MOTION_DURATIONS.editorial *
                    0.85 *
                    MOTION_RESPONSIVE_SCALE.mobileDurationFactor
                  ).toFixed(3),
                );

            tl.from(
              stages,
              {
                opacity: 0,
                y: distance,
                duration,
                stagger: isDesktop
                  ? MOTION_STAGGERS.editorial
                  : MOTION_STAGGERS.element,
                ease,
                clearProps: "transform,opacity",
              },
              isDesktop ? 0.14 : 0,
            );
          }
        },
      );
    },
    { scope: scopeRef, dependencies: [], revertOnUpdate: true },
  );

  return (
    <div ref={scopeRef} className="min-w-0">
      {children}
    </div>
  );
}
