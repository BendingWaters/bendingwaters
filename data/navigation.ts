import type {
  NavigationChildItem,
  NavigationCtaConfig,
  NavigationSpotlightItem,
  PrimaryNavigationItem,
  VerifiedNavigationContact,
} from "@/types/navigation";

/**
 * Authoritative Bending Waters Africa Navigation Configuration (Phase 07 Approved IA).
 *
 * Governance locks preserved:
 * - Single source of truth for desktop header, Services descriptor panel, and mobile sheet.
 * - Light-only monochromatic theme across all public routes (DEC-025, 2026-12-31).
 * - Editorial destination MUST retain `/blog` URL with public UI label `Insights` (DEC-002).
 * - Dedicated `/real-estate-marketing` commercial vertical stays 1-click discoverable.
 * - Strict intent separation: Services (`/services*`, `/ai`) × Stages (`/smb`, `/startups`, `/enterprise`) × Real Estate (`/real-estate-marketing`).
 * - Unverified channels (`/careers` per DEC-022, WhatsApp per DEC-020) are intentionally omitted until confirmed.
 */

export const SERVICES_CAPABILITY_LINKS: readonly NavigationChildItem[] = [
  {
    id: "services-all",
    label: "All Services",
    href: "/services",
    description:
      "Integrated growth infrastructure delivered through BW Marketing Collective.",
    group: "services-capabilities",
    order: 1,
    routeStatus: "planned-p1",
  },
  {
    id: "services-brand-strategy",
    label: "Brand Strategy & Identity",
    href: "/services/brand-strategy",
    description:
      "Positioning, identity systems, and executive brand refreshes.",
    group: "services-capabilities",
    order: 2,
    routeStatus: "planned-p2",
  },
  {
    id: "services-web-development",
    label: "Websites & Digital Platforms",
    href: "/services/web-development",
    description:
      "Fast, conversion-engineered websites and digital landing pages.",
    group: "services-capabilities",
    order: 3,
    routeStatus: "planned-p2",
  },
  {
    id: "services-seo-ai-search",
    label: "SEO & AI Search (AEO/GEO)",
    href: "/services/seo-ai-search",
    description:
      "Technical SEO, topical authority, and AI citation visibility.",
    group: "services-capabilities",
    order: 4,
    routeStatus: "planned-p2",
  },
  {
    id: "services-performance-marketing",
    label: "Performance Marketing",
    href: "/services/performance-marketing",
    description:
      "Paid search, paid social, CRO, and full-funnel demand capture.",
    group: "services-capabilities",
    order: 5,
    routeStatus: "planned-p2",
  },
  {
    id: "services-bw-labs",
    label: "BW Labs — AI & Data",
    href: "/ai",
    description:
      "Audience intelligence, analytics systems, and marketing automation.",
    group: "services-capabilities",
    order: 6,
    routeStatus: "planned-p1",
  },
] as const;

export const SERVICES_STAGE_LINKS: readonly NavigationChildItem[] = [
  {
    id: "stage-smb",
    label: "For SMBs",
    href: "/smb",
    description:
      "Practical branding, websites, content, and growth systems for African SMEs.",
    group: "services-stages",
    order: 1,
    routeStatus: "planned-p1",
  },
  {
    id: "stage-startups",
    label: "For Startups",
    href: "/startups",
    description:
      "Go-to-market launches, growth funnels, and traction storytelling.",
    group: "services-stages",
    order: 2,
    routeStatus: "planned-p1",
  },
  {
    id: "stage-enterprise",
    label: "For Enterprises",
    href: "/enterprise",
    description:
      "Brand governance, digital infrastructure, consulting, and reporting.",
    group: "services-stages",
    order: 3,
    routeStatus: "planned-p1",
  },
] as const;

export const REAL_ESTATE_SPOTLIGHT: NavigationSpotlightItem = {
  id: "spotlight-real-estate-marketing",
  eyebrow: "Priority Industry Vertical",
  title: "Real Estate Marketing",
  description:
    "B2B branding, conversion websites, and qualified buyer & diaspora lead generation for property developers in Nigeria & Africa.",
  ctaLabel: "Explore Real Estate Marketing",
  href: "/real-estate-marketing",
  routeStatus: "planned-p1",
} as const;

export const ECOSYSTEM_SUB_LINKS: readonly NavigationChildItem[] = [
  {
    id: "ecosystem-overview",
    label: "Five-Unit Ecosystem Overview",
    href: "/ecosystem",
    group: "ecosystem",
    order: 1,
    routeStatus: "planned-p1",
  },
  {
    id: "ecosystem-bw-labs",
    label: "BW Labs — AI & Data Intelligence",
    href: "/ai",
    group: "ecosystem",
    order: 2,
    routeStatus: "planned-p1",
  },
] as const;

