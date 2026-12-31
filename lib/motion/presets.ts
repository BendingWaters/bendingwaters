import {
  COMPACT_MAX_HORIZONTAL_TRAVEL,
  MOTION_DISTANCES,
  MOTION_RESPONSIVE_SCALE,
} from "@/lib/motion/tokens";
import type {
  ImageRevealVariant,
  MotionIntensity,
  RevealDirection,
} from "@/lib/motion/types";

export interface RevealInitialVars {
  opacity: number;
  x?: number;
  y?: number;
  scale?: number;
}

/**
 * Computes progressive-enhancement entrance vars for public page content.
 * Uses opacity (NEVER visibility: hidden / autoAlpha) so below-the-fold links,
 * headings, and copy remain accessible to keyboard Tab, screen readers, and Ctrl+F.
 */
export function getRevealFromVars(
  direction: RevealDirection,
  options: {
    distance?: number;
    isCompact: boolean;
    intensity: MotionIntensity;
  },
): RevealInitialVars {
  const isHorizontal = direction === "left" || direction === "right";
  const defaultDistance = isHorizontal
    ? MOTION_DISTANCES.horizontal
    : MOTION_DISTANCES.standard;

  const baseDistance = options.distance ?? defaultDistance;
  const responsiveFactor = options.isCompact
    ? MOTION_RESPONSIVE_SCALE.mobileDistanceFactor
    : 1;
  const intensityFactor =
    options.intensity === "subtle"
      ? MOTION_RESPONSIVE_SCALE.subtleDistanceFactor
      : 1;

  const rawTravel = Math.round(
    baseDistance * responsiveFactor * intensityFactor,
  );
  // Keep compact horizontal travel within the 16px mobile page gutter to prevent overflow
  const travel =
    isHorizontal && options.isCompact
      ? Math.min(rawTravel, COMPACT_MAX_HORIZONTAL_TRAVEL)
      : rawTravel;

  switch (direction) {
    case "fade":
      return { opacity: 0 };
    case "up":
      return { opacity: 0, y: travel };
    case "down":
      return { opacity: 0, y: -travel };
    case "left":
      return { opacity: 0, x: travel };
    case "right":
      return { opacity: 0, x: -travel };
    case "scale":
      return {
        opacity: 0,
        scale: options.isCompact || options.intensity === "subtle" ? 0.97 : 0.94,
      };
  }
}

export interface ClipPathRevealVars {
  fromClipPath: string;
  toClipPath: string;
}

export function getImageClipVars(
  variant: Exclude<ImageRevealVariant, "scale">,
): ClipPathRevealVars {
  switch (variant) {
    case "curtain-up":
      return {
        fromClipPath: "inset(100% 0% 0% 0%)",
        toClipPath: "inset(0% 0% 0% 0%)",
      };
    case "curtain-down":
    case "layered":
      return {
        fromClipPath: "inset(0% 0% 100% 0%)",
        toClipPath: "inset(0% 0% 0% 0%)",
      };
    case "wipe-left":
      return {
        fromClipPath: "inset(0% 0% 0% 100%)",
        toClipPath: "inset(0% 0% 0% 0%)",
      };
    case "wipe-right":
      return {
        fromClipPath: "inset(0% 100% 0% 0%)",
        toClipPath: "inset(0% 0% 0% 0%)",
      };
  }
}

/**
 * Computes a minimum scale overscan so a parallax-translated image inside an
 * overflow-hidden frame never exposes blank edges at top or bottom.
 */
export function computeParallaxScale(
  distancePx: number,
  frameHeightPx: number,
): number {
  if (distancePx <= 0) {
    return 1;
  }
  if (frameHeightPx <= 0) {
    return 1.12;
  }
  // Travel is +/- distancePx / 2, plus a 6px safety margin on each edge
  const requiredRatio = (frameHeightPx + distancePx + 12) / frameHeightPx;
  return Number(Math.max(1.08, Math.min(1.32, requiredRatio)).toFixed(3));
}
