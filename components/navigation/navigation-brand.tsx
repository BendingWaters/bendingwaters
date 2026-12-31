import Image from "next/image";
import Link from "next/link";
import type { MouseEvent } from "react";
import { cn } from "@/lib/utils";
import logoBlack from "@/public/logo_black.png";

export interface NavigationBrandProps {
  /** Optional click handler for closing open overlays on plain left-click navigation. */
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  /** Optional tabIndex override for hidden overlay states. */
  tabIndex?: number;
  className?: string;
}

/**
 * Authentic Bending Waters Africa brand wordmark link for the light-only theme.
 *
 * Asset status (DEC-009):
 * Uses verified high-resolution transparent black company wordmark PNG
 * (`public/logo_black.png` 1735x599) provisionally until official vector SVG
 * exports are supplied. Keeping logo artwork isolated inside this single
 * component makes future SVG replacement a one-file swap.
 */
export function NavigationBrand({
  onClick,
  tabIndex,
  className,
}: NavigationBrandProps) {
  return (
    <Link
      href="/"
      aria-label="Bending Waters Africa — Home"
      tabIndex={tabIndex}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 shrink-0 items-center rounded-subtle py-1 focus-visible:outline-2 focus-visible:outline-focus",
        className,
      )}
    >
      <Image
        src={logoBlack}
        alt=""
        aria-hidden="true"
        loading="eager"
        sizes="(max-width: 639px) 93px, (max-width: 1023px) 105px, 116px"
        className="block h-8 w-auto object-contain sm:h-9 lg:h-10"
      />
    </Link>
  );
}
