/**
 * Bending Waters Africa — Production Navigation Domain Types
 * Single typed contract shared across navigation data, light-only desktop header,
 * structured Services panel, and light-only mobile/tablet editorial overlay.
 */

export type OverlayMotionState = "closed" | "opening" | "open" | "closing";

/**
 * Tracks rollout readiness of approved Phase 07 sitemap destinations
 * without inventing premature placeholder pages.
 */
export type NavigationRouteStatus =
  | "implemented"
  | "planned-p1"
  | "planned-p2"
  | "awaiting-confirmation";

export type NavigationGroupId =
  | "primary"
  | "services-capabilities"
  | "services-stages"
  | "services-spotlight"
  | "ecosystem"
  | "insights"
  | "conversion";

export interface NavigationChildItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly description?: string;
  readonly group: NavigationGroupId;
  readonly order: number;
  readonly routeStatus: NavigationRouteStatus;
  readonly external?: boolean;
  /** Additional route prefixes that count toward active matching. */
  readonly activeMatchPrefixes?: readonly string[];
}

export interface PrimaryNavigationItem {
  readonly id: string;
  /** Two-digit tabular editorial index displayed in the WAAW mobile sheet (01–06). */
  readonly index: string;
  /** Concise top-level desktop navigation label. */
  readonly label: string;
  /** Optional expanded label for the spacious mobile/tablet editorial sheet. */
  readonly mobileLabel?: string;
  readonly href: string;
  readonly group: NavigationGroupId;
  readonly order: number;
  readonly routeStatus: NavigationRouteStatus;
  /** Optional subtle editorial tag (e.g. "Priority Vertical" on Real Estate Marketing). */
  readonly badge?: string;
  /** Enables the desktop WAAW structured descriptor panel for this item. */
  readonly hasDesktopDropdown?: boolean;
  /** Expandable child links surfaced in the mobile/tablet editorial sheet. */
  readonly mobileChildren?: readonly NavigationChildItem[];
  /** Additional route prefixes that highlight this top-level item as active. */
  readonly activeMatchPrefixes?: readonly string[];
}

export interface NavigationSpotlightItem {
  readonly id: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly ctaLabel: string;
  readonly href: string;
  readonly routeStatus: NavigationRouteStatus;
}

export interface NavigationCtaConfig {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly isPrimaryCta: true;
  readonly routeStatus: NavigationRouteStatus;
  /** Stable non-PII attribute hook for future Phase 12 analytics integration. */
  readonly analyticsLocation: string;
}

export interface VerifiedNavigationContact {
  readonly email: string;
  readonly emailHref: string;
  readonly locationShort: string;
  /**
   * Intentionally undefined until company leadership supplies the verified
   * official WhatsApp Business URL (DEC-020). Never fabricate unverified channels.
   */
  readonly whatsappHref?: string;
  readonly whatsappLabel?: string;
}
