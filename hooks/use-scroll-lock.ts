"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

interface SavedBodyStyles {
  position: string;
  top: string;
  left: string;
  right: string;
  overflow: string;
  paddingRight: string;
}

export interface UseScrollLockOptions {
  /** Whether background page scrolling should be locked. */
  locked: boolean;
  /**
   * When false (e.g., closing the overlay because the user navigated to a
   * different route), skip restoring the previous route's scrollY so Next.js
   * native scroll restoration / scroll-to-top takes precedence cleanly.
   */
  restoreScroll?: boolean;
}

/**
 * Reliable, layout-shift-free background scroll lock for modal overlays.
 *
 * - Preserves exact scroll position across desktop and mobile browsers (including iOS Safari).
 * - Measures and compensates scrollbar gutter width via `body.paddingRight` and
 *   `--scrollbar-compensation` so fixed headers never jump horizontally.
 * - Syncs `restoreScroll` in `useLayoutEffect` before unlock effects run, preventing
 *   stale-ref scroll-back races during cross-route mobile navigation.
 * - Restores cleanly on unlock, route change, responsive reset, and component unmount.
 */
export function useScrollLock({
  locked,
  restoreScroll = true,
}: UseScrollLockOptions): void {
  const lockedScrollYRef = useRef<number>(0);
  const lockedPathnameRef = useRef<string>("");
  const savedStylesRef = useRef<SavedBodyStyles | null>(null);
  const isLockedRef = useRef<boolean>(false);
  const restoreScrollRef = useRef<boolean>(restoreScroll);

  // Sync synchronously before passive effects so cross-route unlock never reads a stale flag
  useLayoutEffect(() => {
    restoreScrollRef.current = restoreScroll;
  }, [restoreScroll]);

  const unlockRef = useRef<() => void>(() => {});

  useEffect(() => {
    const unlock = () => {
      if (!isLockedRef.current || typeof window === "undefined") {
        return;
      }

      const body = document.body;
      const root = document.documentElement;
      const saved = savedStylesRef.current;
      const scrollY = lockedScrollYRef.current;
      const navigatedToNewRoute =
        window.location.pathname !== lockedPathnameRef.current;

      if (saved) {
        body.style.position = saved.position;
        body.style.top = saved.top;
        body.style.left = saved.left;
        body.style.right = saved.right;
        body.style.overflow = saved.overflow;
        body.style.paddingRight = saved.paddingRight;
      } else {
        body.style.removeProperty("position");
        body.style.removeProperty("top");
        body.style.removeProperty("left");
        body.style.removeProperty("right");
        body.style.removeProperty("overflow");
        body.style.removeProperty("padding-right");
      }

      root.style.setProperty("--scrollbar-compensation", "0px");

      isLockedRef.current = false;
      savedStylesRef.current = null;

      if (restoreScrollRef.current && !navigatedToNewRoute) {
        window.scrollTo({ top: scrollY, behavior: "instant" });
      }
    };

    unlockRef.current = unlock;

    if (typeof window === "undefined" || typeof document === "undefined") {
      return;
    }

    if (locked && !isLockedRef.current) {
      const body = document.body;
      const root = document.documentElement;
      const scrollY = window.scrollY;
      const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth);

      lockedScrollYRef.current = scrollY;
      lockedPathnameRef.current = window.location.pathname;
      savedStylesRef.current = {
        position: body.style.position,
        top: body.style.top,
        left: body.style.left,
        right: body.style.right,
        overflow: body.style.overflow,
        paddingRight: body.style.paddingRight,
      };

      const existingPaddingRight =
        Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0;

      body.style.position = "fixed";
      body.style.top = `-${scrollY}px`;
      body.style.left = "0";
      body.style.right = "0";
      body.style.overflow = "hidden";

      if (scrollbarWidth > 0) {
        body.style.paddingRight = `${existingPaddingRight + scrollbarWidth}px`;
        root.style.setProperty(
          "--scrollbar-compensation",
          `${scrollbarWidth}px`,
        );
      }

      isLockedRef.current = true;
    } else if (!locked && isLockedRef.current) {
      unlock();
    }
  }, [locked]);

  // Unmount-only safety release so component teardown never strands a scroll lock
  useEffect(() => {
    return () => {
      unlockRef.current();
    };
  }, []);
}
