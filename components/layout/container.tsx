import type { ComponentPropsWithRef, ElementType } from "react";
import { cn } from "@/lib/utils";

export type ContainerSize = "narrow" | "standard" | "wide" | "full" | "bleed";

export type ContainerElement =
  | "div"
  | "section"
  | "article"
  | "main"
  | "header"
  | "footer"
  | "nav"
  | "aside";

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: "mx-auto w-full max-w-narrow px-gutter",
  standard: "mx-auto w-full max-w-page px-gutter",
  wide: "mx-auto w-full max-w-wide px-gutter",
  full: "w-full px-gutter",
  bleed: "w-full",
};

export type ContainerProps<T extends ContainerElement = "div"> = {
  as?: T;
  size?: ContainerSize;
} & Omit<ComponentPropsWithRef<T>, "as" | "size">;

/**
 * Reusable responsive horizontal page container.
 * Enforces fluid page gutters (--spacing-gutter) and editorial width ceilings.
 */
export function Container<T extends ContainerElement = "div">({
  as,
  size = "standard",
  className,
  children,
  ...props
}: ContainerProps<T>) {
  const Component = (as ?? "div") as ElementType;

  return (
    <Component className={cn(SIZE_CLASSES[size], className)} {...props}>
      {children}
    </Component>
  );
}
