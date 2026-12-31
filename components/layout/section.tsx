import type { ComponentPropsWithRef, ElementType, ReactNode } from "react";
import { Container, type ContainerSize } from "@/components/layout/container";
import { cn } from "@/lib/utils";

export type SectionSurface = "light" | "soft";
export type SectionSpacing = "none" | "compact" | "default" | "spacious";

export type SectionElement =
  | "section"
  | "div"
  | "article"
  | "aside"
  | "header"
  | "footer";

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  none: "",
  compact: "py-section-compact",
  default: "py-section",
  spacious: "py-section-spacious",
};

export type SectionProps<T extends SectionElement = "section"> = {
  as?: T;
  surface?: SectionSurface;
  spacing?: SectionSpacing;
  /**
   * Renders a WAAW-inspired framed tonal inset panel pulled gently inward
   * from viewport edges with restrained 20px architectural corners.
   */
  inset?: boolean;
  /**
   * Optional shorthand to wrap children in a Container when no full-bleed
   * inner bands are needed. Leave false to compose Container directly.
   */
  contained?: boolean;
  containerSize?: ContainerSize;
  children?: ReactNode;
} & Omit<
  ComponentPropsWithRef<T>,
  "as" | "surface" | "spacing" | "inset" | "contained" | "containerSize" | "children"
>;

/**
 * Semantic section layout primitive controlling vertical cadence,
 * light-only tonal surface differentiation (`light` #FFFFFF / `soft` #F5F5F5),
 * and WAAW-inspired framed inset panels.
 */
export function Section<T extends SectionElement = "section">({
  as,
  surface = "light",
  spacing = "default",
  inset = false,
  contained = false,
  containerSize = "standard",
  className,
  children,
  ...props
}: SectionProps<T>) {
  const Component = (as ?? "section") as ElementType;

  return (
    <Component
      data-surface={surface}
      className={cn(
        "bg-background text-text-primary",
        SPACING_CLASSES[spacing],
        inset && "mx-inset rounded-panel overflow-x-clip",
        className,
      )}
      {...props}
    >
      {contained ? (
        <Container size={containerSize}>{children}</Container>
      ) : (
        children
      )}
    </Component>
  );
}
