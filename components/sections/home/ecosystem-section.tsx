import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { EcosystemShowcase } from "@/components/sections/home/ecosystem-showcase";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";
import { HOME_ECOSYSTEM_DATA } from "@/data/home-sections";

/**
 * HP-03 — The Five-Unit Growth Ecosystem (Including BW Labs).
 *
 * Framed WAAW Off-White Inset Panel (`surface="soft" inset`, `#F5F5F5`, `rounded-panel`)
 * presenting Bending Waters Africa's parent operating model alongside the interactive
 * five-unit flywheel showcase (Level 3 Signature Motion).
 */
export function HomeEcosystemSection() {
  return (
    <Section
      id="ecosystem"
      surface="soft"
      inset
      spacing="none"
      aria-labelledby="ecosystem-heading"
      className="border border-border py-14 sm:py-16 lg:py-20"
    >
      <Container size="standard">
        <div className="mb-8 flex flex-col gap-5 lg:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <SectionLabel tone="muted">
              {HOME_ECOSYSTEM_DATA.eyebrow}
            </SectionLabel>

            <Reveal direction="up" distance={16}>
              <Heading id="ecosystem-heading" as="h2" size="subdisplay">
                {HOME_ECOSYSTEM_DATA.headlinePrimary}{" "}
                <span className="block text-text-secondary">
                  {HOME_ECOSYSTEM_DATA.headlineSecondary}
                </span>
              </Heading>
            </Reveal>

            <Reveal direction="up" distance={14} delay={0.08}>
              <Text variant="body" tone="secondary" measure="prose">
                {HOME_ECOSYSTEM_DATA.summary}
              </Text>
            </Reveal>
          </div>

          <Reveal direction="up" distance={12} delay={0.12}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <TextLink
                href={HOME_ECOSYSTEM_DATA.primaryLink.href}
                variant="editorial"
                showArrow
                data-cta-location={HOME_ECOSYSTEM_DATA.primaryLink.analyticsLocation}
                data-analytics-event={HOME_ECOSYSTEM_DATA.primaryLink.analyticsEvent}
              >
                {HOME_ECOSYSTEM_DATA.primaryLink.label}
              </TextLink>

              <TextLink
                href={HOME_ECOSYSTEM_DATA.secondaryLink.href}
                variant="editorial"
                showArrow
                data-cta-location={HOME_ECOSYSTEM_DATA.secondaryLink.analyticsLocation}
                data-analytics-event={HOME_ECOSYSTEM_DATA.secondaryLink.analyticsEvent}
                data-service-category={HOME_ECOSYSTEM_DATA.secondaryLink.serviceCategory}
              >
                {HOME_ECOSYSTEM_DATA.secondaryLink.label}
              </TextLink>
            </div>
          </Reveal>
        </div>

        <EcosystemShowcase units={HOME_ECOSYSTEM_DATA.units} />

        {/* Crawlable 5-unit quick-access bar ensuring all 5 ecosystem destinations are exposed in SSR HTML on every breakpoint */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-divider pt-6 lg:mt-10">
          <p className="font-body text-caption text-text-muted">
            Direct unit pathways across the Bending Waters ecosystem
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {HOME_ECOSYSTEM_DATA.units.map((unit) => (
              <li key={`nav-${unit.id}`}>
                <TextLink
                  href={unit.href}
                  variant="nav"
                  className="text-caption lg:min-h-0 lg:py-1"
                  data-cta-location="homepage_ecosystem_directory"
                  data-analytics-event="cta_click"
                >
                  {unit.index} {unit.name}
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
