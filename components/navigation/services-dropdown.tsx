import Link from "next/link";
import type { FocusEvent, MouseEvent, PointerEvent, RefObject } from "react";
import { Container } from "@/components/layout/container";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { SectionLabel } from "@/components/ui/section-label";
import {
  isRouteActive,
  REAL_ESTATE_SPOTLIGHT,
  SERVICES_CAPABILITY_LINKS,
  SERVICES_STAGE_LINKS,
} from "@/data/navigation";
import { cn } from "@/lib/utils";

export interface ServicesDropdownProps {
  id: string;
  isOpen: boolean;
  pathname: string | null;
  panelRef: RefObject<HTMLDivElement | null>;
  onClose: () => void;
  onPointerEnter: (event: PointerEvent<HTMLElement>) => void;
  onPointerLeave: (event: PointerEvent<HTMLElement>) => void;
  onBlur: (event: FocusEvent<HTMLDivElement>) => void;
  onLinkClick: (event: MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * WAAW-inspired 3-zone crawlable desktop Services descriptor panel (light-only monochrome).
 *
 * Mounted directly inside the Services list item so WCAG 2.4.3 DOM focus order
 * flows naturally (`Services link -> Toggle button -> Panel links -> Real Estate`).
 * Because `<header>` creates the `z-header` (40) stacking context, both the backdrop
 * veil and panel sit above all page `z-sticky` (20) elements cleanly.
 */
export function ServicesDropdown({
  id,
  isOpen,
  pathname,
  panelRef,
  onClose,
  onPointerEnter,
  onPointerLeave,
  onBlur,
  onLinkClick,
}: ServicesDropdownProps) {
  const isRealEstateActive = isRouteActive(
    pathname,
    REAL_ESTATE_SPOTLIGHT.href,
  );

  return (
    <>
      {/* Clickable monochromatic dimming veil beneath fixed header */}
      <div
        data-services-backdrop=""
        aria-hidden="true"
        onClick={onClose}
        className="invisible fixed inset-x-0 bottom-0 top-header z-0 bg-pure-black/20 opacity-0"
      />

      {/* Structured 3-zone light editorial dropdown panel (viewport-safe scroll on short laptops) */}
      <div
        ref={panelRef}
        id={id}
        data-surface="light"
        aria-hidden={!isOpen}
        inert={!isOpen}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onBlur={onBlur}
        className="invisible fixed inset-x-0 top-header z-elevated max-h-[calc(100dvh-var(--header-height))] overflow-y-auto overscroll-contain border-b border-divider bg-background text-foreground opacity-0"
      >
        <Container size="standard" className="py-6 xl:py-9">
          <div className="grid grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)_minmax(0,1fr)] gap-6 xl:gap-10">
            {/* Zone 1: Core Capabilities */}
            <div data-services-zone="" className="space-y-4">
              <SectionLabel as="p" tone="muted">
                Core Capabilities
              </SectionLabel>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 xl:gap-x-5 xl:gap-y-2">
                {SERVICES_CAPABILITY_LINKS.map((item) => (
                  <li key={item.id}>
                    <NavigationLink
                      href={item.href}
                      label={item.label}
                      description={item.description}
                      variant="descriptor"
                      active={isRouteActive(
                        pathname,
                        item.href,
                        item.activeMatchPrefixes,
                        item.href === "/services",
                      )}
                      tabIndex={isOpen ? undefined : -1}
                      onClick={onLinkClick}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Zone 2: By Growth Stage */}
            <div
              data-services-zone=""
              className="space-y-4 border-l border-divider pl-6 xl:pl-8"
            >
              <SectionLabel as="p" tone="muted">
                By Growth Stage
              </SectionLabel>
              <ul className="space-y-2">
                {SERVICES_STAGE_LINKS.map((item) => (
                  <li key={item.id}>
                    <NavigationLink
                      href={item.href}
                      label={item.label}
                      description={item.description}
                      variant="descriptor"
                      active={isRouteActive(
                        pathname,
                        item.href,
                        item.activeMatchPrefixes,
                      )}
                      tabIndex={isOpen ? undefined : -1}
                      onClick={onLinkClick}
                    />
                  </li>
                ))}
              </ul>
            </div>

            {/* Zone 3: Priority Industry Vertical — Real Estate Marketing (Light Off-White Inset) */}
            <div data-services-zone="" className="flex flex-col">
              <Link
                href={REAL_ESTATE_SPOTLIGHT.href}
                aria-current={isRealEstateActive ? "page" : undefined}
                tabIndex={isOpen ? undefined : -1}
                onClick={onLinkClick}
                className={cn(
                  "group flex flex-1 flex-col justify-between gap-6 rounded-frame border bg-surface p-6 text-foreground transition-colors duration-base ease-editorial hover:border-foreground",
                  isRealEstateActive
                    ? "border-foreground"
                    : "border-border-strong",
                )}
              >
                <div className="space-y-3">
                  <SectionLabel as="span" tone="primary">
                    {REAL_ESTATE_SPOTLIGHT.eyebrow}
                  </SectionLabel>
                  <p className="font-display text-h3 text-foreground text-balance">
                    {REAL_ESTATE_SPOTLIGHT.title}
                  </p>
                  <p className="font-body text-body-sm text-text-secondary text-pretty">
                    {REAL_ESTATE_SPOTLIGHT.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 font-heading text-label font-semibold uppercase text-foreground">
                  <span>{REAL_ESTATE_SPOTLIGHT.ctaLabel}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="h-3.5 w-3.5 shrink-0 transition-transform duration-base ease-editorial group-hover:translate-x-1 motion-reduce:transition-none"
                  >
                    <path
                      d="M2.5 8H13M13 8L8.75 3.75M13 8L8.75 12.25"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="square"
                    />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
