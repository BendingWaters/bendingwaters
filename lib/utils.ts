export type ClassValue = string | number | boolean | null | undefined;

/**
 * Lightweight zero-dependency class name joiner.
 */
export function cn(...classes: ClassValue[]): string {
  return classes
    .filter((value): value is string | number => {
      if (typeof value === "string") {
        return value.trim().length > 0;
      }
      return typeof value === "number";
    })
    .join(" ");
}
