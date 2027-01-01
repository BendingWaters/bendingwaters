"use client";

import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { Container } from "@/components/layout/container";
import { MenuTrigger } from "@/components/navigation/menu-trigger";
import { NavigationBrand } from "@/components/navigation/navigation-brand";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { NavigationMenu } from "@/components/navigation/navigation-menu";
import { ServicesDropdown } from "@/components/navigation/services-dropdown";
import { ButtonLink } from "@/components/ui/button";
import {
  HEADER_PRIMARY_CTA,
  isRouteActive,
  PRIMARY_NAVIGATION,
} from "@/data/navigation";
import { useMotionCapabilities } from "@/hooks/motion/use-motion-preference";
import { useNavigationMotion } from "@/hooks/motion/use-navigation-motion";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { MOTION_MEDIA_QUERIES } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import type { OverlayMotionState } from "@/types/navigation";

const DEV_ISOLATED_ROUTES = new Set(["/design-system", "/motion-playground"]);
const SCROLL_SOLID_THRESHOLD_PX = 16;
const DROPDOWN_HOVER_CLOSE_DELAY_MS = 140;

const FOCUSABLE_SELECTOR = [
  'a[href]:not([tabindex="-1"])',
  'button:not([disabled]):not([tabindex="-1"])',
  'input:not([disabled]):not([tabindex="-1"])',
  'select:not([disabled]):not([tabindex="-1"])',
  'textarea:not([disabled]):not([tabindex="-1"])',
  '[tabindex]:not([tabindex="-1"])',
].join(", ");

function isPlainLeftClick(event: MouseEvent): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

function isVisibleFocusable(el: HTMLElement): boolean {
  if (el.closest("[inert]") || el.closest('[aria-hidden="true"]')) {
    return false;
  }
  const style = window.getComputedStyle(el);
  return style.visibility !== "hidden" && style.display !== "none";
}

function blurIfInside(container: HTMLElement | null): void {
  if (typeof document === "undefined" || !container) {
    return;
  }
  const active = document.activeElement;
  if (active instanceof HTMLElement && container.contains(active)) {
    active.blur();
  }
}

