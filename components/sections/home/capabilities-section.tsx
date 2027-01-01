import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { InteractiveCardMotion } from "@/components/motion/interactive-card-motion";
import { Reveal } from "@/components/motion/reveal";
import { StaggerItem } from "@/components/motion/stagger-item";
import { StaggerReveal } from "@/components/motion/stagger-reveal";
import { CapabilityIcon } from "@/components/sections/home/capability-icon";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { ButtonLink } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";
import { HOME_CAPABILITIES_DATA } from "@/data/home-sections";

/**
 * HP-04 — Core Capabilities & Buyer Growth Stages.
 *
 * Pure React Server Component preserving approved taxonomy separation:
 * - Part A: Open WAAW hairline numbered discipline ledger (`01`–`05`) with
 *   `1.5px` geometric icons animated on pointerenter & keyboard focusin.
 * - Part B: Distinct 3-column hairline-divided buyer growth stage strip
 *   (`/smb`, `/startups`, `/enterprise`) without repetitive card chrome.
 * - Part C: Compact Off-White custom brief strip routing complex scopes to `/contact`.
 */
export function HomeCapabilitiesSection() {
  return (
    <Section
      id="capabilities"
      surface="light"
      spacing="default"
      aria-labelledby="capabilities-heading"
    >
      <Container size="standard">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <SectionLabel tone="muted">
              {HOME_CAPABILITIES_DATA.eyebrow}
            </SectionLabel>

            <Reveal direction="up" distance={16}>
              <Heading id="capabilities-heading" as="h2" size="subdisplay">
                {HOME_CAPABILITIES_DATA.headlinePrimary}{" "}
                <span className="block text-text-secondary">
                  {HOME_CAPABILITIES_DATA.headlineSecondary}
                </span>
              </Heading>
            </Reveal>

            <Reveal direction="up" distance={14} delay={0.08}>
              <Text variant="body" tone="secondary" measure="prose">
                {HOME_CAPABILITIES_DATA.summary}
              </Text>
            </Reveal>
          </div>

          <Reveal direction="up" distance={12} delay={0.12}>
            <div>
              <TextLink
                href={HOME_CAPABILITIES_DATA.allServicesLink.href}
                variant="editorial"
                showArrow
                data-cta-location={HOME_CAPABILITIES_DATA.allServicesLink.analyticsLocation}
                data-analytics-event={HOME_CAPABILITIES_DATA.allServicesLink.analyticsEvent}
              >
                {HOME_CAPABILITIES_DATA.allServicesLink.label}
              </TextLink>
            </div>
          </Reveal>
        </div>

        {/* Part A: WAAW Numbered Hairline Capabilities Ledger (01-05) */}
        <StaggerReveal
          as="ol"
          stagger={0.075}
          distance={16}
          className="divide-y divide-divider border-y border-divider"
        >
          {HOME_CAPABILITIES_DATA.capabilities.map((capability) => (
            <StaggerItem as="li" key={capability.id}>
              <InteractiveCardMotion>
                <Link
                  href={capability.href}
                  data-cta-location="homepage_capabilities"
                  data-analytics-event="cta_click"
                  data-service-category={capability.serviceCategory}
                  className="group grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-start gap-x-4 gap-y-3 py-6 transition-colors duration-base ease-editorial hover:bg-surface/65 focus-visible:bg-surface/65 sm:px-3 md:grid-cols-[2.75rem_2.5rem_minmax(0,1fr)_auto] md:items-center lg:grid-cols-[3rem_2.75rem_minmax(0,4.5fr)_minmax(0,6fr)_auto] lg:gap-x-6 lg:px-4 lg:py-7"
                >
                  {/* Column 1: Tabular Index */}
                  <span className="pt-1 font-heading text-label font-semibold tabular-nums text-text-muted transition-colors duration-fast ease-editorial group-hover:text-foreground group-focus-visible:text-foreground md:pt-0">
                    {capability.index}
                  </span>

                  {/* Column 2: 1.5px Geometric Icon Rig */}
                  <span className="hidden md:inline-flex md:items-center">
                    <CapabilityIcon id={capability.iconId} />
                  </span>

                  {/* Column 3: Belleza Capability Title */}
                  <div className="min-w-0">
                    <Heading
                      as="h3"
                      size="h3"
                      font="display"
                      balance={false}
                      className="text-foreground"
                    >
                      {capability.title}
                    </Heading>
                    {/* Mobile summary & scope list directly below title */}
                    <p className="mt-2 font-body text-body-sm text-text-secondary lg:hidden">
                      {capability.summary}
                    </p>
                    <p className="mt-2 font-body text-caption text-text-muted lg:hidden">
                      {capability.scopeTags.join(" · ")}
                    </p>
                  </div>

                  {/* Column 4: Desktop Description & Scope Summary */}
                  <div className="hidden min-w-0 space-y-1.5 lg:block">
                    <p className="measure-narrow font-body text-body-sm text-text-secondary">
                      {capability.summary}
                    </p>
                    <p className="font-body text-caption text-text-muted">
                      {capability.scopeTags.join(" · ")}
                    </p>
                  </div>

                  {/* Column 5: Directional Arrow Cue */}
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-soft-border text-foreground transition-[border-color,background-color] duration-base ease-editorial group-hover:border-foreground group-hover:bg-background group-focus-visible:border-foreground"
                  >
                    <svg
                      viewBox="0 0 16 16"
                      fill="none"
                      className="h-4 w-4 transition-transform duration-base ease-editorial group-hover:translate-x-0.5"
                    >
                      <path
                        d="M2.5 8H13M13 8L8.75 3.75M13 8L8.75 12.25"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="square"
                      />
                    </svg>
                  </span>
                </Link>
              </InteractiveCardMotion>
            </StaggerItem>
          ))}
        </StaggerReveal>

        {/* Part B: Distinct Buyer Growth Stage Strip (SMB / Startups / Enterprise) */}
        <div className="mt-14 lg:mt-16">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-4">
            <SectionLabel as="p" tone="muted">
              {HOME_CAPABILITIES_DATA.stagesEyebrow}
            </SectionLabel>
            <p className="font-body text-caption text-text-muted">
              Tailored engagement models for where you are building
            </p>
          </div>

          <StaggerReveal
            as="ul"
            stagger={0.08}
            distance={14}
            className="grid grid-cols-1 divide-y divide-divider border-y border-divider md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {HOME_CAPABILITIES_DATA.stages.map((stage, idx) => (
              <StaggerItem
                as="li"
                key={stage.id}
                className={
                  idx === 0
                    ? "flex flex-col justify-between gap-5 py-6 md:py-7 md:pr-7"
                    : idx === 1
                      ? "flex flex-col justify-between gap-5 py-6 md:px-7 md:py-7"
                      : "flex flex-col justify-between gap-5 py-6 md:py-7 md:pl-7"
                }
              >
                <div className="space-y-3">
                  <p className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                    {stage.audience}
                  </p>
                  <Heading as="h3" size="h4" font="heading">
                    {stage.headline}
                  </Heading>
                  <Text variant="body-sm" tone="secondary">
                    {stage.summary}
                  </Text>
                </div>

                <div>
                  <TextLink
                    href={stage.href}
                    variant="editorial"
                    showArrow
                    data-cta-location="homepage_capabilities_stages"
                    data-analytics-event="cta_click"
                    data-service-category={stage.serviceCategory}
                  >
                    {stage.ctaLabel}
                  </TextLink>
                </div>
              </StaggerItem>
            ))}
          </StaggerReveal>
        </div>

        {/* Part C: Light-Only Custom Brief Banner */}
        <Reveal direction="up" distance={16} className="mt-10 lg:mt-12">
          <div className="flex flex-col gap-5 rounded-panel border border-border bg-surface p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-2xl space-y-2">
              <Heading as="h3" size="h3" font="display">
                {HOME_CAPABILITIES_DATA.customBrief.headline}
              </Heading>
              <Text variant="body-sm" tone="secondary">
                {HOME_CAPABILITIES_DATA.customBrief.summary}
              </Text>
            </div>

            <div className="shrink-0">
              <ButtonLink
                href={HOME_CAPABILITIES_DATA.customBrief.cta.href}
                variant="primary"
                shape="pill"
                size="sm"
                arrow="right"
                data-cta-location={HOME_CAPABILITIES_DATA.customBrief.cta.analyticsLocation}
                data-analytics-event={HOME_CAPABILITIES_DATA.customBrief.cta.analyticsEvent}
                className="whitespace-nowrap"
              >
                {HOME_CAPABILITIES_DATA.customBrief.cta.label}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
