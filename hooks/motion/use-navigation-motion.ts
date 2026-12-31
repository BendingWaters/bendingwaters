"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useMotionPreference } from "@/hooks/motion/use-motion-preference";
import { resolveEase } from "@/lib/motion/easings";
import { ensureGsapCoreRegistered, gsap, useGSAP } from "@/lib/motion/gsap";
import {
  MOTION_DISTANCES,
  MOTION_DURATIONS,
  MOTION_RESPONSIVE_SCALE,
  MOTION_STAGGERS,
} from "@/lib/motion/tokens";
import type { OverlayMotionState } from "@/types/navigation";

export interface UseNavigationMotionOptions {
  /** Scoped root ref containing header, Services dropdown, and mobile menu sheet. */
  scopeRef: RefObject<HTMLDivElement | null>;
  /** Ref for the full-screen mobile/tablet editorial overlay dialog. */
  mobileSheetRef: RefObject<HTMLDivElement | null>;
  /** Ref for the desktop Services structured descriptor dropdown panel. */
  servicesPanelRef: RefObject<HTMLDivElement | null>;
  /** Desired open state for the mobile/tablet overlay menu. */
  isMobileOpen: boolean;
  /** Desired open state for the desktop Services dropdown. */
  isServicesOpen: boolean;
  /** Callback syncing the mobile overlay lifecycle state cleanly. */
  onMobileStateChange?: (state: OverlayMotionState) => void;
  /** Callback syncing the desktop dropdown lifecycle state cleanly. */
  onServicesStateChange?: (state: OverlayMotionState) => void;
}

/**
 * Coordinates production GSAP navigation timelines using Phase 09 core registration
 * (`lib/motion/gsap.ts` — zero ScrollTrigger or SplitText bundled into global chrome).
 *
 * Guarantees:
 * - Single reusable paused reversible timeline per surface (no recreation on click).
 * - Safe against same-frame open->close and close->open interruptions (explicit
 *   `tl.pause(0, true)` + `autoAlpha: 0` reset when `progress === 0`, preventing
 *   unpaused timelines from playing open on the next tick).
 * - Monotonic desired-state refs prevent stale callbacks after rapid toggling.
 * - Flips `visibility: "visible"` synchronously before focus moves inside an opening panel.
 * - Snaps immediately with suppressed redundant events when `prefers-reduced-motion: reduce`
 *   is active, and settles cleanly if toggled mid-session while open.
 */