/**
 * Production Bending Waters Africa Global Header & Navigation System (Light-Only Monochromatic).
 *
 * Isolates Phase 08/09 development preview routes cleanly at the outer wrapper boundary
 * so `SiteHeaderInner` cleanly unmounts/remounts its GSAP timelines and refs when
 * navigating between public routes and dev preview pages.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isDevIsolatedRoute =
    process.env.NODE_ENV === "development" &&
    pathname !== null &&
    DEV_ISOLATED_ROUTES.has(pathname);

  if (isDevIsolatedRoute) {
    return null;
  }

  return <SiteHeaderInner pathname={pathname} />;
}

interface SiteHeaderInnerProps {
  pathname: string | null;
}

function SiteHeaderInner({ pathname }: SiteHeaderInnerProps) {
  const { isFinePointer } = useMotionCapabilities();

  const scopeRef = useRef<HTMLDivElement>(null);
  const mobileSheetRef = useRef<HTMLDivElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const servicesPanelRef = useRef<HTMLDivElement>(null);
  const servicesTriggerWrapRef = useRef<HTMLLIElement>(null);
  const servicesTriggerRegionRef = useRef<HTMLDivElement>(null);
  const servicesToggleBtnRef = useRef<HTMLButtonElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);
  const hoverCloseTimerRef = useRef<number | null>(null);
  const openedByHoverRef = useRef(false);
  const focusServicesFirstLinkRef = useRef(false);

  const mobileMenuId = useId();
  const mobileHeadingId = useId();
  const servicesDropdownId = useId();

  const [trackedPathname, setTrackedPathname] = useState<string | null>(
    pathname,
  );
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [mobileMotionState, setMobileMotionState] =
    useState<OverlayMotionState>("closed");
  const [servicesMotionState, setServicesMotionState] =
    useState<OverlayMotionState>("closed");
  const [restoreScrollOnUnlock, setRestoreScrollOnUnlock] = useState(true);
  const [expandedGroupIds, setExpandedGroupIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [isScrolled, setIsScrolled] = useState(false);

  // React 19-idiomatic route-change reset (handles Next.js 16 <Activity> & browser Back/Forward)
  if (pathname !== trackedPathname) {
    setTrackedPathname(pathname);
    setIsScrolled(false);
    if (isMobileOpen) {
      setRestoreScrollOnUnlock(false);
      setIsMobileOpen(false);
    }
    if (isServicesOpen) {
      setIsServicesOpen(false);
    }
    if (expandedGroupIds.size > 0) {
      setExpandedGroupIds(new Set());
    }
  }

  const clearHoverCloseTimer = useCallback(() => {
    if (hoverCloseTimerRef.current !== null) {
      window.clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
  }, []);

  const closeMobileMenu = useCallback(
    (options?: { restoreFocus?: boolean; restoreScroll?: boolean }) => {
      const shouldRestoreFocus = options?.restoreFocus ?? true;
      const shouldRestoreScroll = options?.restoreScroll ?? true;

      setRestoreScrollOnUnlock(shouldRestoreScroll);

      // Move or blur focus synchronously BEFORE `inert` / `aria-hidden="true"` commits
      if (shouldRestoreFocus) {
        const returnTarget =
          previouslyFocusedRef.current ?? mobileTriggerRef.current;
        if (returnTarget && document.contains(returnTarget)) {
          returnTarget.focus();
        } else {
          mobileTriggerRef.current?.focus();
        }
      } else {
        blurIfInside(mobileSheetRef.current);
      }

      previouslyFocusedRef.current = null;
      setIsMobileOpen(false);
    },
    [],
  );

  const openMobileMenu = useCallback(() => {
    clearHoverCloseTimer();
    openedByHoverRef.current = false;
    blurIfInside(servicesPanelRef.current);
    setIsServicesOpen(false);
    setRestoreScrollOnUnlock(true);
    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : mobileTriggerRef.current;
    setIsMobileOpen(true);
  }, [clearHoverCloseTimer]);

  const toggleMobileMenu = useCallback(() => {
    if (isMobileOpen) {
      closeMobileMenu({ restoreFocus: true, restoreScroll: true });
    } else {
      openMobileMenu();
    }
  }, [isMobileOpen, closeMobileMenu, openMobileMenu]);

  const closeServicesDropdown = useCallback(
    (options?: { restoreFocus?: boolean }) => {
      clearHoverCloseTimer();
      openedByHoverRef.current = false;
      if (options?.restoreFocus) {
        servicesToggleBtnRef.current?.focus();
      } else {
        blurIfInside(servicesPanelRef.current);
      }
      setIsServicesOpen(false);
    },
    [clearHoverCloseTimer],
  );

  const handleToggleGroup = useCallback((groupId: string) => {
    setExpandedGroupIds((prev) => {
      const next = new Set(prev);
      if (next.has(groupId)) {
        next.delete(groupId);
      } else {
        next.add(groupId);
      }
      return next;
    });
  }, []);

  const handleMobileLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, targetHref: string) => {
      if (!isPlainLeftClick(event)) {
        return;
      }
      const isSameRoute = targetHref === pathname;
      closeMobileMenu({
        restoreFocus: isSameRoute,
        restoreScroll: isSameRoute,
      });
    },
    [pathname, closeMobileMenu],
  );

  const handleDesktopLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (!isPlainLeftClick(event)) {
        return;
      }
      closeServicesDropdown({ restoreFocus: false });
    },
    [closeServicesDropdown],
  );

  const handleServicesToggleClick = useCallback(() => {
    clearHoverCloseTimer();
    if (isServicesOpen && openedByHoverRef.current) {
      // Clicking a hover-opened trigger pins it open instead of immediately slamming it shut
      openedByHoverRef.current = false;
      return;
    }
    if (isServicesOpen) {
      closeServicesDropdown({ restoreFocus: false });
    } else {
      openedByHoverRef.current = false;
      setIsServicesOpen(true);
    }
  }, [clearHoverCloseTimer, isServicesOpen, closeServicesDropdown]);

  const handleServicesToggleKeyDown = useCallback(
    (event: ReactKeyboardEvent<HTMLButtonElement>) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        clearHoverCloseTimer();
        openedByHoverRef.current = false;
        if (isServicesOpen) {
          const firstLink =
            servicesPanelRef.current?.querySelector<HTMLElement>("a[href]");
          firstLink?.focus();
        } else {
          focusServicesFirstLinkRef.current = true;
          setIsServicesOpen(true);
        }
      }
    },
    [clearHoverCloseTimer, isServicesOpen],
  );

  // Scoped GSAP timelines for mobile overlay + desktop Services descriptor panel
  useNavigationMotion({
    scopeRef,
    mobileSheetRef,
    servicesPanelRef,
    isMobileOpen,
    isServicesOpen,
    onMobileStateChange: setMobileMotionState,
    onServicesStateChange: setServicesMotionState,
  });

  // CLS-free background scroll lock strictly while mobile modal overlay is active
  useScrollLock({
    locked: isMobileOpen,
    restoreScroll: restoreScrollOnUnlock,
  });

  // Move focus to Close button inside modal overlay once visibility flips active
  useEffect(() => {
    if (!isMobileOpen) {
      return;
    }
    const frameId = window.requestAnimationFrame(() => {
      mobileCloseRef.current?.focus();
    });
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [isMobileOpen]);

  // Move focus to first Services link after ArrowDown opens panel and commits inert=false
  useEffect(() => {
    if (!isServicesOpen || !focusServicesFirstLinkRef.current) {
      return;
    }
    focusServicesFirstLinkRef.current = false;
    const frameId = window.requestAnimationFrame(() => {
      const firstLink =
        servicesPanelRef.current?.querySelector<HTMLElement>("a[href]");
      firstLink?.focus();
    });
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [isServicesOpen]);

  // Clear pending hover timer & panel focus cleanly on route transitions
  useEffect(() => {
    clearHoverCloseTimer();
    openedByHoverRef.current = false;
    blurIfInside(mobileSheetRef.current);
    blurIfInside(servicesPanelRef.current);
  }, [pathname, clearHoverCloseTimer]);

  // Responsive breakpoint switch guard (event-driven media query listener crossing 1024px)
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof window.matchMedia !== "function"
    ) {
      return;
    }

    const desktopMedia = window.matchMedia(MOTION_MEDIA_QUERIES.desktop);
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        blurIfInside(mobileSheetRef.current);
        previouslyFocusedRef.current = null;
        setRestoreScrollOnUnlock(true);
        setIsMobileOpen(false);
      } else {
        clearHoverCloseTimer();
        openedByHoverRef.current = false;
        blurIfInside(servicesPanelRef.current);
        setIsServicesOpen(false);
      }
    };

    desktopMedia.addEventListener("change", handleBreakpointChange);
    return () => {
      desktopMedia.removeEventListener("change", handleBreakpointChange);
    };
  }, [clearHoverCloseTimer]);

  // Passive rAF-throttled scroll probe transitioning transparent top bar -> crisp solid white bar
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    let rafId: number | null = null;

    const evaluateScrollState = () => {
      rafId = null;
      if (!isMobileOpen) {
        setIsScrolled(window.scrollY > SCROLL_SOLID_THRESHOLD_PX);
      }
    };

    const scheduleEvaluate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(evaluateScrollState);
      }
    };

    scheduleEvaluate();

    window.addEventListener("scroll", scheduleEvaluate, { passive: true });
    window.addEventListener("resize", scheduleEvaluate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleEvaluate);
      window.removeEventListener("resize", scheduleEvaluate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [pathname, isMobileOpen]);

  // Modal keyboard accessibility: Escape dismissal + Tab / Shift+Tab focus containment
  useEffect(() => {
    if (!isMobileOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMobileMenu({ restoreFocus: true, restoreScroll: true });
        return;
      }

      if (event.key === "Tab" && mobileSheetRef.current) {
        const focusables = Array.from(
          mobileSheetRef.current.querySelectorAll<HTMLElement>(
            FOCUSABLE_SELECTOR,
          ),
        ).filter(isVisibleFocusable);

        if (focusables.length === 0) {
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeEl = document.activeElement;

        if (event.shiftKey) {
          if (activeEl === first || !mobileSheetRef.current.contains(activeEl)) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          activeEl === last ||
          !mobileSheetRef.current.contains(activeEl)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileOpen, closeMobileMenu]);

  // Desktop Services dropdown Escape key & outside click dismissal
  useEffect(() => {
    if (!isServicesOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeServicesDropdown({ restoreFocus: true });
      }
    };

    const handlePointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) {
        return;
      }
      const inTrigger = servicesTriggerRegionRef.current?.contains(target);
      const inPanel = servicesPanelRef.current?.contains(target);
      if (!inTrigger && !inPanel) {
        closeServicesDropdown({ restoreFocus: false });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [isServicesOpen, closeServicesDropdown]);

  // Clean up any pending hover timer on unmount
  useEffect(() => {
    return () => {
      clearHoverCloseTimer();
    };
  }, [clearHoverCloseTimer]);

  const handleServicesPointerEnter = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!isFinePointer || event.pointerType !== "mouse") {
        return;
      }
      clearHoverCloseTimer();
      if (!isServicesOpen) {
        openedByHoverRef.current = true;
      }
      setIsServicesOpen(true);
    },
    [isFinePointer, isServicesOpen, clearHoverCloseTimer],
  );

  const handleServicesPointerLeave = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!isFinePointer || event.pointerType !== "mouse") {
        return;
      }
      clearHoverCloseTimer();
      hoverCloseTimerRef.current = window.setTimeout(() => {
        openedByHoverRef.current = false;
        blurIfInside(servicesPanelRef.current);
        setIsServicesOpen(false);
      }, DROPDOWN_HOVER_CLOSE_DELAY_MS);
    },
    [isFinePointer, clearHoverCloseTimer],
  );

  const handleServicesBlur = useCallback((event: FocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget as Node | null;
    if (!nextTarget) {
      return;
    }
    if (!servicesTriggerWrapRef.current?.contains(nextTarget)) {
      openedByHoverRef.current = false;
      setIsServicesOpen(false);
    }
  }, []);

  const isSolidSurface = isScrolled || isServicesOpen || isMobileOpen;

  return (
    <div
      ref={scopeRef}
      data-nav-mobile-state={mobileMotionState}
      data-nav-services-state={servicesMotionState}
    >
      {/* First-element keyboard-accessible skip landmark (WAAW + WCAG 2.2 AA) */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Fixed WAAW Light-Only Monochromatic Global Header Bar */}
      <header
        data-surface="light"
        data-header-scrolled={isSolidSurface ? "true" : "false"}
        aria-hidden={isMobileOpen || undefined}
        inert={isMobileOpen}
        className={cn(
          "fixed inset-x-0 top-0 z-header h-header border-b pr-scrollbar-safe transition-[background-color,border-color,color] duration-base ease-editorial",
          isSolidSurface
            ? "border-divider bg-background text-foreground"
            : "border-transparent bg-transparent text-foreground",
        )}
      >
        <Container
          size="standard"
          className="relative z-sticky flex h-full items-center justify-between gap-4 xl:grid xl:grid-header-3track"
        >
          {/* Left Track: Verified Black Brand Wordmark for Light Backgrounds */}
          <div className="flex items-center xl:justify-self-start">
            <NavigationBrand onClick={handleDesktopLinkClick} />
          </div>

          {/* Centre Track (Desktop >= 1024px): 6 Approved Primary Destinations */}
          <nav
            aria-label="Primary navigation"
            className="hidden h-full lg:flex lg:items-center xl:justify-self-center"
          >
            <ul className="flex h-full items-center gap-0.5 xl:gap-1.5">
              {PRIMARY_NAVIGATION.map((item) => {
                const active = isRouteActive(
                  pathname,
                  item.href,
                  item.activeMatchPrefixes,
                );

                if (item.hasDesktopDropdown) {
                  return (
                    <li
                      key={item.id}
                      ref={servicesTriggerWrapRef}
                      onBlur={handleServicesBlur}
                      className="flex h-full items-center"
                    >
                      <div
                        ref={servicesTriggerRegionRef}
                        onPointerEnter={handleServicesPointerEnter}
                        onPointerLeave={handleServicesPointerLeave}
                        className="flex h-full items-center"
                      >
                        <NavigationLink
                          href={item.href}
                          label={item.label}
                          variant="desktop"
                          active={active}
                          onClick={handleDesktopLinkClick}
                          className="pr-1 xl:pr-1"
                        />
                        <button
                          ref={servicesToggleBtnRef}
                          type="button"
                          aria-expanded={isServicesOpen}
                          aria-controls={servicesDropdownId}
                          aria-label={
                            isServicesOpen
                              ? "Close Services menu"
                              : "Open Services menu"
                          }
                          onClick={handleServicesToggleClick}
                          onKeyDown={handleServicesToggleKeyDown}
                          className="-ml-0.5 inline-flex min-h-11 min-w-8 cursor-pointer items-center justify-start rounded-subtle pl-1 pr-2 text-text-secondary transition-colors duration-fast hover:text-foreground"
                        >
                          <svg
                            data-services-chevron=""
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="h-3.5 w-3.5 shrink-0"
                          >
                            <path
                              d="M3.5 6L8 10.5L12.5 6"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="square"
                            />
                          </svg>
                        </button>
                      </div>

                      {/* Mounted inline inside Services <li> for WCAG 2.4.3 natural keyboard focus flow */}
                      <ServicesDropdown
                        id={servicesDropdownId}
                        isOpen={isServicesOpen}
                        pathname={pathname}
                        panelRef={servicesPanelRef}
                        onClose={() =>
                          closeServicesDropdown({ restoreFocus: false })
                        }
                        onPointerEnter={handleServicesPointerEnter}
                        onPointerLeave={handleServicesPointerLeave}
                        onBlur={handleServicesBlur}
                        onLinkClick={handleDesktopLinkClick}
                      />
                    </li>
                  );
                }

                return (
                  <li key={item.id} className="flex h-full items-center">
                    <NavigationLink
                      href={item.href}
                      label={item.label}
                      variant="desktop"
                      active={active}
                      onClick={handleDesktopLinkClick}
                    />
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Track: Monochromatic Primary CTA (Desktop) / Menu Trigger (Tablet & Mobile) */}
          <div className="flex items-center gap-3 xl:justify-self-end">
            {/* Wrapper isolates responsive hiding from ButtonLink's inline-flex (Tailwind v4 cascade safety) */}
            <div className="hidden lg:block">
              <ButtonLink
                href={HEADER_PRIMARY_CTA.href}
                variant="primary"
                shape="pill"
                size="sm"
                data-cta-location={HEADER_PRIMARY_CTA.analyticsLocation}
                onClick={handleDesktopLinkClick}
                className="whitespace-nowrap"
              >
                {HEADER_PRIMARY_CTA.label}
              </ButtonLink>
            </div>

            <MenuTrigger
              ref={mobileTriggerRef}
              isOpen={isMobileOpen}
              controlsId={mobileMenuId}
              onClick={toggleMobileMenu}
              className="lg:hidden"
            />
          </div>
        </Container>
      </header>

      {/* Mobile & Tablet Full-Screen Light Numbered Editorial Sheet */}
      <NavigationMenu
        id={mobileMenuId}
        headingId={mobileHeadingId}
        isOpen={isMobileOpen}
        pathname={pathname}
        expandedGroupIds={expandedGroupIds}
        sheetRef={mobileSheetRef}
        closeButtonRef={mobileCloseRef}
        onClose={() =>
          closeMobileMenu({ restoreFocus: true, restoreScroll: true })
        }
        onToggleGroup={handleToggleGroup}
        onLinkClick={handleMobileLinkClick}
      />
    </div>
  );
}
