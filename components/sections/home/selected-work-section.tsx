import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { EditorialGrid } from "@/components/layout/editorial-grid";
import { Section } from "@/components/layout/section";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { StaggerItem } from "@/components/motion/stagger-item";
import { StaggerReveal } from "@/components/motion/stagger-reveal";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { Divider } from "@/components/ui/divider";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";
import { HOME_SELECTED_WORK_DATA } from "@/data/home-sections";
import { cn } from "@/lib/utils";
import type { FeaturedCaseStudyItem } from "@/types/home";

function WorkImagePlate({
  project,
  aspectClass,
  sizes,
  withParallax = false,
}: {
  project: FeaturedCaseStudyItem;
  aspectClass: string;
  sizes: string;
  withParallax?: boolean;
}) {
  const imageNode = (
    <div data-motion-media-inner="" className="relative h-full w-full">
      <Image
        src={project.image}
        alt={project.alt}
        fill
        sizes={sizes}
        loading="lazy"
        quality={75}
        className={cn(
          "object-cover transition-transform duration-editorial ease-editorial hover-fine:group-hover:scale-[1.03] group-focus-within:scale-[1.03] motion-reduce:transition-none motion-reduce:hover-fine:group-hover:scale-100 motion-reduce:group-focus-within:scale-100",
          project.objectPosition === "top" ? "object-top" : "object-center",
        )}
      />
    </div>
  );

  return (
    <div
      data-motion-media-frame=""
      className="relative w-full overflow-hidden rounded-frame border border-border bg-surface transition-colors duration-base ease-editorial group-hover:border-border-strong group-focus-within:border-border-strong"
    >
      <div className={cn("relative w-full overflow-hidden", aspectClass)}>
        {/* Keep stationary rounded-frame border OUTSIDE Parallax so desktop overscan never clips card borders */}
        {withParallax ? (
          <Parallax distance={24} className="h-full w-full">
            {imageNode}
          </Parallax>
        ) : (
          imageNode
        )}
      </div>
    </div>
  );
}

/**
 * HP-05 — Selected Work & Verified Delivery Proof.
 *
 * Pure React Server Component presenting verified Bending Waters Africa client work
 * in original full colour through WAAW-inspired alternating monograph spreads:
 * 1. Flagship 16:9 lead spread (Ama-Zuma Group) with bounded desktop parallax.
 * 2. Asymmetric 1.3fr : 1fr pair (OaksPlace Montessori & Exepath).
 * 3. Reversed 5:7 horizontal editorial feature (NIDC Foundation).
 * 4. Clean hairline archive ledger linking 4 additional verified case studies
 *    (Okpako & Company, WaterHouse Analytics, StudyBridge Advisory, Scott's Legal)
 *    without representing generic stock images as completed project visuals (`DEC-013`).
 */