export function useNavigationMotion({
  scopeRef,
  mobileSheetRef,
  servicesPanelRef,
  isMobileOpen,
  isServicesOpen,
  onMobileStateChange,
  onServicesStateChange,
}: UseNavigationMotionOptions): { prefersReducedMotion: boolean } {
  const prefersReducedMotion = useMotionPreference();

  const mobileTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const servicesTimelineRef = useRef<gsap.core.Timeline | null>(null);
  const servicesBackdropRef = useRef<HTMLElement | null>(null);

  const desiredMobileOpenRef = useRef(isMobileOpen);
  const desiredServicesOpenRef = useRef(isServicesOpen);

  const onMobileStateChangeRef = useRef(onMobileStateChange);
  const onServicesStateChangeRef = useRef(onServicesStateChange);

  useEffect(() => {
    desiredMobileOpenRef.current = isMobileOpen;
  }, [isMobileOpen]);

  useEffect(() => {
    desiredServicesOpenRef.current = isServicesOpen;
  }, [isServicesOpen]);

  useEffect(() => {
    onMobileStateChangeRef.current = onMobileStateChange;
    onServicesStateChangeRef.current = onServicesStateChange;
  }, [onMobileStateChange, onServicesStateChange]);

  useGSAP(
    () => {
      ensureGsapCoreRegistered();
      const scope = scopeRef.current;
      if (!scope) {
        return;
      }

      const editorialEase = resolveEase("easeEditorial");
      const mobileDurationScale = MOTION_RESPONSIVE_SCALE.mobileDurationFactor;

      // ------------------------------------------------------------------
      // 1. Mobile / Tablet Full-Screen Numbered Editorial Sheet Timeline
      // ------------------------------------------------------------------
      const mobileSheet = mobileSheetRef.current;
      if (mobileSheet) {
        const mobileRows = scope.querySelectorAll<HTMLElement>(
          "[data-mobile-nav-row]",
        );
        const mobileFooter = scope.querySelector<HTMLElement>(
          "[data-mobile-nav-footer]",
        );
        const mobileHeaderBar = scope.querySelector<HTMLElement>(
          "[data-mobile-nav-bar]",
        );

        const mobileTl = gsap.timeline({
          paused: true,
          reversed: true,
          defaults: { ease: editorialEase },
          onComplete: () => {
            if (desiredMobileOpenRef.current) {
              onMobileStateChangeRef.current?.("open");
            }
          },
          onReverseComplete: () => {
            if (!desiredMobileOpenRef.current) {
              onMobileStateChangeRef.current?.("closed");
            }
          },
        });

        mobileTl.fromTo(
          mobileSheet,
          { clipPath: "inset(0% 0% 100% 0%)", autoAlpha: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            autoAlpha: 1,
            duration: MOTION_DURATIONS.standard,
          },
          0,
        );

        if (mobileHeaderBar) {
          mobileTl.fromTo(
            mobileHeaderBar,
            { opacity: 0 },
            {
              opacity: 1,
              duration: MOTION_DURATIONS.fast,
            },
            0.04,
          );
        }

        if (mobileRows.length > 0) {
          mobileTl.fromTo(
            mobileRows,
            {
              opacity: 0,
              y: Math.round(
                MOTION_DISTANCES.small *
                  MOTION_RESPONSIVE_SCALE.mobileDistanceFactor,
              ),
            },
            {
              opacity: 1,
              y: 0,
              duration: MOTION_DURATIONS.standard * mobileDurationScale,
              stagger:
                MOTION_STAGGERS.word *
                MOTION_RESPONSIVE_SCALE.mobileStaggerFactor,
            },
            0.08,
          );
        }

        if (mobileFooter) {
          mobileTl.fromTo(
            mobileFooter,
            { opacity: 0, y: MOTION_DISTANCES.micro },
            {
              opacity: 1,
              y: 0,
              duration: MOTION_DURATIONS.fast,
            },
            0.18,
          );
        }

        mobileTimelineRef.current = mobileTl;
        mobileTl.progress(desiredMobileOpenRef.current ? 1 : 0, true).pause();
      }

      // ------------------------------------------------------------------
      // 2. Desktop Structured Services Descriptor Panel Timeline
      // ------------------------------------------------------------------
      const servicesPanel = servicesPanelRef.current;
      const servicesBackdrop = scope.querySelector<HTMLElement>(
        "[data-services-backdrop]",
      );
      const servicesChevron = scope.querySelector<HTMLElement>(
        "[data-services-chevron]",
      );
      servicesBackdropRef.current = servicesBackdrop;

      if (servicesPanel) {
        const servicesZones = servicesPanel.querySelectorAll<HTMLElement>(
          "[data-services-zone]",
        );

        const servicesTl = gsap.timeline({
          paused: true,
          reversed: true,
          defaults: { ease: editorialEase },
          onComplete: () => {
            if (desiredServicesOpenRef.current) {
              onServicesStateChangeRef.current?.("open");
            }
          },
          onReverseComplete: () => {
            if (!desiredServicesOpenRef.current) {
              onServicesStateChangeRef.current?.("closed");
            }
          },
        });

        if (servicesBackdrop) {
          servicesTl.fromTo(
            servicesBackdrop,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: MOTION_DURATIONS.fast },
            0,
          );
        }

        servicesTl.fromTo(
          servicesPanel,
          { clipPath: "inset(0% 0% 100% 0%)", autoAlpha: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            autoAlpha: 1,
            duration: 0.3,
          },
          0,
        );

        if (servicesZones.length > 0) {
          servicesTl.fromTo(
            servicesZones,
            { opacity: 0, y: MOTION_DISTANCES.micro },
            {
              opacity: 1,
              y: 0,
              duration: MOTION_DURATIONS.fast,
              stagger: 0.04,
            },
            0.06,
          );
        }

        if (servicesChevron) {
          servicesTl.to(
            servicesChevron,
            { rotation: 180, duration: MOTION_DURATIONS.fast },
            0,
          );
        }

        servicesTimelineRef.current = servicesTl;
        servicesTl
          .progress(desiredServicesOpenRef.current ? 1 : 0, true)
          .pause();
      }

      return () => {
        mobileTimelineRef.current = null;
        servicesTimelineRef.current = null;
        servicesBackdropRef.current = null;
      };
    },
    { scope: scopeRef, revertOnUpdate: true },
  );

  // Sync mobile overlay playback cleanly (handles same-frame interruption & live reduced-motion toggles)
  useEffect(() => {
    const tl = mobileTimelineRef.current;
    const sheet = mobileSheetRef.current;
    if (!tl) {
      return;
    }

    if (prefersReducedMotion) {
      tl.progress(isMobileOpen ? 1 : 0, true).pause();
      if (!isMobileOpen && sheet) {
        gsap.set(sheet, { autoAlpha: 0 });
      }
      onMobileStateChangeRef.current?.(isMobileOpen ? "open" : "closed");
      return;
    }

    if (isMobileOpen) {
      if (sheet) {
        gsap.set(sheet, { visibility: "visible" });
      }
      if (tl.progress() === 1) {
        tl.reversed(false).pause(tl.duration(), true);
        onMobileStateChangeRef.current?.("open");
        return;
      }
      onMobileStateChangeRef.current?.("opening");
      tl.timeScale(1).play();
    } else {
      if (tl.progress() === 0) {
        // Explicit pause + autoAlpha reset prevents same-frame unpaused play() from opening while inert
        tl.pause(0, true);
        if (sheet) {
          gsap.set(sheet, { autoAlpha: 0 });
        }
        onMobileStateChangeRef.current?.("closed");
        return;
      }
      onMobileStateChangeRef.current?.("closing");
      tl.timeScale(1.3).reverse();
    }
  }, [isMobileOpen, prefersReducedMotion, mobileSheetRef]);

  // Sync desktop Services dropdown playback cleanly
  useEffect(() => {
    const tl = servicesTimelineRef.current;
    const panel = servicesPanelRef.current;
    const backdrop = servicesBackdropRef.current;
    if (!tl) {
      return;
    }

    if (prefersReducedMotion) {
      tl.progress(isServicesOpen ? 1 : 0, true).pause();
      if (!isServicesOpen) {
        const targets = [panel, backdrop].filter(
          (el): el is HTMLElement => el !== null,
        );
        if (targets.length > 0) {
          gsap.set(targets, { autoAlpha: 0 });
        }
      }
      onServicesStateChangeRef.current?.(isServicesOpen ? "open" : "closed");
      return;
    }

    if (isServicesOpen) {
      if (panel) {
        gsap.set(panel, { visibility: "visible" });
      }
      if (tl.progress() === 1) {
        tl.reversed(false).pause(tl.duration(), true);
        onServicesStateChangeRef.current?.("open");
        return;
      }
      onServicesStateChangeRef.current?.("opening");
      tl.timeScale(1).play();
    } else {
      if (tl.progress() === 0) {
        tl.pause(0, true);
        const targets = [panel, backdrop].filter(
          (el): el is HTMLElement => el !== null,
        );
        if (targets.length > 0) {
          gsap.set(targets, { autoAlpha: 0 });
        }
        onServicesStateChangeRef.current?.("closed");
        return;
      }
      onServicesStateChangeRef.current?.("closing");
      tl.timeScale(1.25).reverse();
    }
  }, [isServicesOpen, prefersReducedMotion, servicesPanelRef]);

  return { prefersReducedMotion };
}
