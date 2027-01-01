"use client";

import type { RefObject } from "react";
import { useRef } from "react";
import { resolveEase } from "@/lib/motion/easings";
import { ensureGsapCoreRegistered, gsap, useGSAP } from "@/lib/motion/gsap";
import {
  ensureScrollTriggerRegistered,
  scheduleScrollTriggerRefresh,
} from "@/lib/motion/scroll-trigger";
import {
  MOTION_DISTANCES,
  MOTION_DURATIONS,
  MOTION_MEDIA_QUERIES,
  MOTION_PARALLAX,
  MOTION_RESPONSIVE_SCALE,
  MOTION_STAGGERS,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion/tokens";

const HERO_STAGGER_DRIFT_PX = 18;

/**
 * Coordinated WAAW-inspired entrance and scroll-depth choreography for the
 * redesigned Production Homepage Hero (HP-01, `DEC-027`, refined in Phase 12).
 *
 * Guarantees:
 * - Primary `<h1>` (`[data-hero-headline]`) and the lead portfolio showcase tile
 *   (`[data-hero-tile-primary]`) NEVER drop below `opacity: 1` or hide behind clip
 *   masks — preserving immediate SSR visibility and Core Web Vitals LCP.
 * - Sibling above-the-fold copy, CTAs, and tiles use restrained soft-settle opacity
 *   (`0.35 -> 1`) paired with short vertical rises rather than snapping to `opacity: 0`
 *   on hydration, eliminating perceived SSR blink on slower mobile networks.
 * - Desktop vertical scroll counter-drift anchors strictly to `trigger: root, start: "top top"`
 *   starting at `y: 0` so resting stagger stays exact (`y === 0`) at `scrollY = 0` with
 *   zero hydration jump.
 * - Decouples the one-shot entrance `matchMedia` (`hasEnteredRef`-guarded) from
 *   desktop-only scroll parallax so crossing `1024px` never replays the entrance.
 * - Never targets interactive `<Link>` / `<img>` elements that own Tailwind CSS
 *   hover transitions, preventing CSS/GSAP transform competition.
 */
export function useHeroMotion<T extends HTMLElement = HTMLElement>(
  containerRef: RefObject<T | null>,
): void {
  const hasEnteredRef = useRef(false);

  useGSAP(
    () => {
      ensureGsapCoreRegistered();
      ensureScrollTriggerRegistered();

      const root = containerRef.current;
      if (!root) {
        return;
      }

      const mm = gsap.matchMedia();

      // 1. One-shot coordinated WAAW entrance (isolated from width breakpoints)
      mm.add(
        {
          allowMotion: MOTION_MEDIA_QUERIES.allowMotion,
          reduceMotion: MOTION_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const reduceMotion = Boolean(context.conditions?.reduceMotion);
          if (reduceMotion || hasEnteredRef.current) {
            return;
          }

          const isCompact =
            typeof window !== "undefined" &&
            typeof window.matchMedia === "function" &&
            window.matchMedia(MOTION_MEDIA_QUERIES.compact).matches;

          const durationFactor = isCompact
            ? MOTION_RESPONSIVE_SCALE.mobileDurationFactor
            : 1;
          const distanceFactor = isCompact
            ? MOTION_RESPONSIVE_SCALE.mobileDistanceFactor
            : 1;

          const editorialEase = resolveEase("easeEditorial");
          const entranceDuration = Number(
            (MOTION_DURATIONS.editorial * 0.8 * durationFactor).toFixed(3),
          );
          const compactDuration = Number(
            (MOTION_DURATIONS.standard * 1.12 * durationFactor).toFixed(3),
          );

          const headline = root.querySelector<HTMLElement>(
            "[data-hero-headline]",
          );
          const copy = root.querySelector<HTMLElement>("[data-hero-copy]");
          const actions = root.querySelector<HTMLElement>(
            "[data-hero-actions]",
          );
          const primaryTile = root.querySelector<HTMLElement>(
            "[data-hero-tile-primary]",
          );
          const secondaryTiles = Array.from(
            root.querySelectorAll<HTMLElement>("[data-hero-tile-secondary]"),
          );
          const stripMeta = root.querySelector<HTMLElement>(
            "[data-hero-strip-meta]",
          );

          const tl = gsap.timeline({
            defaults: { ease: editorialEase },
            onComplete: () => {
              hasEnteredRef.current = true;
              scheduleScrollTriggerRefresh(0);
            },
          });

          // Primary <h1>: transform-only gentle rise (opacity remains 1.0 for LCP)
          if (headline) {
            tl.from(
              headline,
              {
                y: Math.round(MOTION_DISTANCES.small * 0.625 * distanceFactor),
                duration: entranceDuration,
                clearProps: "transform",
              },
              0,
            );
          }

          // Concise supporting copy (soft settle avoids harsh opacity-0 hydration blink)
          if (copy) {
            tl.from(
              copy,
              {
                opacity: 0.35,
                y: Math.round(MOTION_DISTANCES.small * 0.7 * distanceFactor),
                duration: compactDuration,
                clearProps: "transform,opacity",
              },
              0.05,
            );
          }

          // Centered monochromatic pill CTAs (outer wrapper; leaves ButtonLink CSS transitions untouched)
          if (actions) {
            tl.from(
              actions,
              {
                opacity: 0.35,
                y: Math.round(MOTION_DISTANCES.micro * 1.25 * distanceFactor),
                duration: compactDuration,
                clearProps: "transform,opacity",
              },
              0.1,
            );
          }

          // Lead verified portfolio tile: opacity stays 1.0 for immediate LCP paint
          if (primaryTile) {
            tl.from(
              primaryTile,
              {
                y: Math.round(MOTION_DISTANCES.standard * 0.58 * distanceFactor),
                duration: entranceDuration,
                clearProps: "transform",
              },
              0.12,
            );
          }

          // Sibling verified portfolio tiles stagger cleanly in crisp WAAW cadence
          if (secondaryTiles.length > 0) {
            tl.from(
              secondaryTiles,
              {
                opacity: 0.35,
                y: Math.round(MOTION_DISTANCES.standard * 0.72 * distanceFactor),
                duration: entranceDuration,
                stagger: isCompact
                  ? MOTION_STAGGERS.element *
                    0.75 *
                    MOTION_RESPONSIVE_SCALE.mobileStaggerFactor
                  : Number((MOTION_STAGGERS.element * 0.75).toFixed(4)),
                clearProps: "transform,opacity",
              },
              0.16,
            );
          }

          // Understated gallery footer controls row
          if (stripMeta) {
            tl.from(
              stripMeta,
              {
                opacity: 0.35,
                y: Math.round(MOTION_DISTANCES.micro * distanceFactor),
                duration: compactDuration,
                clearProps: "transform,opacity",
              },
              0.24,
            );
          }
        },
      );

      // 2. Restrained desktop-only vertical scroll counter-drift on staggered even tiles
      // Anchored strictly to #hero top === viewport top so resting y === 0 at scrollY = 0 (zero hydration jump)
      mm.add(
        {
          allowMotion: MOTION_MEDIA_QUERIES.allowMotion,
          isDesktop: MOTION_MEDIA_QUERIES.desktop,
          reduceMotion: MOTION_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const isDesktop = Boolean(context.conditions?.isDesktop);
          const reduceMotion = Boolean(context.conditions?.reduceMotion);

          if (reduceMotion || !isDesktop) {
            return;
          }

          const evenWrappers = Array.from(
            root.querySelectorAll<HTMLElement>("[data-hero-tile-even]"),
          );

          if (evenWrappers.length === 0) {
            return;
          }

          const sectionTrigger = root.closest("section") ?? root;

          gsap.fromTo(
            evenWrappers,
            { y: 0 },
            {
              y: -HERO_STAGGER_DRIFT_PX,
              ease: resolveEase("easeLinear"),
              scrollTrigger: {
                trigger: sectionTrigger,
                start: "top top",
                end: SCROLL_TRIGGER_DEFAULTS.parallaxEnd,
                scrub: MOTION_PARALLAX.defaultScrub,
                invalidateOnRefresh: true,
              },
            },
          );
        },
      );
    },
    {
      scope: containerRef,
      dependencies: [],
      revertOnUpdate: true,
    },
  );
}