export function HomeSelectedWorkSection() {
  const [leadProject, secondProject, thirdProject, fourthProject] =
    HOME_SELECTED_WORK_DATA.featured;

  return (
    <Section
      id="selected-work"
      surface="light"
      spacing="none"
      aria-labelledby="selected-work-heading"
      className="pt-2 pb-section"
    >
      <Container size="standard">
        <Divider className="mb-12 lg:mb-16" />

        {/* Section Header */}
        <div className="mb-10 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <SectionLabel tone="muted">
              {HOME_SELECTED_WORK_DATA.eyebrow}
            </SectionLabel>

            <Reveal direction="up" distance={16}>
              <Heading id="selected-work-heading" as="h2" size="subdisplay">
                {HOME_SELECTED_WORK_DATA.headlinePrimary}{" "}
                <span className="block text-text-secondary">
                  {HOME_SELECTED_WORK_DATA.headlineSecondary}
                </span>
              </Heading>
            </Reveal>
          </div>

          <Reveal direction="up" distance={12} delay={0.1}>
            <div>
              <TextLink
                href={HOME_SELECTED_WORK_DATA.allWorkLink.href}
                variant="editorial"
                showArrow
                data-cta-location={HOME_SELECTED_WORK_DATA.allWorkLink.analyticsLocation}
                data-analytics-event={HOME_SELECTED_WORK_DATA.allWorkLink.analyticsEvent}
              >
                {HOME_SELECTED_WORK_DATA.allWorkLink.label}
              </TextLink>
            </div>
          </Reveal>
        </div>

        <div className="space-y-16 lg:space-y-24">
          {/* 1. Flagship Full-Width 16:9 Lead Spread — Ama-Zuma Group */}
          <article className="group relative min-w-0">
            <ImageReveal variant="curtain-down" initialScale={1} className="rounded-frame">
              <WorkImagePlate
                project={leadProject}
                aspectClass="aspect-video"
                sizes="(max-width: 767px) 100vw, (max-width: 1319px) 92vw, 1160px"
                withParallax
              />
            </ImageReveal>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:mt-7 lg:grid-asymmetric-5-7 lg:items-start lg:gap-editorial">
              <div className="space-y-1.5">
                <p className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                  {leadProject.sector}
                </p>
                <Heading as="h3" size="h3" font="display">
                  <Link
                    href={leadProject.href}
                    data-cta-location="homepage_work_lead"
                    data-analytics-event="case_study_view"
                    className="transition-colors duration-fast ease-editorial after:absolute after:inset-0 group-hover:text-text-secondary"
                  >
                    {leadProject.client}
                  </Link>
                </Heading>
                <p className="font-body text-caption text-text-muted">
                  {leadProject.discipline}
                </p>
              </div>

              <div className="space-y-4">
                <Text variant="body" tone="secondary" measure="prose">
                  {leadProject.summary}
                </Text>
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-divider pt-4">
                  <p className="font-body text-caption text-text-muted">
                    {leadProject.deliverables.join(" · ")}
                  </p>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-2 font-body text-body-sm font-medium text-foreground underline decoration-border-strong decoration-1 underline-offset-[0.32em] transition-colors duration-fast ease-editorial group-hover:decoration-foreground"
                  >
                    <span>Read case study</span>
                    <span className="transition-transform duration-base ease-editorial group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </article>

          {/* 2. Asymmetric 1.3fr : 1fr Monograph Pair — OaksPlace Montessori & Exepath */}
          <EditorialGrid
            variant="asymmetric-13-10"
            gap="editorial"
            align="start"
          >
            {/* Left 1.3fr Plate (4:3) */}
            <article className="group relative min-w-0">
              <ImageReveal variant="curtain-down" initialScale={1.05}>
                <WorkImagePlate
                  project={secondProject}
                  aspectClass="aspect-editorial"
                  sizes="(max-width: 1023px) 100vw, (max-width: 1319px) 52vw, 640px"
                />
              </ImageReveal>

              <div className="mt-5 space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                    {secondProject.sector}
                  </p>
                  <p className="font-body text-caption text-text-muted">
                    {secondProject.discipline}
                  </p>
                </div>
                <Heading as="h3" size="h3" font="display">
                  <Link
                    href={secondProject.href}
                    data-cta-location="homepage_work_pair"
                    data-analytics-event="case_study_view"
                    className="transition-colors duration-fast ease-editorial after:absolute after:inset-0 group-hover:text-text-secondary"
                  >
                    {secondProject.client}
                  </Link>
                </Heading>
                <Text variant="body-sm" tone="secondary" measure="narrow">
                  {secondProject.summary}
                </Text>
              </div>
            </article>

            {/* Right 1fr Plate (3:2, gently staggered downward on desktop for WAAW asymmetry) */}
            <article className="group relative min-w-0 lg:mt-14">
              <ImageReveal variant="curtain-up" initialScale={1.05} delay={0.08}>
                <WorkImagePlate
                  project={thirdProject}
                  aspectClass="aspect-photo"
                  sizes="(max-width: 1023px) 100vw, (max-width: 1319px) 40vw, 490px"
                />
              </ImageReveal>

              <div className="mt-5 space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                    {thirdProject.sector}
                  </p>
                  <p className="font-body text-caption text-text-muted">
                    {thirdProject.discipline}
                  </p>
                </div>
                <Heading as="h3" size="h3" font="display">
                  <Link
                    href={thirdProject.href}
                    data-cta-location="homepage_work_pair"
                    data-analytics-event="case_study_view"
                    className="transition-colors duration-fast ease-editorial after:absolute after:inset-0 group-hover:text-text-secondary"
                  >
                    {thirdProject.client}
                  </Link>
                </Heading>
                <Text variant="body-sm" tone="secondary" measure="narrow">
                  {thirdProject.summary}
                </Text>
              </div>
            </article>
          </EditorialGrid>

          {/* 3. Reversed 5:7 Horizontal Feature — NIDC Foundation */}
          <article className="group relative min-w-0 border-t border-divider pt-12 lg:pt-16">
            <div className="grid grid-cols-1 gap-8 lg:grid-asymmetric-5-7 lg:items-center lg:gap-editorial">
              <div className="order-2 space-y-4 lg:order-1">
                <p className="font-heading text-meta font-semibold uppercase tracking-kicker text-text-muted">
                  {fourthProject.sector}
                </p>
                <Heading as="h3" size="h3" font="display">
                  <Link
                    href={fourthProject.href}
                    data-cta-location="homepage_work_feature"
                    data-analytics-event="case_study_view"
                    className="transition-colors duration-fast ease-editorial after:absolute after:inset-0 group-hover:text-text-secondary"
                  >
                    {fourthProject.client}
                  </Link>
                </Heading>
                <Text variant="body-sm" tone="secondary" measure="narrow">
                  {fourthProject.summary}
                </Text>
                <p className="font-body text-caption text-text-muted">
                  {fourthProject.deliverables.join(" · ")}
                </p>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-2 pt-1 font-body text-body-sm font-medium text-foreground underline decoration-border-strong decoration-1 underline-offset-[0.32em] transition-colors duration-fast ease-editorial group-hover:decoration-foreground"
                >
                  <span>Explore case study</span>
                  <span className="transition-transform duration-base ease-editorial group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>

              <div className="order-1 lg:order-2">
                <ImageReveal variant="wipe-left" initialScale={1.05}>
                  <WorkImagePlate
                    project={fourthProject}
                    aspectClass="aspect-photo"
                    sizes="(max-width: 1023px) 100vw, (max-width: 1319px) 52vw, 640px"
                  />
                </ImageReveal>
              </div>
            </div>
          </article>

          {/* 4. Additional Verified Case Studies Archive Index (Zero Stock Photo Substitutes) */}
          <div className="border-t border-divider pt-10 lg:pt-12">
            <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <SectionLabel as="p" tone="muted">
                {HOME_SELECTED_WORK_DATA.archiveEyebrow}
              </SectionLabel>
              <p className="max-w-md font-body text-caption text-text-muted sm:text-right">
                {HOME_SELECTED_WORK_DATA.archiveNote}
              </p>
            </div>

            <StaggerReveal
              as="ul"
              stagger={0.06}
              distance={12}
              className="divide-y divide-divider border-y border-divider"
            >
              {HOME_SELECTED_WORK_DATA.archiveProjects.map((project) => (
                <StaggerItem as="li" key={project.id}>
                  <Link
                    href={project.href}
                    data-cta-location="homepage_work_archive"
                    data-analytics-event="case_study_view"
                    className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1.5 py-4 transition-colors duration-fast ease-editorial hover:bg-surface/65 focus-visible:bg-surface/65 sm:px-3 lg:grid-cols-[minmax(0,3.5fr)_minmax(0,2.5fr)_minmax(0,5fr)_auto] lg:items-center lg:gap-x-6 lg:py-5"
                  >
                    <span className="font-display text-h4 text-foreground">
                      {project.client}
                    </span>
                    <span className="col-span-2 font-body text-caption text-text-muted lg:col-auto">
                      {project.sector} · {project.discipline}
                    </span>
                    <span className="col-span-2 font-body text-body-sm text-text-secondary lg:col-auto">
                      {project.summary}
                    </span>
                    <span
                      aria-hidden="true"
                      className="col-start-2 row-start-1 justify-self-end font-body text-body-sm text-foreground transition-transform duration-base ease-editorial group-hover:translate-x-1 group-focus-visible:translate-x-1 lg:col-auto lg:row-auto"
                    >
                      →
                    </span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
