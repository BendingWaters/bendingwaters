import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";

export type TextLinkVariant = "inline" | "editorial" | "nav" | "cta";

const VARIANT_CLASSES: Record<TextLinkVariant, string> = {
  inline:
    "inline text-foreground underline decoration-border-strong decoration-[1.5px] underline-offset-[0.22em] transition-colors duration-fast ease-editorial hover:text-text-secondary hover:decoration-foreground",
  editorial:
    "group inline-flex min-h-11 items-center gap-2 font-body text-body-sm font-medium text-foreground underline decoration-border-strong decoration-1 underline-offset-[0.32em] transition-[color,text-decoration-color] duration-base ease-editorial hover:text-text-secondary hover:decoration-foreground",
  nav: "inline-flex min-h-11 items-center font-body text-body-sm font-medium text-text-secondary transition-colors duration-fast ease-editorial hover:text-foreground",
  cta: "group inline-flex min-h-11 items-center gap-2.5 font-heading text-body-sm font-semibold uppercase tracking-cta text-foreground transition-colors duration-base ease-editorial hover:text-text-secondary",
};

function DirectionalArrow({ external }: { external: boolean }) {
  if (external) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-base ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
      className="h-3.5 w-3.5 shrink-0 transition-transform duration-base ease-editorial group-hover:translate-x-1"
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

export interface TextLinkProps
  extends Omit<ComponentPropsWithoutRef<"a">, "href"> {
  href: string;
  variant?: TextLinkVariant;
  external?: boolean;
  showArrow?: boolean;
  active?: boolean;
  children: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
}

function isExternalOrProtocol(href: string): boolean {
  return /^(https?:|mailto:|tel:)/i.test(href);
}

/**
 * Accessible crawlable link primitive supporting inline prose, editorial navigation,
 * header/footer nav links, and uppercase CTA text links in monochromatic contrast.
 */
export function TextLink({
  href,
  variant = "inline",
  external,
  showArrow,
  active = false,
  target,
  rel,
  className,
  children,
  ref,
  ...props
}: TextLinkProps) {
  const isExternal = external ?? /^https?:/i.test(href);
  const useAnchor =
    isExternal || isExternalOrProtocol(href) || href.startsWith("#");
  const shouldRenderArrow =
    showArrow ?? (variant === "editorial" || variant === "cta");

  const classes = cn(
    VARIANT_CLASSES[variant],
    variant === "nav" &&
      active &&
      "font-semibold text-foreground underline decoration-foreground decoration-2 underline-offset-[0.4em]",
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {shouldRenderArrow ? <DirectionalArrow external={isExternal} /> : null}
    </>
  );

  if (useAnchor) {
    const resolvedTarget = target ?? (isExternal ? "_blank" : undefined);
    const resolvedRel =
      resolvedTarget === "_blank" ? rel ?? "noopener noreferrer" : rel;

    return (
      <a
        ref={ref}
        href={href}
        target={resolvedTarget}
        rel={resolvedRel}
        aria-current={active ? "page" : undefined}
        className={classes}
        {...props}
      >
        {content}
        {resolvedTarget === "_blank" ? (
          <span className="sr-only"> (opens in a new tab)</span>
        ) : null}
      </a>
    );
  }

  return (
    <Link
      ref={ref}
      href={href}
      aria-current={active ? "page" : undefined}
      className={classes}
      {...props}
    >
      {content}
    </Link>
  );
}
