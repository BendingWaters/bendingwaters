import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { MagneticCta } from "@/components/motion/magnetic-cta";
import { HomeHeroMotion } from "@/components/sections/home-hero-motion";
import { HomeHeroWorkStrip } from "@/components/sections/home-hero-work-strip";
import { Text } from "@/components/typography/text";
import { ButtonLink } from "@/components/ui/button";
import { HOME_HERO_DATA } from "@/data/home-hero";
import { cn } from "@/lib/utils";

/**
 * Production Homepage Hero (`HP-01`) — Bending Waters Africa.
 *
 * Creative direction (`DEC-027`, `2026-12-31` — WAAW Design primary hero reference):
 * - Centered, restrained editorial composition on Pure White (`#FFFFFF`) with zero
 *   unnecessary horizontal or vertical separators and zero eyebrow/metadata clutter.
 * - Calibrated Belleza `<h1>` scale (`text-hero-editorial`: 36px mobile -> 53-60px desktop,
 *   ~2 sculpted lines), calm Inter supporting sentence (16px -> 18px), and slim monochromatic
 *   pill CTAs (`44px` accessible height).
 * - Immediately introduces Bending Waters Africa's verified client craft through an
 *   edge-to-edge staggered `3:2` editorial showcase strip preserving original project colours.
 *
 * Pure React Server Component; GSAP motion and rail controls live strictly inside narrow
 * client leaves (`HomeHeroMotion`, `MagneticCta`, `HomeHeroWorkStrip`).
 */
export function HomeHero() {
  return (
    <Section
      id="hero"
      surface="light"
      spacing="none"
      aria-labelledby="hero-heading"
      className="overflow-x-clip pt-header pb-section-compact"
    >
      <HomeHeroMotion>
        {/* 1. Centered, Airy WAAW-Inspired Editorial Copy Stage */}
        <Container
          size="standard"
          className="pt-8 sm:pt-10 lg:pt-12 xl:pt-12 short-desktop:pt-7 short-landscape:pt-4"
        >
          <div className="mx-auto flex flex-col items-center text-center">
            {/* Single visible SSR <h1> (opacity: 1 invariant, Belleza Regular 400; 12.5em cap locks balanced 2-line wrap across 320px-1920px) */}
            <div data-hero-headline="">
              <h1
                id="hero-heading"
                className="mx-auto max-w-[12.5em] font-display font-normal text-hero-editorial text-foreground text-balance wrap-break-word"
              >
                {HOME_HERO_DATA.headline}
              </h1>
            </div>

            {/* Concise natural supporting proposition (16px mobile -> 18px desktop; balanced pyramid measure < 66ch) */}
            <div
              data-hero-copy=""
              className="mt-4 max-w-[34rem] sm:mt-5 short-desktop:mt-4 short-landscape:mt-3"
            >
              <Text
                variant="body"
                tone="secondary"
                pretty={false}
                className="text-balance"
              >
                {HOME_HERO_DATA.supportingCopy}
              </Text>
            </div>

            {/* Slim monochromatic pill CTAs (WAAW proportions, WCAG 44px+ targets, side-by-side down to 360px) */}
            <div
              data-hero-actions=""
              className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-3 short-desktop:mt-5 short-landscape:mt-4"
            >
              <MagneticCta strength={4}>
                <ButtonLink
                  href={HOME_HERO_DATA.primaryCta.href}
                  variant="primary"
                  shape="pill"
                  size="sm"
                  data-cta-location={HOME_HERO_DATA.primaryCta.analyticsLocation}
                  className="whitespace-nowrap"
                >
                  {HOME_HERO_DATA.primaryCta.label}
                </ButtonLink>
              </MagneticCta>

              <ButtonLink
                href={HOME_HERO_DATA.secondaryCta.href}
                variant="outline"
                shape="pill"
                size="sm"
                data-cta-location={HOME_HERO_DATA.secondaryCta.analyticsLocation}
                className="whitespace-nowrap"
              >
                {HOME_HERO_DATA.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>
        </Container>

        {/* 2. WAAW-Inspired Staggered Editorial Selected Work Strip (Authentic Full Colour) */}
        <HomeHeroWorkStrip
          ariaLabel={HOME_HERO_DATA.showcaseAriaLabel}
          caption={HOME_HERO_DATA.showcaseCaption}
          allLabel={HOME_HERO_DATA.showcaseAllLabel}
          allHref={HOME_HERO_DATA.showcaseAllHref}
        >
          {HOME_HERO_DATA.projects.map((project, index) => {
            const isPrimary = index === 0;
            const isEven = index % 2 === 1;

            return (
              <li
                key={project.id}
                data-hero-tile-item=""
                data-hero-tile-even={isEven ? "" : undefined}
                className={cn(
                  "shrink-0 snap-start",
                  isEven && "mt-5 sm:mt-6 lg:mt-8",
                )}
              >
                <div
                  data-hero-tile-primary={isPrimary ? "" : undefined}
                  data-hero-tile-secondary={isPrimary ? undefined : ""}
                >
                  <Link
                    href={project.href}
                    aria-label={`${project.client} — ${project.discipline} case study`}
                    data-cta-location="homepage_hero_work_strip"
                    className="group relative block w-[82vw] max-w-[330px] overflow-hidden rounded-frame border border-border bg-surface transition-colors duration-base ease-editorial hover:border-border-strong sm:w-[64vw] sm:max-w-[460px] lg:w-[44vw] lg:max-w-[620px]"
                  >
                    <div className="relative aspect-photo w-full overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.alt}
                        fill
                        sizes="(max-width: 402px) 82vw, (max-width: 639px) 330px, (max-width: 718px) 64vw, (max-width: 1023px) 460px, (max-width: 1409px) 44vw, 620px"
                        preload={isPrimary}
                        fetchPriority={isPrimary ? "high" : undefined}
                        loading={isPrimary ? undefined : "lazy"}
                        quality={75}
                        className={cn(
                          "object-cover transition-transform duration-editorial ease-editorial group-hover:scale-[1.03] group-focus-visible:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100",
                          project.objectPosition === "top"
                            ? "object-top"
                            : "object-center",
                        )}
                      />

                      {/* Clean solid monochromatic caption pill (zero glassmorphism; preserves client name intact on narrow screens) */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-baseline gap-1.5 rounded-full border border-soft-border bg-background px-3 py-1 font-body text-caption shadow-xs transition-[opacity,translate] duration-base ease-editorial sm:bottom-3.5 sm:left-3.5 sm:max-w-[calc(100%-1.75rem)] sm:gap-2 sm:px-3.5 sm:py-1.5 hover-fine:opacity-0 hover-fine:motion-safe:translate-y-1.5 hover-fine:group-hover:translate-y-0 hover-fine:group-hover:opacity-100 hover-fine:group-focus-visible:translate-y-0 hover-fine:group-focus-visible:opacity-100 motion-reduce:transition-none"
                      >
                        <span className="shrink-0 font-medium text-foreground">
                          {project.client}
                        </span>
                        <span className="min-w-0 truncate text-text-muted">
                          {project.discipline}
                        </span>
                      </span>
                    </div>
                  </Link>
                </div>
              </li>
            );
          })}
        </HomeHeroWorkStrip>
      </HomeHeroMotion>
    </Section>
  );
}
