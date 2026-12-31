"use client";

import { useSyncExternalStore } from "react";
import { MOTION_MEDIA_QUERIES } from "@/lib/motion/tokens";
import type { MotionCapabilities } from "@/lib/motion/types";

function createMediaQueryStore(query: string) {
  function subscribe(callback: () => void): () => void {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return () => {};
    }
    const mediaQuery = window.matchMedia(query);
    mediaQuery.addEventListener("change", callback);
    return () => mediaQuery.removeEventListener("change", callback);
  }

  function getSnapshot(): boolean {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return false;
    }
    return window.matchMedia(query).matches;
  }

  function getServerSnapshot(): boolean {
    return false;
  }

  return { subscribe, getSnapshot, getServerSnapshot };
}

// Stable module-level store bindings prevent MediaQueryList listener churn across renders
const reduceMotionStore = createMediaQueryStore(
  MOTION_MEDIA_QUERIES.reduceMotion,
);
const finePointerStore = createMediaQueryStore(
  MOTION_MEDIA_QUERIES.finePointer,
);
const desktopStore = createMediaQueryStore(MOTION_MEDIA_QUERIES.desktop);

/**
 * Hydration-safe hook subscribing to prefers-reduced-motion: reduce.
 * Responds live to mid-session OS preference changes without hydration mismatch.
 */
export function useMotionPreference(): boolean {
  return useSyncExternalStore(
    reduceMotionStore.subscribe,
    reduceMotionStore.getSnapshot,
    reduceMotionStore.getServerSnapshot,
  );
}

/**
 * Hydration-safe hook exposing live reduced-motion, fine-pointer, and desktop breakpoint capabilities.
 */
export function useMotionCapabilities(): MotionCapabilities {
  const prefersReducedMotion = useMotionPreference();

  const isFinePointer = useSyncExternalStore(
    finePointerStore.subscribe,
    finePointerStore.getSnapshot,
    finePointerStore.getServerSnapshot,
  );

  const isDesktop = useSyncExternalStore(
    desktopStore.subscribe,
    desktopStore.getSnapshot,
    desktopStore.getServerSnapshot,
  );

  return {
    prefersReducedMotion,
    isFinePointer,
    isDesktop,
  };
}
