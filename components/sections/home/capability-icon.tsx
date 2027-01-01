import type { CapabilityIconId } from "@/types/home";

export interface CapabilityIconProps {
  id: CapabilityIconId;
}

/**
 * Crisp 1.5px monochromatic geometric icons (Bending Spoons graphic precision)
 * instrumented with `[data-rig-layer]` attributes for Phase 09 `<InteractiveCardMotion>`
 * pointerenter + keyboard focusin micro-choreography.
 */
export function CapabilityIcon({ id }: CapabilityIconProps) {
  switch (id) {
    case "brand":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          className="h-7 w-7 shrink-0 text-foreground"
        >
          <rect
            data-rig-layer=""
            x="4"
            y="4"
            width="12"
            height="12"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            data-rig-layer=""
            cx="18"
            cy="18"
            r="6"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "web":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          className="h-7 w-7 shrink-0 text-foreground"
        >
          <rect
            data-rig-layer=""
            x="3.5"
            y="5"
            width="21"
            height="18"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            data-rig-layer=""
            d="M3.5 10.5H24.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            data-rig-layer=""
            d="M11 10.5V23"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "seo":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          className="h-7 w-7 shrink-0 text-foreground"
        >
          <circle
            data-rig-layer=""
            cx="12.5"
            cy="12.5"
            r="7"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            data-rig-layer=""
            d="M17.8 17.8L23.5 23.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            data-rig-layer=""
            d="M9.5 12.5H15.5M12.5 9.5V15.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "performance":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          className="h-7 w-7 shrink-0 text-foreground"
        >
          <path
            data-rig-layer=""
            d="M4.5 21.5L11.5 14.5L16 18.5L23.5 9.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            data-rig-layer=""
            d="M18.5 9.5H23.5V14.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            data-rig-layer=""
            d="M4.5 23.5H23.5"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "labs":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 28 28"
          fill="none"
          className="h-7 w-7 shrink-0 text-foreground"
        >
          <circle
            data-rig-layer=""
            cx="14"
            cy="14"
            r="3"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            data-rig-layer=""
            d="M14 4.5V11M14 17V23.5M4.5 14H11M17 14H23.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <circle
            data-rig-layer=""
            cx="14"
            cy="14"
            r="9.5"
            stroke="currentColor"
            strokeOpacity="0.38"
            strokeWidth="1.25"
          />
        </svg>
      );
  }
}
