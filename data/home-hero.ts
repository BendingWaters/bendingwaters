import amaZumaHero from "@/public/images/work/ama-zuma-hero.webp";
import exepathHero from "@/public/images/work/exepath-hero.webp";
import nidcFoundationHero from "@/public/images/work/nidc-foundation-hero.webp";
import oaksplaceMontessoriHero from "@/public/images/work/oaksplace-montessori-hero.webp";
import type { HomeHeroData } from "@/types/home";

/**
 * Authoritative content configuration for the WAAW-inspired Production Homepage Hero (HP-01).
 *
 * Governance & authenticity locks:
 * - Primary hero creative reference amended to WAAW Design (`DEC-027`, `2026-12-31`).
 * - Concise, verified Bending Waters Africa positioning grounded in `docs/audit/business-discovery.md`.
 * - Showcase features 4 authentic, verified Bending Waters Africa client projects from `/work/*`
 *   retaining their genuine original colours (zero fabricated projects, zero NP Digital remnants).
 */
export const HOME_HERO_DATA: HomeHeroData = {
  headline: "We build brands and grow businesses.",
  supportingCopy:
    "Bending Waters Africa unites strategy, brand identity, digital platforms, marketing, and technology to turn attention into lasting commercial growth across Africa.",
  primaryCta: {
    label: "Book a consultation",
    href: "/contact",
    analyticsLocation: "homepage_hero",
  },
  secondaryCta: {
    label: "Explore our work",
    href: "/work",
    analyticsLocation: "homepage_hero",
  },
  showcaseAriaLabel: "Selected Bending Waters Africa client work",
  showcaseCaption: "Selected work across brand, digital platforms, and growth",
  showcaseAllLabel: "View all case studies",
  showcaseAllHref: "/work",
  projects: [
    {
      id: "ama-zuma",
      client: "Ama-Zuma Group",
      discipline: "Brand Refresh & Web",
      href: "/work/ama-zuma-oil-and-gas-brand-refresh-and-website-development",
      image: amaZumaHero,
      alt: "Ama-Zuma Group fleet tanker and engineering team displaying the refreshed corporate brand identity crafted by Bending Waters Africa.",
      objectPosition: "center",
    },
    {
      id: "nidc-foundation",
      client: "NIDC Foundation",
      discipline: "Digital Platform",
      href: "/work/nidc-foundation-digital-platform",
      image: nidcFoundationHero,
      alt: "NIDC Foundation institutional Next.js digital platform designed and engineered by Bending Waters Africa.",
      objectPosition: "top",
    },
    {
      id: "oaksplace-montessori",
      client: "OaksPlace Montessori",
      discipline: "Brand & Digital",
      href: "/work/oaksplace-montessori-brand-digital-experience",
      image: oaksplaceMontessoriHero,
      alt: "OaksPlace Montessori brand identity and French Immersion programme landing page designed by Bending Waters Africa.",
      objectPosition: "top",
    },
    {
      id: "exepath",
      client: "Exepath",
      discipline: "Strategic Web",
      href: "/work/exepath-strategic-landing-page",
      image: exepathHero,
      alt: "Exepath Pan-African execution and performance brand strategic landing page crafted by Bending Waters Africa.",
      objectPosition: "top",
    },
  ],
} as const;
