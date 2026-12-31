import type { Ref } from "react";
import { cn } from "@/lib/utils";

export interface MenuTriggerProps {
  /** Whether the controlled navigation overlay is currently open. */
  isOpen: boolean;
  /** ID of the controlled navigation overlay element for aria-controls. */
  controlsId: string;
  onClick: () => void;
  tabIndex?: number;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

/**
 * Accessible WAAW-inspired monochromatic menu trigger button for tablet and mobile viewports.
 * Uses Tailwind utilities for static presentation and Level 1 line rotation transitions.
 */
export function MenuTrigger({
  isOpen,
  controlsId,
  onClick,
  tabIndex,
  className,
  ref,
}: MenuTriggerProps) {
  return (
    <button
      ref={ref}
      type="button"
      aria-expanded={isOpen}
      aria-controls={controlsId}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      tabIndex={tabIndex}
      onClick={onClick}
      className={cn(
        "group inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-3 rounded-subtle border border-border-strong bg-transparent px-3.5 py-2 font-body text-body-sm font-medium text-foreground transition-colors duration-base ease-editorial hover:border-foreground hover:bg-surface cursor-pointer",
        className,
      )}
    >
      <span className="select-none">{isOpen ? "Close" : "Menu"}</span>
      <span
        aria-hidden="true"
        className="relative flex h-3 w-4 flex-col justify-between"
      >
        <span
          className={cn(
            "block h-[1.5px] w-full origin-center bg-current transition-transform duration-base ease-editorial motion-reduce:transition-none",
            isOpen && "translate-y-[5.25px] rotate-45",
          )}
        />
        <span
          className={cn(
            "block h-[1.5px] w-full origin-center bg-current transition-transform duration-base ease-editorial motion-reduce:transition-none",
            isOpen && "-translate-y-[5.25px] -rotate-45",
          )}
        />
      </span>
    </button>
  );
}
