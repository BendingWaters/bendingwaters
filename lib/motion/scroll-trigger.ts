"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ensureGsapCoreRegistered, gsap } from "@/lib/motion/gsap";

let isScrollTriggerRegistered = false;
let refreshTimer: number | null = null;
let refreshRaf: number | null = null;

/**
 * Idempotently registers ScrollTrigger on the client (alongside core GSAP).
 * Only imported by components/hooks that genuinely depend on scroll choreography.
 */
export function ensureScrollTriggerRegistered(): void {
  if (isScrollTriggerRegistered || typeof window === "undefined") {
    return;
  }

  ensureGsapCoreRegistered();
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.config({
    // Prevents mobile browser URL bar show/hide from triggering layout jumps
    ignoreMobileResize: true,
  });

  isScrollTriggerRegistered = true;
}

/**
 * Coalesces multiple refresh requests (font load, image load, route change,
 * CMS layout updates) into a single rAF-aligned ScrollTrigger.refresh().
 */
export function scheduleScrollTriggerRefresh(delayMs = 80): void {
  if (typeof window === "undefined") {
    return;
  }
  ensureScrollTriggerRegistered();

  if (refreshTimer !== null) {
    window.clearTimeout(refreshTimer);
  }
  if (refreshRaf !== null) {
    window.cancelAnimationFrame(refreshRaf);
  }

  refreshTimer = window.setTimeout(() => {
    refreshTimer = null;
    refreshRaf = window.requestAnimationFrame(() => {
      refreshRaf = null;
      ScrollTrigger.refresh();
    });
  }, delayMs);
}

export { ScrollTrigger };
