import Link from "next/link";
import { Container } from "@/components/layout/container";
import { EditorialGrid } from "@/components/layout/editorial-grid";
import { Section } from "@/components/layout/section";
import { Reveal } from "@/components/motion/reveal";
import { StaggerItem } from "@/components/motion/stagger-item";
import { StaggerReveal } from "@/components/motion/stagger-reveal";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";
import { HOME_INSIGHTS_DATA } from "@/data/home-sections";

/**
 * HP-07 — Editorial Insights & Playbooks.
 *
 * Pure React Server Component preserving approved Blog SEO & WAAW magazine direction:
 * - Public UI label remains `Insights`; destination retains `/blog` (`DEC-002`).
 * - WAAW `1.3fr : 1fr` editorial spread presenting 4 verified published articles
 *   from `docs/audit/blog-inventory.csv` with accurate publication dates (`2026-04-17`)
 *   and zero fabricated articles, authors, or URLs.
 * - Uses accessible stretched-link semantics on article titles so screen readers announce
 *   concise titles while preserving full-card clickability.
 */
export function HomeInsightsSection() {
  const { featured, recent } = HOME_INSIGHTS_DATA;

  return (
    <Section
      id="insights"
      surface="light"
      spacing="default"
      aria-labelledby="insights-heading"
    >
      <Container size="standard">
        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <SectionLabel tone="muted">
              {HOME_INSIGHTS_DATA.eyebrow}
            </SectionLabel>

            <Reveal direction="up" distance={16}>
              <Heading id="insights-heading" as="h2" size="subdisplay">
                {HOME_INSIGHTS_DATA.headlinePrimary}{" "}
                <span className="block text-text-secondary">
                  {HOME_INSIGHTS_DATA.headlineSecondary}
                </span>
              </Heading>
            </Reveal>
          </div>

          <Reveal direction="up" distance={12} delay={0.1}>
            <div>
              <TextLink
                href={HOME_INSIGHTS_DATA.allInsightsLink.href}
                variant="editorial"
                showArrow
                data-cta-location={HOME_INSIGHTS_DATA.allInsightsLink.analyticsLocation}
                data-analytics-event={HOME_INSIGHTS_DATA.allInsightsLink.analyticsEvent}
              >
                {HOME_INSIGHTS_DATA.allInsightsLink.label}
              </TextLink>
            </div>
          </Reveal>
        </div>

        {/* WAAW 1.3fr : 1fr Editorial Magazine Spread */}
        <EditorialGrid variant="asymmetric-13-10" gap="editorial" align="start">
          {/* Left 1.3fr Featured Lead Article */}
          <Reveal
            as="article"
            direction="up"
            distance={16}
            className="group relative"
          >
            {/* Monochromatic Editorial Monograph Cover Plate */}
            <div className="relative flex min-h-[14.5rem] w-full flex-col justify-between overflow-hidden rounded-frame border border-border bg-surface p-5 transition-colors duration-base ease-editorial group-hover:border-border-strong group-focus-within:border-border-strong sm:aspect-video sm:min-h-0 sm:p-8">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-heading text-meta font-semibold uppercase tracking-kicker text-foreground">
                  Featured Playbook
                </span>
                <span className="font-heading text-meta font-semibold tabular-nums text-text-muted">
                  01 / AEO &amp; GEO
                </span>
              </div>

              {/* Minimal Editorial Architecture Diagram (Search -> Entity -> Cited Answer) */}
              <div
                aria-hidden="true"
                className="my-auto py-3 transition-transform duration-editorial ease-editorial hover-fine:group-hover:scale-[1.02] motion-reduce:transition-none sm:py-4"
              >
                <svg
                  viewBox="0 0 560 156"
                  fill="none"
                  className="h-auto w-full"
                >
                  <line
                    x1="24"
                    y1="78"
                    x2="536"
                    y2="78"
                    stroke="var(--color-border-strong)"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                  {/* Node 1: Query */}
                  <rect
                    x="24"
                    y="40"
                    width="132"
                    height="76"
                    rx="6"
                    fill="var(--color-pure-white)"
                    stroke="var(--color-border-strong)"
                    strokeWidth="1.25"
                  />
                  <line x1="42" y1="68" x2="120" y2="68" stroke="var(--color-foreground)" strokeWidth="1.5" />
                  <line x1="42" y1="84" x2="104" y2="84" stroke="var(--color-medium-grey)" strokeWidth="1.25" />

                  {/* Node 2: Entity Authority */}
                  <rect
                    x="214"
                    y="26"
                    width="132"
                    height="104"
                    rx="6"
                    fill="var(--color-pure-white)"
                    stroke="var(--color-foreground)"
                    strokeWidth="1.5"
                  />
                  <circle cx="280" cy="64" r="16" stroke="var(--color-foreground)" strokeWidth="1.5" />
                  <circle cx="280" cy="64" r="4" fill="var(--color-foreground)" />
                  <line x1="240" y1="102" x2="320" y2="102" stroke="var(--color-border-strong)" strokeWidth="1.25" />

                  {/* Node 3: Cited Synthesis */}
                  <rect
                    x="404"
                    y="40"
                    width="132"
                    height="76"
                    rx="6"
                    fill="var(--color-pure-black)"
                  />
                  <line x1="424" y1="66" x2="514" y2="66" stroke="var(--color-pure-white)" strokeWidth="1.5" />
                  <line x1="424" y1="80" x2="496" y2="80" stroke="var(--color-medium-grey)" strokeWidth="1.25" />
                  <line x1="424" y1="94" x2="478" y2="94" stroke="var(--color-medium-grey)" strokeWidth="1.25" />
                </svg>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-divider pt-3 font-body text-caption text-text-muted">
                <span>Query → Authority → Citation</span>
                <span className="tabular-nums">{featured.readTime}</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-caption text-text-muted">
                <span className="font-heading text-meta font-semibold uppercase tracking-kicker text-foreground">
                  {featured.category}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={featured.publishedAtIso}>
                  {featured.publishedAtDisplay}
                </time>
                <span aria-hidden="true">·</span>
                <span>{featured.readTime}</span>
              </div>

              <Heading as="h3" size="h3" font="display">
                <Link
                  href={featured.href}
                  data-cta-location="homepage_insights_featured"
                  data-analytics-event="article_engagement"
                  className="transition-colors duration-fast ease-editorial after:absolute after:inset-0 group-hover:text-text-secondary"
                >
                  {featured.title}
                </Link>
              </Heading>

              <Text variant="body" tone="secondary" measure="prose">
                {featured.excerpt}
              </Text>

              <span
                aria-hidden="true"
                className="inline-flex items-center gap-2 pt-1 font-body text-body-sm font-medium text-foreground underline decoration-border-strong decoration-1 underline-offset-[0.32em] transition-colors duration-fast ease-editorial group-hover:decoration-foreground"
              >
                <span>Read article</span>
                <span className="transition-transform duration-base ease-editorial group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </Reveal>

          {/* Right 1fr Hairline-Divided Recent Articles Index */}
          <div className="flex flex-col justify-between">
            <StaggerReveal
              as="div"
              stagger={0.07}
              distance={12}
              className="divide-y divide-divider border-y border-divider"
            >
              {recent.map((article) => (
                <StaggerItem
                  as="article"
                  key={article.id}
                  className="group relative py-6 transition-colors duration-fast ease-editorial hover:bg-surface/65 focus-within:bg-surface/65 sm:px-3"
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-caption text-text-muted">
                    <span className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-secondary">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.publishedAtIso}>
                      {article.publishedAtDisplay}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <div className="mt-2.5 flex items-baseline justify-between gap-4">
                    <Heading as="h3" size="h5" font="heading" balance={false}>
                      <Link
                        href={article.href}
                        data-cta-location="homepage_insights_list"
                        data-analytics-event="article_engagement"
                        className="text-foreground transition-colors duration-fast ease-editorial after:absolute after:inset-0 group-hover:text-text-secondary"
                      >
                        {article.title}
                      </Link>
                    </Heading>
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-body text-body-sm text-foreground transition-transform duration-base ease-editorial group-hover:translate-x-1 group-focus-within:translate-x-1"
                    >
                      →
                    </span>
                  </div>

                  <Text
                    variant="body-sm"
                    tone="secondary"
                    measure="narrow"
                    className="mt-2"
                  >
                    {article.excerpt}
                  </Text>
                </StaggerItem>
              ))}
            </StaggerReveal>

            {/* Real Estate Editorial Cluster Bridge */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="font-body text-caption text-text-muted">
                Exploring property marketing frameworks?
              </p>
              <TextLink
                href={HOME_INSIGHTS_DATA.realEstateGuidesLink.href}
                variant="editorial"
                showArrow
                data-cta-location={HOME_INSIGHTS_DATA.realEstateGuidesLink.analyticsLocation}
                data-analytics-event={HOME_INSIGHTS_DATA.realEstateGuidesLink.analyticsEvent}
                data-service-category={HOME_INSIGHTS_DATA.realEstateGuidesLink.serviceCategory}
              >
                {HOME_INSIGHTS_DATA.realEstateGuidesLink.label}
              </TextLink>
            </div>
          </div>
        </EditorialGrid>
      </Container>
    </Section>
  );
}
