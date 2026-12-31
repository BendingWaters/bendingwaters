"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useMotionPreference } from "@/hooks/motion/use-motion-preference";
import { resolveEase } from "@/lib/motion/easings";
import { ensureGsapCoreRegistered, gsap, useGSAP } from "@/lib/motion/gsap";
import { MOTION_DURATIONS, MOTION_STAGGERS } from "@/lib/motion/tokens";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";

const SAMPLE_NAV_ITEMS = [
  { index: "01", label: "Services", meta: "Sample capability directory" },
  { index: "02", label: "Real Estate", meta: "Sample priority vertical" },
  { index: "03", label: "Ecosystem", meta: "Sample five-unit overview" },
  { index: "04", label: "Selected Work", meta: "Sample monograph archive" },
  { index: "05", label: "Insights", meta: "Sample editorial library" },
  { index: "06", label: "About", meta: "Sample organisation profile" },
] as const;

export interface NavigationTimelinePrototypeProps {
  durationScale?: number;
  ease?: string;
  simulateReducedMotion?: boolean;
}

/**
 * Isolated Phase 09 Navigation Timeline Prototype (Light-Only Monochromatic Amendment).
 * Demonstrates single reversible GSAP timeline, rapid interrupted open/close stability,
 * modal Tab/Shift+Tab focus containment, synchronous focus restoration before aria-hidden,
 * Escape dismissal, backdrop click, and instant reduced-motion parity.
 * NOT the production header or navigation.
 */
