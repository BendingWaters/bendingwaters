import Link from "next/link";
import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";

export type NavigationLinkVariant = "desktop" | "descriptor" | "mobile-sub";

export interface NavigationLinkProps {
  href: string;
  label: string;
  description?: string;
  variant?: NavigationLinkVariant;
  active?: boolean;
  external?: boolean;
  tabIndex?: number;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

function NavArrow({ external }: { external: boolean }) {
  if (external) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-base ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
      >
        <path
          d="M4.5 11.5L11.5 4.5M11.5 4.5H5.75M11.5 4.5V10.25"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  return (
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
  );
}

/**
 * Reusable WAAW-inspired monochromatic navigation link supporting desktop hairline
 * underlines, Services descriptor rows, and mobile expandable child destinations.
 *
 * Uses native Next.js `<Link>` for internal navigation and never relies solely on
 * colour to communicate active route state (`aria-current="page"` + structural bar).
 */
export function NavigationLink({
  href,
  label,
  description,
  variant = "desktop",
  active = false,
  external = false,
  tabIndex,
  onClick,
  className,
}: NavigationLinkProps) {
  const isExternal = external || /^(https?:|mailto:|tel:)/i.test(href);

  const sharedLinkProps = {
    "aria-current": active ? ("page" as const) : undefined,
    tabIndex,
    onClick,
  };

  if (variant === "desktop") {
    const desktopClasses = cn(
      "group inline-flex min-h-11 items-center whitespace-nowrap px-2 font-body text-body-sm transition-colors duration-fast ease-editorial xl:px-3",
      active
        ? "font-semibold text-foreground"
        : "font-medium text-text-secondary hover:text-foreground",
      className,
    );

    // Anchor the underline to the label span so asymmetric link padding (e.g. split Services trigger) never clips the stroke
    const inner = (
      <span className="relative py-1">
        <span>{label}</span>
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left bg-foreground transition-transform duration-base ease-editorial motion-reduce:transition-none",
            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
          )}
        />
      </span>
    );

    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={desktopClasses}
          {...sharedLinkProps}
        >
          {inner}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    }

    return (
      <Link href={href} className={desktopClasses} {...sharedLinkProps}>
        {inner}
      </Link>
    );
  }

  if (variant === "descriptor") {
    const descriptorClasses = cn(
      "group flex flex-col gap-1 rounded-subtle border-l-2 py-2.5 pl-3.5 pr-2 transition-colors duration-fast ease-editorial",
      active
        ? "border-foreground bg-surface text-foreground"
        : "border-transparent hover:border-foreground hover:bg-surface/80",
      className,
    );

    const inner = (
      <>
        <span className="flex items-center justify-between gap-2 font-body text-body-sm font-semibold text-foreground">
          <span>{label}</span>
          <NavArrow external={isExternal} />
        </span>
        {description ? (
          <span className="font-body text-caption leading-snug text-text-secondary">
            {description}
          </span>
        ) : null}
      </>
    );

    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={descriptorClasses}
          {...sharedLinkProps}
        >
          {inner}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    }

    return (
      <Link href={href} className={descriptorClasses} {...sharedLinkProps}>
        {inner}
      </Link>
    );
  }

  // Mobile/tablet expandable sub-link (light-only monochromatic sheet)
  const mobileSubClasses = cn(
    "group flex min-h-11 items-center justify-between gap-3 border-l-2 py-2 pl-4 pr-1 font-body text-body-sm transition-colors duration-fast ease-editorial",
    active
      ? "border-foreground font-semibold text-foreground"
      : "border-divider font-normal text-text-secondary hover:border-foreground hover:text-foreground",
    className,
  );

  const mobileInner = (
    <>
      <span>{label}</span>
      <NavArrow external={isExternal} />
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={mobileSubClasses}
        {...sharedLinkProps}
      >
        {mobileInner}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={mobileSubClasses} {...sharedLinkProps}>
      {mobileInner}
    </Link>
  );
}
