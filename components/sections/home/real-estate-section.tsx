import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { ImageReveal } from "@/components/motion/image-reveal";
import { MagneticCta } from "@/components/motion/magnetic-cta";
import { Reveal } from "@/components/motion/reveal";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { ButtonLink } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";
import { HOME_REAL_ESTATE_DATA } from "@/data/home-sections";

/**
 * HP-06 — Strategic Priority Spotlight: Real Estate Marketing.
 *
 * Pure React Server Component rendered inside a framed WAAW Off-White Inset
 * (`surface="soft" inset`, `#F5F5F5`, `rounded-panel`) delivering high-authority
 * discoverability and contextual internal equity to `/real-estate-marketing`.
 *
 * Governance & honesty guarantees (`DEC-014`):
 * - Explicitly disambiguates Bending Waters Africa as a B2B marketing & growth
 *   infrastructure partner (not a property brokerage).
 * - Uses an original monochromatic architectural demand schematic rather than
 *   unverified stock photos or fabricated real estate case studies; transparently
 *   labels verified Nigerian cross-sector B2B execution analogues.
 */
export function HomeRealEstateSection() {
  const { blueprintPanel } = HOME_REAL_ESTATE_DATA;

  return (
    <Section
      id="real-estate-spotlight"
      surface="soft"
      inset
      spacing="none"
      aria-labelledby="real-estate-heading"
      className="border border-border py-14 sm:py-16 lg:py-20"
    >
      <Container size="standard">
        <div className="grid grid-cols-1 gap-editorial lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start">
          {/* Left 7fr Narrative, Disambiguation, 3 Pillars & CTAs */}
          <div className="flex flex-col">
            <SectionLabel tone="muted">
              {HOME_REAL_ESTATE_DATA.eyebrow}
            </SectionLabel>

            <Reveal direction="up" distance={16} className="mt-4">
              <Heading
                id="real-estate-heading"
                as="h2"
                size="subdisplay"
                className="max-w-[18em]"
              >
                {HOME_REAL_ESTATE_DATA.headlinePrimary}{" "}
                <span className="block text-text-secondary">
                  {HOME_REAL_ESTATE_DATA.headlineSecondary}
                </span>
              </Heading>
            </Reveal>

            <Reveal direction="up" distance={14} delay={0.06} className="mt-5">
              <Text variant="body" tone="secondary" measure="prose">
                {HOME_REAL_ESTATE_DATA.disambiguationCopy}
              </Text>
            </Reveal>

            {/* Three Verified Real Estate Capability Pillars */}
            <Reveal direction="up" distance={14} delay={0.1} className="mt-8">
              <ol className="divide-y divide-divider border-y border-divider">
                {HOME_REAL_ESTATE_DATA.pillars.map((pillar) => (
                  <li
                    key={pillar.index}
                    className="grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-4 py-4 sm:py-5"
                  >
                    <span className="font-heading text-label font-semibold tabular-nums text-foreground">
                      {pillar.index}
                    </span>
                    <div className="space-y-1.5">
                      <Heading as="h3" size="h4" font="heading">
                        {pillar.title}
                      </Heading>
                      <Text variant="body-sm" tone="secondary" measure="narrow">
                        {pillar.summary}
                      </Text>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* Monochromatic Pill CTA Pair */}
            <Reveal direction="up" distance={12} delay={0.14} className="mt-8">
              <div className="flex flex-wrap items-center gap-3">
                <MagneticCta strength={4}>
                  <ButtonLink
                    href={HOME_REAL_ESTATE_DATA.primaryCta.href}
                    variant="primary"
                    shape="pill"
                    size="md"
                    arrow="right"
                    data-cta-location={HOME_REAL_ESTATE_DATA.primaryCta.analyticsLocation}
                    data-analytics-event={HOME_REAL_ESTATE_DATA.primaryCta.analyticsEvent}
                    data-service-category={HOME_REAL_ESTATE_DATA.primaryCta.serviceCategory}
                  >
                    {HOME_REAL_ESTATE_DATA.primaryCta.label}
                  </ButtonLink>
                </MagneticCta>

                <ButtonLink
                  href={HOME_REAL_ESTATE_DATA.secondaryCta.href}
                  variant="outline"
                  shape="pill"
                  size="md"
                  data-cta-location={HOME_REAL_ESTATE_DATA.secondaryCta.analyticsLocation}
                  data-analytics-event={HOME_REAL_ESTATE_DATA.secondaryCta.analyticsEvent}
                  data-service-category={HOME_REAL_ESTATE_DATA.secondaryCta.serviceCategory}
                >
                  {HOME_REAL_ESTATE_DATA.secondaryCta.label}
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          {/* Right 5fr Architectural Blueprint & Transparent Transferable Proof Panel */}
          {/* Uses opacity/y Reveal so interactive TextLinks inside never clip behind clip-path */}
          <Reveal direction="up" distance={16} delay={0.08}>
            <div className="rounded-frame border border-border bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-divider pb-4">
                <p className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                  {blueprintPanel.eyebrow}
                </p>
                <span className="font-heading text-meta font-semibold uppercase tracking-kicker text-foreground">
                  B2B Practice
                </span>
              </div>

              {/* Non-interactive architectural schematic receives the architectural curtain unveil */}
              <ImageReveal variant="curtain-down" initialScale={1} className="my-6">
                <div
                  data-motion-media-frame=""
                  aria-hidden="true"
                  className="relative overflow-hidden rounded-subtle border border-border bg-background p-5"
                >
                  <svg
                    viewBox="0 0 420 230"
                    fill="none"
                    className="h-auto w-full"
                  >
                    {/* Fine architectural grid */}
                    <g stroke="var(--color-border)" strokeWidth="0.75">
                      <line x1="0" y1="46" x2="420" y2="46" />
                      <line x1="0" y1="92" x2="420" y2="92" />
                      <line x1="0" y1="138" x2="420" y2="138" />
                      <line x1="0" y1="184" x2="420" y2="184" />
                      <line x1="84" y1="0" x2="84" y2="230" />
                      <line x1="168" y1="0" x2="168" y2="230" />
                      <line x1="252" y1="0" x2="252" y2="230" />
                      <line x1="336" y1="0" x2="336" y2="230" />
                    </g>

                    {/* Contemporary architectural elevation forms */}
                    <rect
                      x="44"
                      y="88"
                      width="96"
                      height="118"
                      fill="var(--color-off-white)"
                      stroke="var(--color-foreground)"
                      strokeWidth="1.25"
                    />
                    <line x1="44" y1="118" x2="140" y2="118" stroke="var(--color-border-strong)" strokeWidth="1" />
                    <line x1="44" y1="148" x2="140" y2="148" stroke="var(--color-border-strong)" strokeWidth="1" />
                    <line x1="44" y1="178" x2="140" y2="178" stroke="var(--color-border-strong)" strokeWidth="1" />

                    <rect
                      x="156"
                      y="32"
                      width="116"
                      height="174"
                      fill="var(--color-pure-white)"
                      stroke="var(--color-foreground)"
                      strokeWidth="1.5"
                    />
                    <line x1="156" y1="68" x2="272" y2="68" stroke="var(--color-foreground)" strokeWidth="1" />
                    <line x1="156" y1="104" x2="272" y2="104" stroke="var(--color-border-strong)" strokeWidth="1" />
                    <line x1="156" y1="140" x2="272" y2="140" stroke="var(--color-border-strong)" strokeWidth="1" />
                    <line x1="214" y1="32" x2="214" y2="206" stroke="var(--color-border)" strokeWidth="1" />

                    <rect
                      x="288"
                      y="66"
                      width="88"
                      height="140"
                      fill="var(--color-off-white)"
                      stroke="var(--color-foreground)"
                      strokeWidth="1.25"
                    />
                    <line x1="288" y1="102" x2="376" y2="102" stroke="var(--color-border-strong)" strokeWidth="1" />
                    <line x1="288" y1="138" x2="376" y2="138" stroke="var(--color-border-strong)" strokeWidth="1" />

                    {/* Ground datum line & elevation markers */}
                    <line x1="20" y1="206" x2="400" y2="206" stroke="var(--color-foreground)" strokeWidth="1.5" />
                    <circle cx="92" cy="88" r="3" fill="var(--color-foreground)" />
                    <circle cx="214" cy="32" r="3.5" fill="var(--color-foreground)" />
                    <circle cx="332" cy="66" r="3" fill="var(--color-foreground)" />
                  </svg>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-divider pt-3 font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                    <span>01 Brand</span>
                    <span>02 Platform</span>
                    <span>03 Demand</span>
                  </div>
                </div>
              </ImageReveal>

              <div className="space-y-4">
                <p className="font-display text-h4 text-foreground">
                  {blueprintPanel.title}
                </p>

                <div className="space-y-2">
                  <p className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                    {blueprintPanel.segmentsLabel}
                  </p>
                  <ul className="space-y-1.5 font-body text-body-sm text-text-secondary">
                    {blueprintPanel.segments.map((segment) => (
                      <li
                        key={segment}
                        className="border-b border-divider pb-1.5 last:border-b-0 last:pb-0"
                      >
                        {segment}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Transparent Cross-Sector Proof Anchor (DEC-014 Compliance) */}
                <div className="space-y-3 border-t border-divider pt-5">
                  <p className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                    {blueprintPanel.proofEyebrow}
                  </p>
                  <p className="font-body text-caption text-text-muted">
                    {blueprintPanel.proofDisclaimer}
                  </p>
                  <ul className="space-y-1 pt-1">
                    {blueprintPanel.analogues.map((item) => (
                      <li key={item.client}>
                        <TextLink
                          href={item.href}
                          variant="editorial"
                          showArrow
                          className="text-body-sm lg:min-h-0 lg:py-1"
                          data-cta-location="homepage_real_estate_proof"
                          data-analytics-event="case_study_view"
                        >
                          {item.client} — {item.scope}
                        </TextLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