export const INSIGHTS_SUB_LINKS: readonly NavigationChildItem[] = [
  {
    id: "insights-all",
    label: "All Insights",
    href: "/blog",
    group: "insights",
    order: 1,
    routeStatus: "planned-p1",
  },
  {
    id: "insights-real-estate",
    label: "Real Estate Marketing Guides",
    href: "/blog/category/real-estate-marketing",
    group: "insights",
    order: 2,
    routeStatus: "planned-p1",
  },
  {
    id: "insights-digital-marketing",
    label: "Digital Marketing & Growth",
    href: "/blog/category/digital-marketing",
    group: "insights",
    order: 3,
    routeStatus: "planned-p1",
  },
  {
    id: "insights-branding",
    label: "Brand Strategy & Identity",
    href: "/blog/category/branding",
    group: "insights",
    order: 4,
    routeStatus: "planned-p1",
  },
] as const;

/**
 * Approved 6-item primary navigation hierarchy shared across desktop & mobile.
 * Ordering matches `docs/architecture/navigation-architecture.md`.
 */
export const PRIMARY_NAVIGATION: readonly PrimaryNavigationItem[] = [
  {
    id: "nav-services",
    index: "01",
    label: "Services",
    href: "/services",
    group: "primary",
    order: 1,
    routeStatus: "planned-p1",
    hasDesktopDropdown: true,
    activeMatchPrefixes: ["/services", "/smb", "/startups", "/enterprise"],
    mobileChildren: [
      ...SERVICES_CAPABILITY_LINKS.filter((item) => item.href !== "/ai"),
      ...SERVICES_STAGE_LINKS,
    ],
  },
  {
    id: "nav-real-estate",
    index: "02",
    label: "Real Estate",
    mobileLabel: "Real Estate Marketing",
    href: "/real-estate-marketing",
    group: "primary",
    order: 2,
    routeStatus: "planned-p1",
    badge: "Priority Vertical",
    activeMatchPrefixes: ["/real-estate-marketing"],
  },
  {
    id: "nav-ecosystem",
    index: "03",
    label: "Ecosystem",
    href: "/ecosystem",
    group: "primary",
    order: 3,
    routeStatus: "planned-p1",
    activeMatchPrefixes: ["/ecosystem", "/ai"],
    mobileChildren: ECOSYSTEM_SUB_LINKS,
  },
  {
    id: "nav-work",
    index: "04",
    label: "Work",
    mobileLabel: "Selected Work",
    href: "/work",
    group: "primary",
    order: 4,
    routeStatus: "planned-p1",
    activeMatchPrefixes: ["/work"],
  },
  {
    id: "nav-insights",
    index: "05",
    label: "Insights",
    href: "/blog",
    group: "primary",
    order: 5,
    routeStatus: "planned-p1",
    activeMatchPrefixes: ["/blog"],
    mobileChildren: INSIGHTS_SUB_LINKS,
  },
  {
    id: "nav-about",
    index: "06",
    label: "About",
    href: "/about",
    group: "primary",
    order: 6,
    routeStatus: "planned-p1",
    activeMatchPrefixes: ["/about"],
  },
] as const;

export const HEADER_PRIMARY_CTA: NavigationCtaConfig = {
  id: "cta-book-consultation",
  label: "Book a consultation",
  href: "/contact",
  isPrimaryCta: true,
  routeStatus: "planned-p1",
  analyticsLocation: "global_header",
} as const;

export const VERIFIED_NAV_CONTACT: VerifiedNavigationContact = {
  email: "outreach@bendingwaters.africa",
  emailHref: "mailto:outreach@bendingwaters.africa",
  locationShort: "Ikeja, Lagos · Nigeria",
  // Official WhatsApp Business link remains pending confirmation (DEC-020).
  whatsappHref: undefined,
  whatsappLabel: undefined,
} as const;

function normalizePath(path: string): string {
  if (!path || path === "/") {
    return "/";
  }
  const withoutHashOrQuery = path.split(/[?#]/)[0] ?? "/";
  const trimmed = withoutHashOrQuery.replace(/\/+$/, "");
  return trimmed.length > 0 ? trimmed : "/";
}

function matchesPrefix(pathname: string, prefix: string): boolean {
  const normalizedPathname = normalizePath(pathname);
  const normalizedPrefix = normalizePath(prefix);

  if (normalizedPrefix === "/") {
    return normalizedPathname === "/";
  }

  return (
    normalizedPathname === normalizedPrefix ||
    normalizedPathname.startsWith(`${normalizedPrefix}/`)
  );
}

/**
 * Determines whether a navigation destination is active for the current pathname.
 * Supports exact matching and nested segment matching (e.g., `/blog/[slug]` -> `Insights`,
 * `/work/[slug]` -> `Work`, `/smb` -> `Services`, `/ai` -> `Ecosystem`).
 */
export function isRouteActive(
  pathname: string | null | undefined,
  href: string,
  extraPrefixes?: readonly string[],
  exactOnly = false,
): boolean {
  if (!pathname) {
    return false;
  }

  const normalizedPathname = normalizePath(pathname);
  const normalizedHref = normalizePath(href);

  if (exactOnly) {
    return normalizedPathname === normalizedHref;
  }

  if (matchesPrefix(normalizedPathname, normalizedHref)) {
    return true;
  }

  if (!extraPrefixes || extraPrefixes.length === 0) {
    return false;
  }

  return extraPrefixes.some((prefix) =>
    matchesPrefix(normalizedPathname, prefix),
  );
}
