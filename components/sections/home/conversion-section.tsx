import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { MagneticCta } from "@/components/motion/magnetic-cta";
import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { ButtonLink } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";
import { HOME_CONVERSION_DATA } from "@/data/home-sections";

/**
 * HP-08 — Final Conversion Chapter.
 *
 * Pure React Server Component adapting WAAW Design's calm, centered framed
 * Off-White inset closing chapter (`surface="soft" inset`, `#F5F5F5`, `rounded-panel`)
 * with Bending Spoons corporate gravitas.
 *
 * Strict channel accuracy (`DEC-020`):
 * - Uses verified `/contact` destination, `/real-estate-marketing`, verified email
 *   (`outreach@bendingwaters.africa`), and Ikeja, Lagos headquarters coordinate.
 * - Intentionally omits unverified WhatsApp, telephone, and conflicting SLA promises.
 */
export function HomeConversionSection() {
  return (
    <Section
      id="contact-cta"
      surface="soft"
      inset
      spacing="none"
      aria-labelledby="conversion-heading"
      className="mb-section-compact border border-border py-16 sm:py-20 lg:py-24"
    >
      <Container size="standard">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <SectionLabel tone="muted">
            {HOME_CONVERSION_DATA.eyebrow}
          </SectionLabel>

          <TextReveal mode="lines" className="mt-4">
            <Heading
              id="conversion-heading"
              as="h2"
              size="h2"
              className="mx-auto max-w-[14.5em]"
            >
              {HOME_CONVERSION_DATA.headline}
            </Heading>
          </TextReveal>

          <Reveal direction="up" distance={14} delay={0.08} className="mt-5">
            <Text
              variant="body"
              tone="secondary"
              pretty={false}
              className="max-w-xl text-balance"
            >
              {HOME_CONVERSION_DATA.summary}
            </Text>
          </Reveal>

          <Reveal direction="up" distance={12} delay={0.14} className="mt-8">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <MagneticCta strength={4}>
                <ButtonLink
                  href={HOME_CONVERSION_DATA.primaryCta.href}
                  variant="primary"
                  shape="pill"
                  size="md"
                  arrow="right"
                  data-cta-location={HOME_CONVERSION_DATA.primaryCta.analyticsLocation}
                  data-analytics-event={HOME_CONVERSION_DATA.primaryCta.analyticsEvent}
                  data-service-category={HOME_CONVERSION_DATA.primaryCta.serviceCategory}
                >
                  {HOME_CONVERSION_DATA.primaryCta.label}
                </ButtonLink>
              </MagneticCta>

              <ButtonLink
                href={HOME_CONVERSION_DATA.secondaryCta.href}
                variant="outline"
                shape="pill"
                size="md"
                data-cta-location={HOME_CONVERSION_DATA.secondaryCta.analyticsLocation}
                data-analytics-event={HOME_CONVERSION_DATA.secondaryCta.analyticsEvent}
                data-service-category={HOME_CONVERSION_DATA.secondaryCta.serviceCategory}
              >
                {HOME_CONVERSION_DATA.secondaryCta.label}
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        {/* Verified Direct Contact & Headquarters Strip */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-divider pt-7 text-center sm:flex-row sm:text-left lg:mt-16">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
            <span className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
              {HOME_CONVERSION_DATA.directEmail.label}
            </span>
            <TextLink
              href={HOME_CONVERSION_DATA.directEmail.href}
              variant="editorial"
              showArrow={false}
              data-cta-location="homepage_closing_cta"
              data-analytics-event="email_click"
              className="font-medium lg:min-h-0 lg:py-1"
            >
              {HOME_CONVERSION_DATA.directEmail.address}
            </TextLink>
          </div>

          <p className="font-body text-caption text-text-muted">
            {HOME_CONVERSION_DATA.headquartersShort} ·{" "}
            {HOME_CONVERSION_DATA.geographicMarkets}
          </p>
        </div>
      </Container>
    </Section>
  );
}
