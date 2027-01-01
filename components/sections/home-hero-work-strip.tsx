"use client";

import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/container";
import { TextLink } from "@/components/ui/text-link";

export interface HomeHeroWorkStripProps {
  ariaLabel: string;
  caption: string;
  allLabel: string;
  allHref: string;
  children: ReactNode;
}

/**
 * Accessible horizontal scroll rail wrapping SSR-rendered Bending Waters Africa
 * verified portfolio showcase tiles. Provides native swipe/trackpad scrolling
 * aligned pixel-for-pixel with Container gutters (`px-bleed-align` + `scroll-px-bleed-align`),
 * plus understated monochromatic previous/next step controls preserving keyboard focus.
 */
export function HomeHeroWorkStrip({
  ariaLabel,
  caption,
  allLabel,
  allHref,
  children,
}: HomeHeroWorkStripProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncScrollControls = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) {
      return;
    }
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(maxScrollLeft - el.scrollLeft > 8);
  }, []);

  useEffect(() => {
    syncScrollControls();

    const el = scrollerRef.current;
    if (!el) {
      return;
    }

    el.addEventListener("scroll", syncScrollControls, { passive: true });
    window.addEventListener("resize", syncScrollControls, { passive: true });

    return () => {
      el.removeEventListener("scroll", syncScrollControls);
      window.removeEventListener("resize", syncScrollControls);
    };
  }, [syncScrollControls]);

  const handleStep = useCallback(
    (direction: -1 | 1) => {
      if ((direction === -1 && !canScrollPrev) || (direction === 1 && !canScrollNext)) {
        return;
      }

      const el = scrollerRef.current;
      if (!el) {
        return;
      }

      const firstTile = el.querySelector<HTMLElement>("[data-hero-tile-item]");
      const trackGap = trackRef.current
        ? Number.parseFloat(window.getComputedStyle(trackRef.current).columnGap) || 16
        : 16;
      const stepDistance = firstTile
        ? firstTile.offsetWidth + trackGap
        : Math.round(el.clientWidth * 0.72);
      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      el.scrollBy({
        left: direction * stepDistance,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [canScrollPrev, canScrollNext],
  );

  return (
    <div
      data-hero-strip=""
      role="region"
      aria-label={ariaLabel}
      className="mt-8 sm:mt-10 lg:mt-11 short-desktop:mt-6 short-landscape:mt-5"
    >
      {/* Edge-to-edge native horizontal rail: scroll-px-bleed-align preserves gutter snap + focus clearance;
          pt-2 pb-6 clears keyboard focus outlines & entrance transforms without vertical dead space */}
      <div
        ref={scrollerRef}
        className="w-full overflow-x-auto overflow-y-hidden pt-2 pb-6 scroll-px-bleed-align [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory lg:snap-proximity"
      >
        <ul
          ref={trackRef}
          className="flex w-max items-start gap-3 sm:gap-4 px-bleed-align"
        >
          {children}
        </ul>
      </div>

      {/* Understated WAAW-inspired gallery footer bar (compact 2-row grid on mobile, single editorial row on md+) */}
      <Container
        size="standard"
        data-hero-strip-meta=""
        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 md:flex md:items-center md:justify-between md:gap-x-6"
      >
        <p className="col-span-2 font-body text-caption text-text-muted md:col-auto">
          {caption}
        </p>

        <div className="md:mr-auto">
          <TextLink
            href={allHref}
            variant="editorial"
            showArrow
            data-cta-location="homepage_hero_work_strip"
          >
            {allLabel}
          </TextLink>
        </div>

        <div
          role="group"
          aria-label="Scroll selected work"
          className="flex items-center gap-2 justify-self-end"
        >
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-disabled={!canScrollPrev}
            aria-label="Show previous project"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-background text-foreground transition-colors duration-fast ease-editorial hover:border-foreground hover:bg-surface aria-disabled:cursor-not-allowed aria-disabled:border-disabled-border aria-disabled:bg-disabled-bg aria-disabled:text-disabled-fg aria-disabled:hover:border-disabled-border aria-disabled:hover:bg-disabled-bg"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-4 w-4"
            >
              <path
                d="M10.25 3.75L6 8L10.25 12.25"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-disabled={!canScrollNext}
            aria-label="Show next project"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-border-strong bg-background text-foreground transition-colors duration-fast ease-editorial hover:border-foreground hover:bg-surface aria-disabled:cursor-not-allowed aria-disabled:border-disabled-border aria-disabled:bg-disabled-bg aria-disabled:text-disabled-fg aria-disabled:hover:border-disabled-border aria-disabled:hover:bg-disabled-bg"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-4 w-4"
            >
              <path
                d="M5.75 3.75L10 8L5.75 12.25"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="square"
              />
            </svg>
          </button>
        </div>
      </Container>
    </div>
  );
}
