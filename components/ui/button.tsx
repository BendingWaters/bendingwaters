import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "editorial";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonShape = "subtle" | "pill";
export type ButtonArrow = "none" | "right" | "up-right";

const BASE_CLASSES =
  "group inline-flex items-center justify-center gap-2.5 font-body font-semibold tracking-subtle select-none transition-[background-color,color,border-color,translate] duration-base ease-editorial cursor-pointer disabled:cursor-not-allowed aria-disabled:pointer-events-none aria-disabled:cursor-not-allowed active:translate-y-px";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-action-primary text-action-primary-foreground border border-action-primary hover:bg-action-primary-hover hover:border-action-primary-hover disabled:bg-disabled-bg disabled:text-disabled-fg disabled:border-disabled-border aria-disabled:bg-disabled-bg aria-disabled:text-disabled-fg aria-disabled:border-disabled-border",
  secondary:
    "bg-action-secondary text-action-secondary-foreground border border-foreground hover:bg-action-primary hover:text-action-primary-foreground hover:border-action-primary disabled:bg-disabled-bg disabled:text-disabled-fg disabled:border-disabled-border aria-disabled:bg-disabled-bg aria-disabled:text-disabled-fg aria-disabled:border-disabled-border",
  outline:
    "bg-transparent text-foreground border border-border-strong hover:border-foreground hover:bg-surface disabled:bg-disabled-bg disabled:text-disabled-fg disabled:border-disabled-border aria-disabled:bg-disabled-bg aria-disabled:text-disabled-fg aria-disabled:border-disabled-border",
  editorial:
    "rounded-none bg-transparent text-foreground border-b border-border-strong px-0 hover:border-foreground hover:text-text-secondary disabled:text-disabled-fg disabled:border-disabled-border aria-disabled:text-disabled-fg aria-disabled:border-disabled-border",
};

const SHAPE_CLASSES: Record<ButtonShape, string> = {
  subtle: "rounded-subtle",
  pill: "rounded-full",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 py-2 text-body-sm",
  md: "min-h-12 px-6 py-3 text-body-sm",
  lg: "min-h-14 px-8 py-3.5 text-body",
};

const PILL_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 py-2 text-body-sm min-[390px]:px-5.5",
  md: "min-h-12 px-6 py-3 text-body-sm sm:px-7",
  lg: "min-h-14 px-7 py-3.5 text-body sm:px-8",
};

const EDITORIAL_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-11 py-2 text-body-sm",
  md: "min-h-11 py-2.5 text-body-sm",
  lg: "min-h-12 py-3 text-body",
};

function ArrowIcon({ direction }: { direction: Exclude<ButtonArrow, "none"> }) {
  if (direction === "up-right") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="none"
        className="h-4 w-4 shrink-0 transition-transform duration-base ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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
      className="h-4 w-4 shrink-0 transition-transform duration-base ease-editorial group-hover:translate-x-1"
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

function LoadingSpinner() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className="h-4 w-4 shrink-0 animate-spin"
    >
      <circle
        cx="8"
        cy="8"
        r="6"
        stroke="currentColor"
        strokeOpacity="0.3"
        strokeWidth="1.75"
      />
      <path
        d="M14 8a6 6 0 0 0-6-6"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function getButtonClasses({
  variant = "primary",
  size = "md",
  shape = "subtle",
  fullWidth = false,
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  fullWidth?: boolean;
  className?: string;
}) {
  const sizeClass =
    variant === "editorial"
      ? EDITORIAL_SIZE_CLASSES[size]
      : shape === "pill"
        ? PILL_SIZE_CLASSES[size]
        : SIZE_CLASSES[size];

  return cn(
    BASE_CLASSES,
    variant !== "editorial" && SHAPE_CLASSES[shape],
    VARIANT_CLASSES[variant],
    sizeClass,
    fullWidth && "w-full",
    className,
  );
}

export interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  arrow?: ButtonArrow;
  fullWidth?: boolean;
  loading?: boolean;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Native monochromatic action button primitive.
 * Primary uses Pure White on Pure Black (21:1 AAA) with refined #262626 hover (15.13:1 AAA).
 * Use ButtonLink for navigation rather than onClick handlers on buttons.
 */
export function Button({
  type = "button",
  variant = "primary",
  size = "md",
  shape = "subtle",
  arrow = "none",
  fullWidth = false,
  loading = false,
  disabled = false,
  className,
  children,
  ref,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={getButtonClasses({ variant, size, shape, fullWidth, className })}
      {...props}
    >
      {loading ? <LoadingSpinner /> : null}
      <span>{children}</span>
      {!loading && arrow !== "none" ? <ArrowIcon direction={arrow} /> : null}
    </button>
  );
}

export interface ButtonLinkProps
  extends Omit<ComponentPropsWithoutRef<"a">, "href"> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  arrow?: ButtonArrow;
  fullWidth?: boolean;
  external?: boolean;
  children: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
}

function isExternalHref(href: string): boolean {
  return /^(https?:|mailto:|tel:)/i.test(href);
}

/**
 * Crawlable navigation link styled with the monochromatic button system.
 * Uses Next.js Link for internal routes and native anchors for external/protocol URLs.
 */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  shape = "subtle",
  arrow = "none",
  fullWidth = false,
  external,
  rel,
  target,
  className,
  children,
  ref,
  ...props
}: ButtonLinkProps) {
  const classes = getButtonClasses({ variant, size, shape, fullWidth, className });
  const shouldUseAnchor = external || isExternalHref(href) || href.startsWith("#");

  if (shouldUseAnchor) {
    const resolvedTarget =
      target ?? (external || /^https?:/i.test(href) ? "_blank" : undefined);
    const resolvedRel =
      resolvedTarget === "_blank"
        ? rel ?? "noopener noreferrer"
        : rel;

    return (
      <a
        ref={ref}
        href={href}
        target={resolvedTarget}
        rel={resolvedRel}
        className={classes}
        {...props}
      >
        <span>{children}</span>
        {arrow !== "none" ? <ArrowIcon direction={arrow} /> : null}
        {resolvedTarget === "_blank" ? (
          <span className="sr-only"> (opens in a new tab)</span>
        ) : null}
      </a>
    );
  }

  return (
    <Link ref={ref} href={href} className={classes} {...props}>
      <span>{children}</span>
      {arrow !== "none" ? <ArrowIcon direction={arrow} /> : null}
    </Link>
  );
}
