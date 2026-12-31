import Link from "next/link";
import type { MouseEvent, RefObject } from "react";
import { Container } from "@/components/layout/container";
import { MenuTrigger } from "@/components/navigation/menu-trigger";
import { NavigationBrand } from "@/components/navigation/navigation-brand";
import { NavigationLink } from "@/components/navigation/navigation-link";
import { ButtonLink } from "@/components/ui/button";
import {
  HEADER_PRIMARY_CTA,
  isRouteActive,
  PRIMARY_NAVIGATION,
  VERIFIED_NAV_CONTACT,
} from "@/data/navigation";
import { cn } from "@/lib/utils";

export interface NavigationMenuProps {
  id: string;
  headingId: string;
  isOpen: boolean;
  pathname: string | null;
  expandedGroupIds: ReadonlySet<string>;
  sheetRef: RefObject<HTMLDivElement | null>;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onToggleGroup: (groupId: string) => void;
  onLinkClick: (event: MouseEvent<HTMLAnchorElement>, href: string) => void;
}

/**
 * WAAW-inspired full-screen light-only numbered editorial navigation overlay (`01`–`06`)
 * for mobile and tablet viewports (`< 1024px`).
 *
 * Accessibility & SEO guarantees:
 * - Implements `role="dialog"` + `aria-modal="true"` with dedicated internal top bar
 *   so Tab / Shift+Tab focus traps cleanly across every control including Close.
 * - Uses `inert` + `aria-hidden` + GSAP `autoAlpha` when closed so hidden links stay
 *   server-rendered for crawlers yet never receive keyboard focus.
 * - Uses modern `h-dvh` (`100dvh`) + internal `overflow-y-auto` scroll container so
 *   content remains accessible across mobile browser address bars and short screens.
 */
