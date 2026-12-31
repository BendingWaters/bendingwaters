export type MotionLevel = "functional" | "editorial" | "signature";

export type MotionDurationKey =
  | "immediate"
  | "fast"
  | "standard"
  | "editorial"
  | "extended"
  | "signature";

export type MotionStaggerKey =
  | "char"
  | "word"
  | "line"
  | "element"
  | "editorial";

export type MotionEaseKey =
  | "easeFunctional"
  | "easeEntrance"
  | "easeExit"
  | "easeEditorial"
  | "easeSignature"
  | "easeInOut"
  | "easeLinear";

export type MotionDistanceKey =
  | "micro"
  | "small"
  | "standard"
  | "editorial"
  | "horizontal";

export type RevealDirection =
  | "fade"
  | "up"
  | "down"
  | "left"
  | "right"
  | "scale";

export type TextRevealMode = "lines" | "words" | "chars" | "block";

export type ImageRevealVariant =
  | "curtain-up"
  | "curtain-down"
  | "wipe-left"
  | "wipe-right"
  | "scale"
  | "layered";

export type MotionIntensity = "full" | "subtle";

export interface ScrollTriggerConfig {
  /** ScrollTrigger start position (e.g., "top 85%"). */
  start?: string;
  /** When true, plays once and cleans up inline props. Default: true. */
  once?: boolean;
  /** Development-only ScrollTrigger markers (ignored automatically in production). */
  markers?: boolean;
}

export interface BaseMotionOptions extends ScrollTriggerConfig {
  /** Play immediately on mount without waiting for ScrollTrigger. */
  immediate?: boolean;
  /** Animation duration in seconds (defaults to semantic token). */
  duration?: number;
  /** Initial delay in seconds. */
  delay?: number;
  /** Semantic easing key or valid GSAP ease string. */
  ease?: MotionEaseKey | string;
  /** Disables motion when true (renders static final state). */
  disabled?: boolean;
  /** Scales motion travel distance for subtle vs. expressive contexts. */
  intensity?: MotionIntensity;
  /** Forces reduced-motion presentation (useful for development simulation). */
  simulateReducedMotion?: boolean;
}

export interface RevealOptions extends BaseMotionOptions {
  direction?: RevealDirection;
  /** Override spatial translation distance in pixels. */
  distance?: number;
}

export interface StaggerRevealOptions extends RevealOptions {
  /** Scoped CSS selector for staggered children inside container ref. */
  itemSelector?: string;
  /** Interval between items in seconds. */
  stagger?: number;
  /** Maximum cumulative stagger span across large lists (seconds). */
  maxTotalStagger?: number;
}

export interface TextRevealOptions extends BaseMotionOptions {
  mode?: TextRevealMode;
  /** Interval between split lines, words, or characters in seconds. */
  stagger?: number;
  /** Maximum cumulative stagger span in seconds. */
  maxTotalStagger?: number;
  /** Scoped selector inside ref to target a specific heading/paragraph element. */
  targetSelector?: string;
}

export interface ImageRevealOptions extends BaseMotionOptions {
  variant?: ImageRevealVariant;
  /** Initial inner image counter-scale factor (e.g., 1.07 -> 1.0). */
  initialScale?: number;
  /** Also reveal an optional [data-motion-media-caption] or figcaption child. */
  revealCaption?: boolean;
}

export interface ParallaxOptions {
  /** Total vertical travel distance in pixels (+/- half each direction). */
  distance?: number;
  /** ScrollTrigger scrub smoothing in seconds (false disables scrub). */
  scrub?: number | boolean;
  /** ScrollTrigger start position. Default: "top bottom". */
  start?: string;
  /** ScrollTrigger end position. Default: "bottom top". */
  end?: string;
  /** Allow restrained parallax on viewports < 1024px (default: false). */
  enableOnMobile?: boolean;
  /** Disables parallax and renders static centered media. */
  disabled?: boolean;
  /** Forces reduced-motion static state (development simulation). */
  simulateReducedMotion?: boolean;
  /** Development-only ScrollTrigger markers (ignored in production). */
  markers?: boolean;
}

export interface MotionCapabilities {
  prefersReducedMotion: boolean;
  isFinePointer: boolean;
  isDesktop: boolean;
}
