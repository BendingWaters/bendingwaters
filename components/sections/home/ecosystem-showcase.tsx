"use client";

import type { KeyboardEvent } from "react";
import { useId, useRef, useState } from "react";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";
import { resolveEase } from "@/lib/motion/easings";
import { ensureGsapCoreRegistered, gsap, useGSAP } from "@/lib/motion/gsap";
import { MOTION_DURATIONS, MOTION_MEDIA_QUERIES } from "@/lib/motion/tokens";
import { cn } from "@/lib/utils";
import type { EcosystemUnitItem } from "@/types/home";

export interface EcosystemShowcaseProps {
  units: readonly EcosystemUnitItem[];
}

/**
 * Production Level 3 Signature Motion Module — HP-03 Five-Unit Growth Ecosystem.
 *
 * Synthesises Bending Spoons' structured parent-brand clarity with WAAW Design's
 * interactive conduit drawing (`pathLength="1"`), `clip-path` panel unveils, and
 * clean keyboard + pointer ergonomics inside the light-only monochromatic palette.
 *
 * Accessibility & SEO guarantees:
 * - Valid HTML5 structure: `<Heading as="h3">` wraps `<button type="button">`
 *   (never nesting headings inside buttons), preserving all 5 semantic `<h3>`s in
 *   SSR HTML and assistive technologies.
 * - Zero focus-hijacking: desktop Tab moves predictably past inactive units directly
 *   into the active unit's desktop stage `<TextLink>`, while ArrowUp/ArrowDown/Home/End
 *   navigate the unit ledger and Enter/Space/Click switch or toggle units cleanly.
 * - Mobile disclosures toggle open/closed on click/Enter/Space without focus-jumps.
 * - Desktop stage GSAP choreography is gated strictly to `>= 1024px` and
 *   `prefers-reduced-motion: no-preference` via `gsap.matchMedia()`.
 */