export function NavigationMenu({
  id,
  headingId,
  isOpen,
  pathname,
  expandedGroupIds,
  sheetRef,
  closeButtonRef,
  onClose,
  onToggleGroup,
  onLinkClick,
}: NavigationMenuProps) {
  return (
    <div
      ref={sheetRef}
      id={id}
      role="dialog"
      aria-modal="true"
      aria-labelledby={headingId}
      aria-hidden={!isOpen}
      inert={!isOpen}
      data-surface="light"
      style={{ paddingRight: "var(--scrollbar-compensation, 0px)" }}
      className="invisible fixed inset-0 z-modal flex h-screen supports-[height:100dvh]:h-dvh flex-col bg-background text-foreground opacity-0 lg:hidden"
    >
      <h2 id={headingId} className="sr-only">
        Site navigation
      </h2>

      {/* Overlay Top Bar (mirrors light header height & alignment cleanly) */}
      <div
        data-mobile-nav-bar=""
        className="h-header shrink-0 border-b border-divider bg-background"
      >
        <Container
          size="standard"
          className="flex h-full items-center justify-between gap-4"
        >
          <NavigationBrand
            tabIndex={isOpen ? undefined : -1}
            onClick={(event) => onLinkClick(event, "/")}
          />
          <MenuTrigger
            ref={closeButtonRef}
            isOpen={true}
            controlsId={id}
            tabIndex={isOpen ? undefined : -1}
            onClick={onClose}
          />
        </Container>
      </div>

      {/* Scrollable Numbered Editorial Directory (01–06) */}
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <Container size="standard" className="py-5 sm:py-8">
          <nav aria-label="Mobile navigation">
            <ul className="divide-y divide-divider">
              {PRIMARY_NAVIGATION.map((item) => {
                const isActive = isRouteActive(
                  pathname,
                  item.href,
                  item.activeMatchPrefixes,
                );
                const hasChildren =
                  Boolean(item.mobileChildren) &&
                  (item.mobileChildren?.length ?? 0) > 0;
                const isExpanded = expandedGroupIds.has(item.id);
                const subPanelId = `${id}-${item.id}-panel`;
                const displayLabel = item.mobileLabel ?? item.label;

                return (
                  <li
                    key={item.id}
                    data-mobile-nav-row=""
                    className="py-2 sm:py-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        tabIndex={isOpen ? undefined : -1}
                        onClick={(event) => onLinkClick(event, item.href)}
                        className={cn(
                          "group relative flex min-h-12 flex-1 items-baseline gap-4 py-1.5 pl-3 transition-colors duration-fast ease-editorial",
                          isActive
                            ? "text-foreground"
                            : "text-foreground hover:text-text-secondary",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-y-2 left-0 w-0.5 transition-colors duration-fast",
                            isActive
                              ? "bg-foreground"
                              : "bg-transparent group-hover:bg-foreground",
                          )}
                        />
                        <span
                          className={cn(
                            "shrink-0 font-heading text-label font-semibold tabular-nums",
                            isActive ? "text-foreground" : "text-text-muted",
                          )}
                        >
                          {item.index}
                        </span>
                        <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-display text-h3 leading-tight text-balance sm:text-h2">
                            {displayLabel}
                          </span>
                          {item.badge ? (
                            <span className="inline-flex items-center rounded-subtle border border-border-strong bg-surface px-2 py-0.5 font-heading text-meta font-semibold uppercase tracking-kicker text-foreground">
                              {item.badge}
                            </span>
                          ) : null}
                        </span>
                      </Link>

                      {hasChildren ? (
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={subPanelId}
                          aria-label={`${isExpanded ? "Collapse" : "Expand"} ${displayLabel} links`}
                          tabIndex={isOpen ? undefined : -1}
                          onClick={() => onToggleGroup(item.id)}
                          className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-subtle border border-border-strong text-text-secondary transition-colors duration-fast hover:border-foreground hover:bg-surface hover:text-foreground"
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            fill="none"
                            className={cn(
                              "h-4 w-4 transition-transform duration-base ease-editorial motion-reduce:transition-none",
                              isExpanded && "rotate-180",
                            )}
                          >
                            <path
                              d="M3.5 6L8 10.5L12.5 6"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="square"
                            />
                          </svg>
                        </button>
                      ) : null}
                    </div>

                    {hasChildren && item.mobileChildren ? (
                      <div
                        id={subPanelId}
                        aria-hidden={!isExpanded}
                        inert={!isOpen || !isExpanded}
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-base ease-editorial motion-reduce:transition-none",
                          isExpanded
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <ul className="space-y-0.5 pb-2 pl-9 pt-2 sm:pl-11">
                            {item.mobileChildren.map((child) => (
                              <li key={child.id}>
                                <NavigationLink
                                  href={child.href}
                                  label={child.label}
                                  variant="mobile-sub"
                                  active={isRouteActive(
                                    pathname,
                                    child.href,
                                    child.activeMatchPrefixes,
                                    child.href === item.href,
                                  )}
                                  tabIndex={isOpen && isExpanded ? undefined : -1}
                                  onClick={(event) =>
                                    onLinkClick(event, child.href)
                                  }
                                />
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>
        </Container>
      </div>

      {/* Pinned Bottom Conversion & Verified Contact Bar (Subtle Off-White Grounding) */}
      <div
        data-mobile-nav-footer=""
        className="shrink-0 border-t border-divider bg-surface py-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        <Container size="standard" className="space-y-3">
          <ButtonLink
            href={HEADER_PRIMARY_CTA.href}
            variant="primary"
            size="md"
            fullWidth
            arrow="right"
            tabIndex={isOpen ? undefined : -1}
            data-cta-location="mobile_nav_sheet"
            onClick={(event) => onLinkClick(event, HEADER_PRIMARY_CTA.href)}
          >
            {HEADER_PRIMARY_CTA.label}
          </ButtonLink>

          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-caption">
            <a
              href={VERIFIED_NAV_CONTACT.emailHref}
              tabIndex={isOpen ? undefined : -1}
              className="inline-flex min-h-11 items-center font-body text-body-sm font-medium text-text-secondary underline decoration-border-strong underline-offset-4 transition-colors duration-fast hover:text-foreground hover:decoration-foreground"
            >
              {VERIFIED_NAV_CONTACT.email}
            </a>

            {VERIFIED_NAV_CONTACT.whatsappHref &&
            VERIFIED_NAV_CONTACT.whatsappLabel ? (
              <a
                href={VERIFIED_NAV_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={isOpen ? undefined : -1}
                className="inline-flex min-h-11 items-center font-body text-body-sm font-semibold text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-foreground"
              >
                {VERIFIED_NAV_CONTACT.whatsappLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <span className="font-heading text-meta uppercase tracking-kicker text-text-muted">
                {VERIFIED_NAV_CONTACT.locationShort}
              </span>
            )}
          </div>
        </Container>
      </div>
    </div>
  );
}
