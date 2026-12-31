import type { MotionEaseKey } from "@/lib/motion/types";

/**
 * Named CustomEase identifier registered client-side in lib/motion/gsap.ts,
 * reproducing WAAW Design's verified editorial curve: cubic-bezier(0.2, 0.7, 0.1, 1)
 * (matching Phase 08 CSS --ease-editorial for unified Level 1 CSS + Level 2/3 GSAP physics).
 */
export const BW_EDITORIAL_EASE_ID = "bwEditorial";
export const BW_EDITORIAL_BEZIER = "0.2, 0.7, 0.1, 1";

export const MOTION_EASINGS: Record<MotionEaseKey, string> = {
  /** Crisp functional UI transitions. */
  easeFunctional: "power2.out",
  /** Smooth composed content entrances. */
  easeEntrance: "power3.out",
  /** Swift clean dismissals and exits. */
  easeExit: "power2.in",
  /** Signature WAAW-informed deceleration matching CSS --ease-editorial. */
  easeEditorial: BW_EDITORIAL_EASE_ID,
  /** Cinematic long-tail settle reserved for signature storytelling. */
  easeSignature: "expo.out",
  /** Symmetric easing for overlays, drawers, and bidirectional toggles. */
  easeInOut: "power3.inOut",
  /** Linear curve for directly scroll-scrubbed parallax and progress indicators. */
  easeLinear: "none",
} as const;

export function resolveEase(ease?: MotionEaseKey | string): string {
  if (!ease) {
    return MOTION_EASINGS.easeEditorial;
  }
  if (ease in MOTION_EASINGS) {
    return MOTION_EASINGS[ease as MotionEaseKey];
  }
  return ease;
}
