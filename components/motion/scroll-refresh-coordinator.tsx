"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import {
  ensureScrollTriggerRegistered,
  scheduleScrollTriggerRefresh,
} from "@/lib/motion/scroll-trigger";

/**
 * Lightweight route-scoped client coordinator coalescing ScrollTrigger refreshes
 * after webfont completion (Belleza/Montserrat/Inter) and App Router transitions.
 * Mount strictly on motion-bearing routes (not zero-motion long-form blog/legal pages).
 */
export function ScrollRefreshCoordinator() {
  const pathname = usePathname();

  useEffect(() => {
    ensureScrollTriggerRegistered();
    let cancelled = false;

    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          scheduleScrollTriggerRefresh(60);
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let active = true;
    const id = window.setTimeout(() => {
      if (active) {
        scheduleScrollTriggerRefresh(60);
      }
    }, 40);

    return () => {
      active = false;
      window.clearTimeout(id);
    };
  }, [pathname]);

  return null;
}