export function NavigationTimelinePrototype({
  durationScale = 1,
  ease = "easeEditorial",
  simulateReducedMotion = false,
}: NavigationTimelinePrototypeProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const panelId = useId();
  const titleId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [toggleCount, setToggleCount] = useState(0);
  const [lastSelected, setLastSelected] = useState<string | null>(null);
  const prefersReducedMotion = useMotionPreference();
  const isReduced = prefersReducedMotion || simulateReducedMotion;

  const closeOverlay = useCallback(() => {
    // Move focus back to trigger synchronously BEFORE aria-hidden="true" renders
    triggerRef.current?.focus();
    setToggleCount((prev) => prev + 1);
    setIsOpen(false);
  }, []);

  const handleToggle = () => {
    if (isOpen) {
      closeOverlay();
    } else {
      setToggleCount((prev) => prev + 1);
      setIsOpen(true);
    }
  };

  useGSAP(
    () => {
      ensureGsapCoreRegistered();
      const stage = stageRef.current;
      if (!stage) {
        return;
      }

      const backdrop = stage.querySelector<HTMLElement>("[data-nav-backdrop]");
      const sheet = sheetRef.current;
      const rows = stage.querySelectorAll<HTMLElement>("[data-nav-row]");
      const footerBar = stage.querySelector<HTMLElement>("[data-nav-footer]");
      const iconTop = stage.querySelector<HTMLElement>("[data-icon-top]");
      const iconBottom = stage.querySelector<HTMLElement>("[data-icon-bottom]");

      if (!backdrop || !sheet) {
        return;
      }

      const resolvedEase = resolveEase(ease);

      const tl = gsap.timeline({
        paused: true,
        reversed: true,
        defaults: { ease: resolvedEase },
      });

      tl.fromTo(
        backdrop,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: MOTION_DURATIONS.fast * durationScale },
        0,
      )
        .fromTo(
          sheet,
          { clipPath: "inset(0% 0% 100% 0%)", autoAlpha: 0 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            autoAlpha: 1,
            duration: MOTION_DURATIONS.standard * durationScale,
          },
          0,
        )
        .fromTo(
          rows,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: MOTION_DURATIONS.standard * durationScale,
            stagger: MOTION_STAGGERS.word * durationScale,
          },
          0.1 * durationScale,
        );

      if (footerBar) {
        tl.fromTo(
          footerBar,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: MOTION_DURATIONS.fast * durationScale,
          },
          0.2 * durationScale,
        );
      }

      if (iconTop && iconBottom) {
        tl.to(
          iconTop,
          { y: 4, rotation: 45, duration: MOTION_DURATIONS.fast },
          0,
        ).to(
          iconBottom,
          { y: -4, rotation: -45, duration: MOTION_DURATIONS.fast },
          0,
        );
      }

      timelineRef.current = tl;
      tl.progress(isOpen ? 1 : 0).pause();

      return () => {
        timelineRef.current = null;
      };
    },
    {
      scope: stageRef,
      dependencies: [durationScale, ease],
      revertOnUpdate: true,
    },
  );

  // Sync open/close playback cleanly and ensure visibility is active before focusing closeRef
  useEffect(() => {
    const tl = timelineRef.current;
    const sheet = sheetRef.current;
    if (!tl) {
      return;
    }

    if (isReduced) {
      tl.progress(isOpen ? 1 : 0).pause();
      if (isOpen) {
        closeRef.current?.focus();
      }
      return;
    }

    if (isOpen) {
      if (sheet) {
        gsap.set(sheet, { visibility: "visible" });
      }
      tl.timeScale(1).play();
      closeRef.current?.focus();
    } else {
      tl.timeScale(1.25).reverse();
    }
  }, [isOpen, isReduced]);

  // Escape dismissal + modal Tab / Shift+Tab focus containment inside the prototype dialog
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeOverlay();
        return;
      }

      if (event.key === "Tab" && sheetRef.current) {
        const focusables = Array.from(
          sheetRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]):not([tabindex="-1"]), a[href]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) {
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeOverlay]);

  return (
    <div
      ref={stageRef}
      data-surface="light"
      className="relative overflow-hidden rounded-panel border border-border bg-background text-foreground"
    >
      {/* Simulated Compact Light Top Bar inside Prototype Frame */}
      <div className="relative z-20 flex items-center justify-between gap-4 border-b border-divider bg-background px-6 py-4">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-block h-2.5 w-2.5 bg-foreground"
          />
          <Text
            as="span"
            variant="meta"
            tone="primary"
            className="uppercase tracking-label"
          >
            Isolated Nav Overlay Prototype · Not Production Header
          </Text>
        </div>

        <div className="flex items-center gap-4">
          <Text as="span" variant="meta" tone="muted" className="hidden sm:inline">
            Toggles: {toggleCount}
            {lastSelected ? ` · Last: ${lastSelected}` : ""}
          </Text>
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={handleToggle}
            className="inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-subtle border border-border-strong px-4 py-2 font-body text-body-sm font-semibold text-foreground transition-colors hover:border-foreground hover:bg-surface"
          >
            <span>{isOpen ? "Close" : "Menu"}</span>
            <span
              aria-hidden="true"
              className="relative flex h-3 w-4 flex-col justify-between"
            >
              <span
                data-icon-top=""
                className="block h-[1.5px] w-full origin-center bg-current"
              />
              <span
                data-icon-bottom=""
                className="block h-[1.5px] w-full origin-center bg-current"
              />
            </span>
          </button>
        </div>
      </div>

      {/* Prototype Canvas Body */}
      <div className="relative min-h-[29rem] bg-background p-6 md:p-10">
        <div className="max-w-lg space-y-4">
          <SectionLabel tone="secondary" marker="bar">
            Reversible GSAP Timeline Verification
          </SectionLabel>
          <Heading as="h3" size="h3">
            Click &ldquo;Menu&rdquo; repeatedly mid-animation, Tab inside, or press Escape.
          </Heading>
          <Text variant="body-sm" tone="secondary">
            Driven by one paused reversible timeline (
            <code className="font-mono text-caption text-foreground">
              tl.play()
            </code>{" "}
            /{" "}
            <code className="font-mono text-caption text-foreground">
              tl.timeScale(1.25).reverse()
            </code>
            ) with modal Tab containment, visible backdrop dismissal,
            synchronous focus restoration before{" "}
            <code className="font-mono text-caption text-foreground">
              aria-hidden
            </code>
            , and instant reduced-motion snapping.
          </Text>
        </div>

        {/* Clickable Monochromatic Dimmed Backdrop */}
        <div
          data-nav-backdrop=""
          aria-hidden="true"
          onClick={closeOverlay}
          className="invisible absolute inset-0 z-10 bg-pure-black/20 opacity-0"
        />

        {/* Numbered WAAW-Inspired Light Sheet Overlay (Inset inside backdrop) */}
        <div
          ref={sheetRef}
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-hidden={!isOpen}
          className="invisible absolute inset-3 z-20 flex flex-col justify-between rounded-frame border border-border-strong bg-background p-5 opacity-0 md:inset-5 md:p-7"
        >
          <div className="flex items-center justify-between border-b border-divider pb-3">
            <SectionLabel id={titleId} tone="primary">
              Sample Numbered Directory (01–06)
            </SectionLabel>
            <button
              ref={closeRef}
              type="button"
              tabIndex={isOpen ? 0 : -1}
              onClick={closeOverlay}
              className="inline-flex min-h-11 cursor-pointer items-center rounded-subtle px-3 text-body-sm font-medium text-text-secondary transition-colors hover:bg-surface hover:text-foreground"
            >
              Close (Esc)
            </button>
          </div>

          <ul className="divide-y divide-divider py-1">
            {SAMPLE_NAV_ITEMS.map((item) => (
              <li key={item.index} data-nav-row="">
                <button
                  type="button"
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => {
                    setLastSelected(`${item.index} ${item.label}`);
                    closeOverlay();
                  }}
                  className="group flex min-h-11 w-full cursor-pointer items-baseline justify-between gap-4 py-2 text-left transition-colors hover:text-text-secondary"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-heading text-label font-semibold tabular-nums text-text-muted group-hover:text-foreground">
                      {item.index}
                    </span>
                    <span className="font-display text-h4 text-foreground group-hover:text-text-secondary">
                      {item.label}
                    </span>
                  </span>
                  <span className="hidden text-caption text-text-muted sm:inline">
                    {item.meta}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div
            data-nav-footer=""
            className="flex flex-wrap items-center justify-between gap-4 border-t border-divider pt-3"
          >
            <Text as="span" variant="caption" tone="muted">
              Focus trapped inside dialog · Click backdrop or Esc to restore focus
            </Text>
            <Button
              variant="primary"
              size="sm"
              tabIndex={isOpen ? 0 : -1}
              onClick={() => {
                setLastSelected("Primary Action");
                closeOverlay();
              }}
            >
              Sample Primary Action
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
