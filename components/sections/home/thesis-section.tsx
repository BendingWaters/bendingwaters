import { Container } from "@/components/layout/container";
import { EditorialGrid } from "@/components/layout/editorial-grid";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { ThesisArcMotion } from "@/components/sections/home/thesis-arc-motion";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { Divider } from "@/components/ui/divider";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";
import { HOME_THESIS_DATA } from "@/data/home-sections";

/**
 * HP-02 — Brand Thesis, Manifesto & Three-Stage Growth Arc.
 *
 * Pure React Server Component preserving approved creative synthesis:
 * - Bending Spoons typographic poise and corporate credibility.
 * - WAAW Design asymmetric `4:8` editorial split and calm framed `#F5F5F5`
 *   progression block with zero decorative label strokes (`DEC-026`).
 */
export function HomeThesisSection() {
  return (
    <Section
      id="thesis"
      surface="light"
      spacing="none"
      aria-labelledby="thesis-heading"
      className="pt-2 pb-section"
    >
      <Container size="standard">
        <Divider className="mb-12 lg:mb-16" />

        <EditorialGrid variant="asymmetric-4-8" gap="editorial" align="start">
          {/* Left 4fr Editorial Coordinate Column */}
          <div className="flex flex-col gap-3 lg:pt-2">
            <SectionLabel tone="muted">{HOME_THESIS_DATA.eyebrow}</SectionLabel>
            <Text variant="caption" tone="muted">
              {HOME_THESIS_DATA.locationNote}
            </Text>
          </div>

          {/* Right 8fr Manifesto & Narrative Column */}
          <div className="flex flex-col gap-6">
            <div className="space-y-2">
              <TextReveal mode="lines">
                <Heading id="thesis-heading" as="h2" size="h2">
                  {HOME_THESIS_DATA.headlinePrimary}
                </Heading>
              </TextReveal>

              <Reveal direction="up" distance={12} delay={0.06}>
                <p className="font-display text-subdisplay text-text-secondary text-balance">
                  {HOME_THESIS_DATA.headlineSecondary}
                </p>
              </Reveal>
            </div>

            <Reveal direction="up" distance={14} delay={0.1}>
              <Text variant="body-lg" tone="secondary" measure="prose">
                {HOME_THESIS_DATA.body}
              </Text>
            </Reveal>

            <Reveal direction="up" distance={12} delay={0.14}>
              <div>
                <TextLink
                  href={HOME_THESIS_DATA.cta.href}
                  variant="editorial"
                  showArrow
                  data-cta-location={HOME_THESIS_DATA.cta.analyticsLocation}
                  data-analytics-event={HOME_THESIS_DATA.cta.analyticsEvent}
                >
                  {HOME_THESIS_DATA.cta.label}
                </TextLink>
              </div>
            </Reveal>
          </div>
        </EditorialGrid>

        {/* Framed Off-White Three-Stage Growth Arc (01 Foundation -> 02 Process -> 03 Flight) */}
        <div className="mt-editorial rounded-panel border border-border bg-surface p-6 sm:p-8 lg:mt-16 lg:p-10">
          <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 lg:pb-8">
            <p className="font-heading text-label font-semibold uppercase text-text-muted">
              {HOME_THESIS_DATA.arcLabel}
            </p>
            <p className="font-body text-caption text-text-muted">
              Foundation to Process to Flight
            </p>
          </div>

          <ThesisArcMotion>
            {/* Functional 3-Node Geometric Progression Track (Desktop Only — crisp non-scaling track + pixel-aligned circular nodes) */}
            <div aria-hidden="true" className="relative mb-6 hidden lg:block">
              <div className="pointer-events-none absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-divider" />
              <div className="pointer-events-none absolute top-1/2 right-0 left-0 -translate-y-1/2">
                <span
                  data-thesis-connector=""
                  className="block h-[1.5px] w-full origin-left bg-foreground"
                />
              </div>

              <div className="relative grid grid-cols-3">
                <div className="flex items-center pr-8">
                  <span
                    data-thesis-node=""
                    className="h-2 w-2 rounded-full bg-foreground"
                  />
                </div>
                <div className="flex items-center px-8">
                  <span
                    data-thesis-node=""
                    className="h-2 w-2 rounded-full bg-foreground"
                  />
                </div>
                <div className="flex items-center pl-8">
                  <span
                    data-thesis-node=""
                    className="h-2 w-2 rounded-full bg-foreground"
                  />
                </div>
              </div>
            </div>

            <ol className="grid grid-cols-1 divide-y divide-divider lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {HOME_THESIS_DATA.stages.map((stage, idx) => (
                <li
                  key={stage.index}
                  data-thesis-stage=""
                  className={
                    idx === 0
                      ? "pb-6 lg:pr-8 lg:pb-0"
                      : idx === 1
                        ? "py-6 lg:px-8 lg:py-0"
                        : "pt-6 lg:pt-0 lg:pl-8"
                  }
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-heading text-label font-semibold tabular-nums text-foreground">
                      {stage.index}
                    </span>
                    <span className="font-body text-caption text-text-muted">
                      {stage.focus}
                    </span>
                  </div>

                  <Heading
                    as="h3"
                    size="h3"
                    font="display"
                    className="mt-3"
                  >
                    {stage.title}
                  </Heading>

                  <Text
                    variant="body-sm"
                    tone="secondary"
                    className="mt-2.5 max-w-[36ch]"
                  >
                    {stage.summary}
                  </Text>
                </li>
              ))}
            </ol>
          </ThesisArcMotion>
        </div>
      </Container>
    </Section>
  );
}
