import type {
  MotionDistanceKey,
  MotionDurationKey,
  MotionStaggerKey,
} from "@/lib/motion/types";

/**
 * Bending Waters Africa — Centralised Motion Timing Tokens
 *
 * Calibrated from verified WAAW Design motion research (0.45s–1.2s editorial pacing,
 * swift intent with composed deceleration) and aligned with Phase 08 CSS durations
 * (--duration-fast: 160ms, --duration-base: 240ms, --duration-editorial: 420ms).
 *
 * Safe to import in both Server and Client Components (zero browser APIs).
 */
export const MOTION_DURATIONS: Record<MotionDurationKey, number> = {
  /** Micro hover/press feedback (140ms). */
  immediate: 0.14,
  /** Crisp UI state shifts, aligned with Phase 08 --duration-base (240ms). */
  fast: 0.24,
  /** Navigation dropdowns, disclosures, compact settles (420ms). */
  standard: 0.42,
  /** Primary WAAW editorial text, content, and curtain reveals (780ms). */
  editorial: 0.78,
  /** Extended monograph counter-scale and architectural hairline draws (1100ms). */
  extended: 1.1,
  /** Flagship coordinated storytelling timelines (1350ms). */
  signature: 1.35,
} as const;

export const MOTION_STAGGERS: Record<MotionStaggerKey, number> = {
  /** Reserved strictly for short signature headings (<= ~35 chars). */
  char: 0.022,
  /** Brand statements and concise editorial lockups. */
  word: 0.045,
  /** Masked vertical line reveals on major Belleza display headlines. */
  line: 0.09,
  /** Capability rows, portfolio cards, mobile navigation links. */
  element: 0.085,
  /** Wide asymmetric editorial pairings. */
  editorial: 0.12,
} as const;

/** Hard ceiling on total stagger spread so large groups never feel sluggish. */
export const MAX_STAGGER_TOTAL = 0.48;

export const MOTION_DISTANCES: Record<MotionDistanceKey, number> = {
  micro: 8,
  small: 16,
  standard: 24,
  editorial: 36,
  horizontal: 28,
} as const;

/** Max horizontal travel on compact (<1024px) screens so 16px mobile gutters never overflow. */
export const COMPACT_MAX_HORIZONTAL_TRAVEL = 12;

export const MOTION_PARALLAX = {
  subtle: 28,
  editorial: 44,
  maxDistance: 64,
  defaultScrub: 0.6,
} as const;

/** Desktop fine-pointer magnetic CTA travel ceiling (px). */
export const MAGNETIC_MAX_OFFSET = 5;

/** Responsive damping multipliers applied automatically on viewports < 1024px. */
export const MOTION_RESPONSIVE_SCALE = {
  mobileDurationFactor: 0.78,
  mobileDistanceFactor: 0.62,
  mobileStaggerFactor: 0.72,
  subtleDistanceFactor: 0.55,
} as const;

export const SCROLL_TRIGGER_DEFAULTS = {
  start: "top 85%",
  startEarly: "top 90%",
  startFocused: "top 78%",
  parallaxStart: "top bottom",
  parallaxEnd: "bottom top",
  once: true,
  toggleActionsOnce: "play none none none",
  toggleActionsReplay: "play none none reverse",
} as const;

/**
 * Breakpoint and capability media queries aligned with Phase 08 Tailwind v4 defaults.
 * Uses 0.02px upper-bound epsilon to prevent fractional-DPR gaps between breakpoints.
 */
export const MOTION_MEDIA_QUERIES = {
  largeDesktop: "(min-width: 1440px)",
  desktop: "(min-width: 1024px)",
  tablet: "(min-width: 768px) and (max-width: 1023.98px)",
  mobile: "(max-width: 767.98px)",
  compact: "(max-width: 1023.98px)",
  finePointer: "(hover: hover) and (pointer: fine)",
  reduceMotion: "(prefers-reduced-motion: reduce)",
  allowMotion: "(prefers-reduced-motion: no-preference)",
} as const;

/**
 * Caps per-item stagger interval when animating larger element collections so
 * total sequence duration stays responsive and never delays access to content.
 */
export function resolveCappedStagger(
  baseEach: number,
  itemCount: number,
  maxTotal: number = MAX_STAGGER_TOTAL,
): number {
  if (itemCount <= 1) {
    return 0;
  }
  const total = baseEach * (itemCount - 1);
  if (total <= maxTotal) {
    return baseEach;
  }
  return Number((maxTotal / (itemCount - 1)).toFixed(4));
}

/** Ensures ScrollTrigger debug markers can never render in production builds. */
export function resolveDevMarkers(markers?: boolean): boolean {
  return process.env.NODE_ENV === "development" && Boolean(markers);
}