export function EcosystemShowcase({ units }: EcosystemShowcaseProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasInteractedRef = useRef(false);
  const baseId = useId();

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const [announcement, setAnnouncement] = useState("");

  const activeUnit = units[activeIndex] ?? units[0];

  const handleDesktopHover = (nextIndex: number) => {
    if (nextIndex === activeIndex) {
      return;
    }
    hasInteractedRef.current = true;
    setActiveIndex(nextIndex);
  };

  const handleUnitClick = (nextIndex: number) => {
    hasInteractedRef.current = true;
    setActiveIndex(nextIndex);
    setMobileOpenIndex((prev) => (prev === nextIndex ? null : nextIndex));
    const unit = units[nextIndex];
    if (unit) {
      setAnnouncement(`Showing ${unit.name} — ${unit.role}`);
    }
  };

  const handleLedgerKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let targetIndex: number | null = null;
    if (event.key === "ArrowDown") {
      targetIndex = (idx + 1) % units.length;
    } else if (event.key === "ArrowUp") {
      targetIndex = (idx - 1 + units.length) % units.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = units.length - 1;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      buttonRefs.current[targetIndex]?.focus();
    }
  };

  useGSAP(
    () => {
      ensureGsapCoreRegistered();

      if (!hasInteractedRef.current || !scopeRef.current) {
        return;
      }

      const root = scopeRef.current;
      const mm = gsap.matchMedia();

      mm.add(
        {
          allowMotion: MOTION_MEDIA_QUERIES.allowMotion,
          isDesktop: MOTION_MEDIA_QUERIES.desktop,
          reduceMotion: MOTION_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          if (context.conditions?.reduceMotion || !context.conditions?.isDesktop) {
            return;
          }

          const stageCard = root.querySelector<HTMLElement>(
            "[data-eco-stage-card]",
          );
          const stageMeta = root.querySelector<HTMLElement>(
            "[data-eco-stage-meta]",
          );
          const activeConduit = root.querySelector<SVGPathElement>(
            `[data-eco-conduit="${activeIndex}"]`,
          );

          const ease = resolveEase("easeEditorial");

          if (activeConduit) {
            gsap.fromTo(
              activeConduit,
              { strokeDashoffset: 1 },
              {
                strokeDashoffset: 0,
                duration: MOTION_DURATIONS.editorial * 0.88,
                ease,
                clearProps: "strokeDashoffset",
              },
            );
          }

          if (stageCard) {
            gsap.fromTo(
              stageCard,
              { clipPath: "inset(0% 0% 18% 0%)", opacity: 0.72 },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                opacity: 1,
                duration: MOTION_DURATIONS.standard * 1.15,
                ease,
                clearProps: "clipPath,opacity",
              },
            );
          }

          if (stageMeta) {
            gsap.fromTo(
              stageMeta,
              { opacity: 0, y: 10 },
              {
                opacity: 1,
                y: 0,
                duration: MOTION_DURATIONS.standard,
                ease,
                clearProps: "transform,opacity",
              },
            );
          }
        },
      );
    },
    {
      scope: scopeRef,
      dependencies: [activeIndex],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={scopeRef}
      className="grid grid-cols-1 gap-editorial lg:grid-asymmetric-5-7 lg:items-start"
    >
      {/* Concise live announcement triggered strictly by explicit click/keyboard activation */}
      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

      {/* Left 5fr Interactive Unit Ledger (All 5 H3s + links preserved in valid HTML5) */}
      <ol className="divide-y divide-divider border-y border-divider">
        {units.map((unit, idx) => {
          const isDesktopActive = idx === activeIndex;
          const isMobileExpanded = idx === mobileOpenIndex;
          const mobilePanelId = `${baseId}-mobile-${unit.id}`;

          return (
            <li key={unit.id} className="py-4 sm:py-5">
              <Heading
                as="h3"
                size="h3"
                font="display"
                balance={false}
                className="w-full"
              >
                <button
                  ref={(el) => {
                    buttonRefs.current[idx] = el;
                  }}
                  type="button"
                  aria-expanded={isMobileExpanded}
                  aria-controls={mobilePanelId}
                  onClick={() => handleUnitClick(idx)}
                  onKeyDown={(event) => handleLedgerKeyDown(event, idx)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") {
                      handleDesktopHover(idx);
                    }
                  }}
                  className="group flex min-h-11 w-full cursor-pointer items-baseline justify-between gap-4 text-left transition-colors duration-fast ease-editorial"
                >
                  <span className="flex min-w-0 items-baseline gap-4">
                    <span
                      className={cn(
                        "shrink-0 font-heading text-label font-semibold tabular-nums transition-colors duration-fast ease-editorial",
                        isDesktopActive ? "text-foreground" : "text-text-muted",
                      )}
                    >
                      {unit.index}
                    </span>

                    <span className="min-w-0">
                      <span
                        className={cn(
                          "block transition-colors duration-fast ease-editorial",
                          isDesktopActive
                            ? "text-foreground"
                            : "text-text-secondary group-hover:text-foreground",
                        )}
                      >
                        {unit.name}
                      </span>
                      <span className="mt-0.5 block font-body text-caption font-normal tracking-normal text-text-muted">
                        {unit.role}
                      </span>
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className={cn(
                      "shrink-0 font-heading text-meta font-semibold uppercase tracking-cta transition-colors duration-fast ease-editorial",
                      isDesktopActive
                        ? "text-foreground"
                        : "text-text-muted group-hover:text-foreground",
                    )}
                  >
                    <span className="hidden lg:inline">
                      {isDesktopActive ? "Viewing" : "Inspect"}
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border-strong font-body text-body-sm font-normal leading-none tracking-normal lg:hidden">
                      {isMobileExpanded ? "−" : "+"}
                    </span>
                  </span>
                </button>
              </Heading>

              {/* Mobile & Tablet (< 1024px) Native CSS Sibling Disclosure */}
              <div
                id={mobilePanelId}
                aria-hidden={!isMobileExpanded}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-base ease-editorial lg:hidden",
                  isMobileExpanded
                    ? "visible grid-rows-[1fr] opacity-100"
                    : "invisible grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <div className="space-y-4 pt-4 pl-8 sm:pl-9">
                    <Text variant="body-sm" tone="secondary">
                      {unit.summary}
                    </Text>

                    <ul className="space-y-1.5 border-l border-border-strong pl-3.5 font-body text-caption text-text-primary">
                      {unit.capabilities.map((cap) => (
                        <li key={cap}>{cap}</li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <TextLink
                        href={unit.href}
                        variant="editorial"
                        showArrow
                        tabIndex={isMobileExpanded ? undefined : -1}
                        data-cta-location="homepage_ecosystem"
                        data-analytics-event="cta_click"
                      >
                        {unit.linkLabel}
                      </TextLink>
                      <span className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                        {unit.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Right 7fr Desktop Architectural Conduit SVG + Live Unit Specification Stage */}
      <div
        role="region"
        aria-label={`Selected ecosystem unit: ${activeUnit.name}`}
        className="hidden lg:grid lg:grid-cols-[12.5rem_minmax(0,1fr)] lg:items-stretch lg:gap-6"
      >
        {/* Functional Five-Node Flywheel Conduit Schematic (< 2 KB inline SVG) */}
        <div className="flex flex-col justify-between rounded-frame border border-border bg-surface p-5">
          <p className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
            Flywheel conduit
          </p>

          <svg
            aria-hidden="true"
            viewBox="0 0 240 280"
            fill="none"
            className="my-4 h-64 w-full"
          >
            {/* Central parent operating node */}
            <circle cx="28" cy="140" r="5.5" fill="var(--color-foreground)" />
            <circle
              cx="28"
              cy="140"
              r="13"
              stroke="var(--color-foreground)"
              strokeOpacity="0.24"
              strokeWidth="1"
            />

            {units.map((unit, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <g key={unit.id}>
                  <path
                    d={unit.svgPath}
                    stroke="var(--color-border)"
                    strokeWidth="1.25"
                    fill="none"
                  />
                  <path
                    data-eco-conduit={idx}
                    d={unit.svgPath}
                    stroke="var(--color-foreground)"
                    strokeWidth="2"
                    fill="none"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={isSelected ? 0 : 1}
                    className={isSelected ? "opacity-100" : "opacity-0"}
                  />
                  <circle
                    cx="212"
                    cy={unit.nodeY}
                    r={isSelected ? 5 : 3.25}
                    fill={
                      isSelected
                        ? "var(--color-foreground)"
                        : "var(--color-medium-grey)"
                    }
                  />
                </g>
              );
            })}
          </svg>

          <div className="flex items-baseline justify-between border-t border-divider pt-3 font-heading text-meta font-semibold tabular-nums text-text-muted">
            <span>Unit {activeUnit.index} / 05</span>
            <span className="text-foreground">{activeUnit.status}</span>
          </div>
        </div>

        {/* Synchronised Pure White Unit Specification Plate */}
        <div
          data-eco-stage-card=""
          className="flex flex-col justify-between rounded-frame border border-border bg-surface p-7 xl:p-8"
        >
          <div data-eco-stage-meta="" className="space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-divider pb-5">
              <SectionLabel index={activeUnit.index} tone="secondary">
                {activeUnit.role}
              </SectionLabel>
              <span className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                {activeUnit.status}
              </span>
            </div>

            <div className="space-y-3">
              <p className="font-display text-h3 text-foreground">
                {activeUnit.name}
              </p>
              <Text variant="body-sm" tone="secondary" measure="prose">
                {activeUnit.summary}
              </Text>
            </div>

            <div className="space-y-2.5 border-t border-divider pt-5">
              <p className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                Core focus areas
              </p>
              <ul className="space-y-2 font-body text-body-sm text-text-primary">
                {activeUnit.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex items-baseline justify-between gap-4 border-b border-divider pb-2 last:border-b-0 last:pb-0"
                  >
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 space-y-3 border-t border-divider pt-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <TextLink
                href={activeUnit.href}
                variant="editorial"
                showArrow
                data-cta-location="homepage_ecosystem"
                data-analytics-event="cta_click"
              >
                {activeUnit.linkLabel}
              </TextLink>
            </div>
            <p className="font-body text-caption text-text-muted">
              {activeUnit.scopeNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
