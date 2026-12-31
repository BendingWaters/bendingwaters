"use client";

import { useEffect, useState } from "react";
import { NavigationTimelinePrototype } from "@/app/motion-playground/_prototypes/navigation-timeline-prototype";
import { SignatureEcosystemPrototype } from "@/app/motion-playground/_prototypes/signature-ecosystem-prototype";
import { SignatureMonographPrototype } from "@/app/motion-playground/_prototypes/signature-monograph-prototype";
import plateEditorial from "@/app/design-system/_placeholders/plate-editorial-4x3.png";
import plateLandscape from "@/app/design-system/_placeholders/plate-landscape-16x9.png";
import platePortrait from "@/app/design-system/_placeholders/plate-portrait-4x5.png";
import plateSquare from "@/app/design-system/_placeholders/plate-square-1x1.png";
import { Container } from "@/components/layout/container";
import { EditorialGrid } from "@/components/layout/editorial-grid";
import { Section } from "@/components/layout/section";
import { MediaFrame } from "@/components/media/media-frame";
import { HairlineDraw } from "@/components/motion/hairline-draw";
import { ImageReveal } from "@/components/motion/image-reveal";
import { InteractiveCardMotion } from "@/components/motion/interactive-card-motion";
import { MagneticCta } from "@/components/motion/magnetic-cta";
import { Parallax } from "@/components/motion/parallax";
import { Reveal } from "@/components/motion/reveal";
import { ScrollRefreshCoordinator } from "@/components/motion/scroll-refresh-coordinator";
import { StaggerItem } from "@/components/motion/stagger-item";
import { StaggerReveal } from "@/components/motion/stagger-reveal";
import { TextReveal } from "@/components/motion/text-reveal";
import { Heading, HeadingEmphasis } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { Button, ButtonLink } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";
import { useMotionCapabilities } from "@/hooks/motion/use-motion-preference";
import {
  ensureScrollTriggerRegistered,
  scheduleScrollTriggerRefresh,
  ScrollTrigger,
} from "@/lib/motion/scroll-trigger";
import {
  MOTION_DURATIONS,
  MOTION_STAGGERS,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion/tokens";
import type { MotionEaseKey, MotionIntensity } from "@/lib/motion/types";

const EASE_OPTIONS: { key: MotionEaseKey; label: string }[] = [
  { key: "easeEditorial", label: "bwEditorial (0.2,0.7,0.1,1)" },
  { key: "easeEntrance", label: "power3.out" },
  { key: "easeSignature", label: "expo.out" },
  { key: "easeFunctional", label: "power2.out" },
];

const DURATION_SCALES = [
  { value: 0.5, label: "0.5x Fast" },
  { value: 1, label: "1.0x Standard" },
  { value: 1.5, label: "1.5x Slow-Mo" },
] as const;

const STAGGER_SCALES = [
  { value: 0.6, label: "Tight" },
  { value: 1, label: "Default" },
  { value: 1.4, label: "Expressive" },
] as const;

const SAMPLE_STAGGER_ITEMS = [
  { idx: "01", title: "Sample Strategy Track", desc: "Positioning clarity before execution." },
  { idx: "02", title: "Sample Brand System", desc: "High-contrast typography and rules." },
  { idx: "03", title: "Sample Web Platform", desc: "Fast Next.js App Router architecture." },
  { idx: "04", title: "Sample Search Engine", desc: "Technical SEO and topical authority." },
  { idx: "05", title: "Sample Paid Demand", desc: "Conversion-tracked acquisition funnels." },
  { idx: "06", title: "Sample Intelligence", desc: "Clean measurement and automation." },
] as const;

const SAMPLE_INTERACTIVE_CARDS = [
  {
    idx: "01",
    title: "Architecture & Framing",
    desc: "Hover with a mouse or Tab onto the link below to trigger coordinated SVG layer motion.",
    href: "#prototypes",
    linkLabel: "Inspect signature prototypes",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-8 w-8">
        <rect
          data-rig-layer=""
          x="4"
          y="4"
          width="14"
          height="14"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <rect
          data-rig-layer=""
          x="14"
          y="14"
          width="14"
          height="14"
          stroke="var(--color-dark-grey)"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    idx: "02",
    title: "Editorial Precision",
    desc: "Entire card responds to mouse pointerenter and keyboard focus entering its real interactive control.",
    href: "#navigation-prototype",
    linkLabel: "Inspect navigation timeline",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-8 w-8">
        <line
          data-rig-layer=""
          x1="4"
          y1="9"
          x2="28"
          y2="9"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <line
          data-rig-layer=""
          x1="4"
          y1="16"
          x2="22"
          y2="16"
          stroke="var(--color-dark-grey)"
          strokeWidth="1.5"
        />
        <line
          data-rig-layer=""
          x1="4"
          y1="23"
          x2="28"
          y2="23"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    idx: "03",
    title: "Compounding Velocity",
    desc: "Automatically disabled under prefers-reduced-motion and clears inline SVG transforms on settle.",
    href: "#reduced-motion-summary",
    linkLabel: "Inspect reduced-motion parity",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-8 w-8">
        <circle
          data-rig-layer=""
          cx="12"
          cy="16"
          r="7"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          data-rig-layer=""
          d="M17 16H28M28 16L23.5 11.5M28 16L23.5 20.5"
          stroke="var(--color-dark-grey)"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
] as const;

export function MotionPlaygroundClient() {
  const [replayKey, setReplayKey] = useState(0);
  const [durationScale, setDurationScale] = useState<number>(1);
  const [staggerScale, setStaggerScale] = useState<number>(1);
  const [ease, setEase] = useState<MotionEaseKey>("easeEditorial");
  const [intensity, setIntensity] = useState<MotionIntensity>("full");
  const [simulateReducedMotion, setSimulateReducedMotion] = useState(false);
  const [showMarkers, setShowMarkers] = useState(false);
  const [activeTriggerCount, setActiveTriggerCount] = useState(0);

  const { prefersReducedMotion, isFinePointer, isDesktop } =
    useMotionCapabilities();
  const effectiveReducedMotion = prefersReducedMotion || simulateReducedMotion;

  const editorialDuration = Number(
    (MOTION_DURATIONS.editorial * durationScale).toFixed(2),
  );
  const extendedDuration = Number(
    (MOTION_DURATIONS.extended * durationScale).toFixed(2),
  );
  const elementStagger = Number(
    (MOTION_STAGGERS.element * staggerScale).toFixed(3),
  );
  const lineStagger = Number(
    (MOTION_STAGGERS.line * staggerScale).toFixed(3),
  );
  const wordStagger = Number(
    (MOTION_STAGGERS.word * staggerScale).toFixed(3),
  );
  const charStagger = Number(
    (MOTION_STAGGERS.char * staggerScale).toFixed(3),
  );

  // Live ScrollTrigger lifecycle count updated cleanly after refresh & scroll completion
  useEffect(() => {
    ensureScrollTriggerRegistered();

    const syncCount = () => {
      setActiveTriggerCount(ScrollTrigger.getAll().length);
    };

    ScrollTrigger.addEventListener("refresh", syncCount);
    ScrollTrigger.addEventListener("scrollEnd", syncCount);

    scheduleScrollTriggerRefresh(80);
    const fallbackTimer = window.setTimeout(syncCount, 260);

    return () => {
      window.clearTimeout(fallbackTimer);
      ScrollTrigger.removeEventListener("refresh", syncCount);
      ScrollTrigger.removeEventListener("scrollEnd", syncCount);
    };
  }, [
    replayKey,
    durationScale,
    staggerScale,
    ease,
    intensity,
    effectiveReducedMotion,
    showMarkers,
  ]);

  const handleReset = () => {
    setDurationScale(1);
    setStaggerScale(1);
    setEase("easeEditorial");
    setIntensity("full");
    setSimulateReducedMotion(false);
    setShowMarkers(false);
    setReplayKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <ScrollRefreshCoordinator />

      <a href="#motion-main" className="skip-link">
        Skip to motion playground
      </a>

      {/* Development Masthead — Light-Only White (#FFFFFF) Canvas */}
      <Section as="header" surface="light" spacing="compact">
        <Container size="standard">
          <div className="space-y-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-5">
              <SectionLabel index="09" marker="square" tone="primary">
                Development-Only GSAP Motion Playground · Light-Only Monochromatic
              </SectionLabel>
              <div className="flex flex-wrap items-center gap-4">
                <TextLink href="/" variant="nav">
                  Header Verification
                </TextLink>
                <TextLink href="/design-system" variant="nav">
                  Phase 08 Design System
                </TextLink>
                <Text as="span" variant="meta" tone="muted">
                  GSAP 3.15.1 · @gsap/react 2.1.2
                </Text>
              </div>
            </div>

            <EditorialGrid variant="asymmetric-4-8" gap="editorial" align="end">
              <div className="space-y-3">
                <Text
                  variant="meta"
                  tone="primary"
                  className="uppercase tracking-kicker"
                >
                  WAAW Motion Personality
                </Text>
                <Text variant="body-sm" tone="secondary" measure="narrow">
                  Verifies modular GSAP plugins (`ScrollTrigger`, `SplitText`,
                  `CustomEase`), responsive `matchMedia`, reduced motion,
                  cleanup, and two original monochromatic signature prototypes.
                </Text>
              </div>

              <div className="space-y-4">
                <Heading as="h1" size="hero">
                  Motion Design{" "}
                  <HeadingEmphasis tone="secondary" weight="medium">
                    Architecture
                  </HeadingEmphasis>
                </Heading>
                <Text variant="lead" tone="secondary" measure="prose">
                  This H1 renders immediately visible at opacity 1 in SSR HTML
                  (never hidden behind an entrance preloader), preserving LCP
                  &amp; SEO while secondary choreography enhances below.
                </Text>
              </div>
            </EditorialGrid>
          </div>
        </Container>
      </Section>

      {/* Sticky Development Control Bar (Light Off-White Monochromatic Surface) */}
      <aside
        aria-label="Motion playground controls"
        data-surface="soft"
        className="sticky top-0 z-sticky border-y border-divider bg-background/95 text-foreground backdrop-blur-sm"
      >
        <Container size="standard" className="py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setReplayKey((prev) => prev + 1)}
              >
                Replay All
              </Button>
              <Button variant="secondary" size="sm" onClick={handleReset}>
                Reset
              </Button>

              <label className="inline-flex min-h-11 items-center gap-2 rounded-subtle border border-border-strong bg-surface px-3 text-caption text-text-secondary">
                <span>Duration</span>
                <select
                  value={durationScale}
                  onChange={(e) => setDurationScale(Number(e.target.value))}
                  className="bg-surface font-medium text-foreground focus:outline-none"
                >
                  {DURATION_SCALES.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="inline-flex min-h-11 items-center gap-2 rounded-subtle border border-border-strong bg-surface px-3 text-caption text-text-secondary">
                <span>Stagger</span>
                <select
                  value={staggerScale}
                  onChange={(e) => setStaggerScale(Number(e.target.value))}
                  className="bg-surface font-medium text-foreground focus:outline-none"
                >
                  {STAGGER_SCALES.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="inline-flex min-h-11 items-center gap-2 rounded-subtle border border-border-strong bg-surface px-3 text-caption text-text-secondary">
                <span>Ease</span>
                <select
                  value={ease}
                  onChange={(e) => setEase(e.target.value as MotionEaseKey)}
                  className="bg-surface font-medium text-foreground focus:outline-none"
                >
                  {EASE_OPTIONS.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <button
                type="button"
                aria-pressed={intensity === "subtle"}
                onClick={() =>
                  setIntensity((prev) => (prev === "full" ? "subtle" : "full"))
                }
                className="inline-flex min-h-11 cursor-pointer items-center rounded-subtle border border-border-strong bg-surface px-3 text-caption font-medium text-foreground transition-colors hover:border-foreground"
              >
                Intensity: {intensity === "full" ? "Full" : "Subtle"}
              </button>

              <button
                type="button"
                aria-pressed={simulateReducedMotion}
                onClick={() => setSimulateReducedMotion((prev) => !prev)}
                className={`inline-flex min-h-11 cursor-pointer items-center rounded-subtle border px-3 text-caption font-semibold transition-colors ${
                  effectiveReducedMotion
                    ? "border-action-primary bg-action-primary text-action-primary-foreground"
                    : "border-border-strong bg-surface text-foreground hover:border-foreground"
                }`}
              >
                Reduced Motion: {effectiveReducedMotion ? "ON" : "OFF"}
              </button>

              <button
                type="button"
                aria-pressed={showMarkers}
                onClick={() => setShowMarkers((prev) => !prev)}
                className={`inline-flex min-h-11 cursor-pointer items-center rounded-subtle border px-3 text-caption font-medium transition-colors ${
                  showMarkers
                    ? "border-foreground bg-action-primary text-action-primary-foreground"
                    : "border-border-strong bg-surface text-text-secondary hover:border-foreground hover:text-foreground"
                }`}
              >
                Markers: {showMarkers ? "ON" : "OFF"}
              </button>
            </div>

            {/* Live Lifecycle & Capability Telemetry */}
            <div className="flex flex-wrap items-center gap-4 text-meta text-text-muted">
              <span>
                Active Triggers:{" "}
                <strong className="text-foreground">{activeTriggerCount}</strong>
              </span>
              <span>
                Viewport:{" "}
                <strong className="text-foreground">
                  {isDesktop ? "Desktop (>=1024px)" : "Compact (<1024px)"}
                </strong>
              </span>
              <span>
                Pointer:{" "}
                <strong className="text-foreground">
                  {isFinePointer ? "Fine" : "Coarse/Touch"}
                </strong>
              </span>
            </div>
          </div>
        </Container>
      </aside>

      {/* Keyed Showcase Root — cleanly tests full unmount/remount lifecycle on Replay */}
      <main
        id="motion-main"
        key={replayKey}
        tabIndex={-1}
        className="focus:outline-none"
      >
        {/* ================================================================
            01. BASIC CONTENT REVEALS
           ================================================================ */}
        <Section surface="light" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="01" marker="bar">
                    Level 02 · Content Reveals
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    Progressive-enhancement ScrollTrigger reveals using opacity
                    (never visibility: hidden) so off-screen content remains
                    reachable via Tab, screen readers, and Ctrl+F.
                  </Text>
                </div>
                <div className="space-y-3">
                  <Heading as="h2" size="h2">
                    Basic Editorial Content Reveals
                  </Heading>
                  <Text variant="lead" tone="secondary" measure="prose">
                    Supports fade, vertical, restrained horizontal (&lt;= 12px
                    on mobile), and subtle scale entrances—clearing inline props
                    upon one-shot completion.
                  </Text>
                </div>
              </EditorialGrid>

              <EditorialGrid variant="3-col" gap="default">
                {(
                  [
                    {
                      dir: "fade",
                      label: "Fade In",
                      desc: "Pure opacity reveal without spatial shift.",
                    },
                    {
                      dir: "up",
                      label: "Fade Up (Default)",
                      desc: "24px desktop / 15px mobile composed upward settle.",
                    },
                    {
                      dir: "down",
                      label: "Fade Down",
                      desc: "Subtle downward entrance for top-anchored elements.",
                    },
                    {
                      dir: "left",
                      label: "Slide Left",
                      desc: "Restrained horizontal glide capped at 12px on mobile.",
                    },
                    {
                      dir: "right",
                      label: "Slide Right",
                      desc: "Asymmetric editorial rail entry with zero overflow.",
                    },
                    {
                      dir: "scale",
                      label: "Subtle Scale",
                      desc: "0.94 -> 1.0 calm optical focus reveal.",
                    },
                  ] as const
                ).map((item) => (
                  <Reveal
                    key={item.dir}
                    direction={item.dir}
                    duration={editorialDuration}
                    ease={ease}
                    intensity={intensity}
                    simulateReducedMotion={effectiveReducedMotion}
                    markers={showMarkers}
                  >
                    <div className="h-full space-y-2 rounded-frame border border-border bg-surface p-6">
                      <SectionLabel tone="primary" marker="square">
                        direction=&quot;{item.dir}&quot;
                      </SectionLabel>
                      <Heading as="h3" size="h4">
                        {item.label}
                      </Heading>
                      <Text variant="body-sm" tone="secondary">
                        {item.desc}
                      </Text>
                    </div>
                  </Reveal>
                ))}
              </EditorialGrid>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            02. TEXT REVEAL ARCHITECTURE (PATTERNS A–E)
           ================================================================ */}
        <Section surface="soft" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="02" marker="bar">
                    Level 02 · Typography Reveals
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    GSAP 3.15.1 SplitText with aria=&quot;auto&quot;,
                    deepSlice: true, descender-safe masks, and automatic DOM
                    revert upon completion.
                  </Text>
                </div>
                <div className="space-y-3">
                  <Heading as="h2" size="h2">
                    Five Semantic Text Animation Patterns
                  </Heading>
                  <Text variant="lead" tone="secondary" measure="prose">
                    Every pattern preserves a single semantic heading element,
                    readable screen-reader output, and Belleza / Montserrat /
                    Inter typography roles.
                  </Text>
                </div>
              </EditorialGrid>

              <div className="space-y-8 rounded-frame border border-border bg-surface p-6 md:p-10">
                {/* Pattern A: Masked Line Reveal */}
                <div className="space-y-3">
                  <SectionLabel tone="muted">
                    Pattern A · Masked Line Reveal (Belleza 400 · autoSplit + revert on complete)
                  </SectionLabel>
                  <TextReveal
                    mode="lines"
                    duration={editorialDuration}
                    stagger={lineStagger}
                    ease={ease}
                    intensity={intensity}
                    simulateReducedMotion={effectiveReducedMotion}
                    markers={showMarkers}
                  >
                    <Heading as="h3" size="statement">
                      Editorial headlines rise cleanly from masked typographic baselines.
                    </Heading>
                  </TextReveal>
                </div>

                <Divider />

                {/* Pattern B: Word Stagger */}
                <div className="space-y-3">
                  <SectionLabel tone="muted">
                    Pattern B · Word Stagger (Concise Brand Statements)
                  </SectionLabel>
                  <TextReveal
                    mode="words"
                    duration={editorialDuration}
                    stagger={wordStagger}
                    ease={ease}
                    intensity={intensity}
                    simulateReducedMotion={effectiveReducedMotion}
                    markers={showMarkers}
                  >
                    <Heading as="h3" size="h2">
                      Clarity before scale. Systems before noise.
                    </Heading>
                  </TextReveal>
                </div>

                <Divider />

                {/* Pattern C: Character Reveal */}
                <div className="space-y-3">
                  <SectionLabel tone="muted">
                    Pattern C · Character Reveal (Short Signature Phrases · Auto-Words on Mobile)
                  </SectionLabel>
                  <TextReveal
                    mode="chars"
                    duration={Number((editorialDuration * 0.85).toFixed(2))}
                    stagger={charStagger}
                    ease={ease}
                    intensity={intensity}
                    simulateReducedMotion={effectiveReducedMotion}
                    markers={showMarkers}
                  >
                    <Heading as="h3" size="h2">
                      Built to endure.
                    </Heading>
                  </TextReveal>
                </div>

                <Divider />

                {/* Pattern E: Mixed-Font Single Heading Reveal */}
                <div className="space-y-3">
                  <SectionLabel tone="muted">
                    Pattern E · Mixed-Font Single Heading Reveal (Belleza + Inline Montserrat)
                  </SectionLabel>
                  <TextReveal
                    mode="lines"
                    duration={editorialDuration}
                    stagger={lineStagger}
                    ease={ease}
                    intensity={intensity}
                    simulateReducedMotion={effectiveReducedMotion}
                    markers={showMarkers}
                  >
                    <Heading as="h3" size="h1">
                      Strategic growth{" "}
                      <HeadingEmphasis weight="semibold" tone="primary">
                        infrastructure
                      </HeadingEmphasis>{" "}
                      engineered for African markets.
                    </Heading>
                  </TextReveal>
                </div>

                <Divider />

                {/* Pattern D: Supporting Paragraph Reveal (No DOM Splitting) */}
                <div className="space-y-3">
                  <SectionLabel tone="muted">
                    Pattern D · Supporting Paragraph Entrance (No DOM Splitting)
                  </SectionLabel>
                  <TextReveal
                    mode="block"
                    duration={editorialDuration}
                    ease={ease}
                    intensity={intensity}
                    simulateReducedMotion={effectiveReducedMotion}
                    markers={showMarkers}
                  >
                    <Text variant="lead" tone="secondary" measure="prose">
                      Sample supporting paragraph entering cleanly as a single
                      block without splitting individual lines or characters—and
                      explicitly omitted on long-form blog prose to protect
                      reading comfort.
                    </Text>
                  </TextReveal>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            03. IMAGE REVEALS, MASKING & BOUNDED PARALLAX
           ================================================================ */}
        <Section surface="light" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="03" marker="bar">
                    Level 02 · Media &amp; Parallax
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    Architectural clip-path unveils, inner scale settles, and
                    dynamically recalculated desktop parallax overscan (CLS = 0).
                  </Text>
                </div>
                <div className="space-y-3">
                  <Heading as="h2" size="h2">
                    Image Masking, Scale &amp; Bounded Parallax
                  </Heading>
                  <Text variant="lead" tone="secondary" measure="prose">
                    Wraps Phase 08&apos;s `MediaFrame` directly without altering
                    aspect ratios or Next.js Image optimisation. Uses dev-only
                    monochromatic geometric placeholder plates.
                  </Text>
                </div>
              </EditorialGrid>

              <EditorialGrid variant="2-col" gap="default">
                <ImageReveal
                  variant="curtain-down"
                  duration={editorialDuration}
                  ease={ease}
                  intensity={intensity}
                  simulateReducedMotion={effectiveReducedMotion}
                  markers={showMarkers}
                >
                  <MediaFrame
                    src={plateLandscape}
                    alt="Development placeholder plate demonstrating curtain-down clip-path reveal"
                    aspectRatio="16/9"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    caption="Variant: curtain-down + 1.07 -> 1.0 inner counter-scale + caption settle"
                  />
                </ImageReveal>

                <ImageReveal
                  variant="wipe-right"
                  duration={editorialDuration}
                  ease={ease}
                  intensity={intensity}
                  simulateReducedMotion={effectiveReducedMotion}
                  markers={showMarkers}
                >
                  <MediaFrame
                    src={plateEditorial}
                    alt="Development placeholder plate demonstrating horizontal wipe-right reveal on light studio mat"
                    aspectRatio="16/9"
                    surfaceMat="muted"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    caption="Variant: wipe-right (auto-simplifies to scale reveal on mobile < 1024px)"
                  />
                </ImageReveal>
              </EditorialGrid>

              <EditorialGrid
                variant="asymmetric-13-10"
                gap="default"
                align="start"
              >
                <figure className="min-w-0">
                  <Parallax
                    distance={44}
                    simulateReducedMotion={effectiveReducedMotion}
                    markers={showMarkers}
                    className="rounded-frame"
                  >
                    <MediaFrame
                      src={platePortrait}
                      alt="Development placeholder plate demonstrating bounded desktop scroll parallax"
                      aspectRatio="4/3"
                      radius="frame"
                      sizes="(max-width: 1024px) 100vw, 56vw"
                    />
                  </Parallax>
                  <figcaption className="mt-3 font-body text-caption text-text-muted">
                    Controlled Parallax (44px travel · Dynamic refresh overscan prevents blank edges · Desktop only)
                  </figcaption>
                </figure>

                <ImageReveal
                  variant="scale"
                  duration={editorialDuration}
                  ease={ease}
                  intensity={intensity}
                  simulateReducedMotion={effectiveReducedMotion}
                  markers={showMarkers}
                >
                  <MediaFrame
                    src={plateSquare}
                    alt="Development placeholder plate demonstrating subtle scale reveal"
                    aspectRatio="1/1"
                    surfaceMat="soft"
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    caption="Variant: scale (lightweight entrance suited for mobile & secondary media)"
                  />
                </ImageReveal>
              </EditorialGrid>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            04. STAGGERED CONTENT, SCROLLTRIGGER & HAIRLINE SVG DRAWS
           ================================================================ */}
        <Section surface="soft" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="04" marker="bar">
                    Level 02 · Staggers &amp; Hairlines
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    Total stagger spread caps at 0.48s so large capability lists
                    remain crisp and immediately interactive.
                  </Text>
                </div>
                <div className="space-y-3">
                  <Heading as="h2" size="h2">
                    Staggered Groups &amp; Precision Hairline Draws
                  </Heading>
                </div>
              </EditorialGrid>

              <HairlineDraw
                tone="accent"
                duration={extendedDuration}
                ease={ease}
                simulateReducedMotion={effectiveReducedMotion}
                markers={showMarkers}
              />

              <StaggerReveal
                as="ol"
                stagger={elementStagger}
                duration={editorialDuration}
                ease={ease}
                intensity={intensity}
                simulateReducedMotion={effectiveReducedMotion}
                markers={showMarkers}
                className="grid grid-cols-1 gap-grid md:grid-cols-2 lg:grid-cols-3"
              >
                {SAMPLE_STAGGER_ITEMS.map((item) => (
                  <StaggerItem
                    key={item.idx}
                    as="li"
                    className="space-y-2 border-t border-border-strong pt-5"
                  >
                    <SectionLabel index={item.idx} tone="secondary">
                      Sample Stagger Node
                    </SectionLabel>
                    <Heading as="h3" size="h4">
                      {item.title}
                    </Heading>
                    <Text variant="body-sm" tone="secondary">
                      {item.desc}
                    </Text>
                  </StaggerItem>
                ))}
              </StaggerReveal>

              {/* Replayable ScrollTrigger Demo (once: false) */}
              <Reveal
                direction="up"
                once={false}
                start={SCROLL_TRIGGER_DEFAULTS.startFocused}
                duration={editorialDuration}
                ease={ease}
                intensity={intensity}
                simulateReducedMotion={effectiveReducedMotion}
                markers={showMarkers}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-frame border border-border bg-surface p-6">
                  <div className="space-y-1">
                    <SectionLabel tone="muted" marker="square">
                      ScrollTrigger `once={"{false}"}` · `start=&quot;top 78%&quot;`
                    </SectionLabel>
                    <Text variant="body-sm" tone="secondary">
                      Scroll past and back up to verify bidirectional
                      toggleActions (`play none none reverse`) where selective
                      replay is justified.
                    </Text>
                  </div>
                  <Text as="span" variant="meta" tone="primary">
                    Reversible Trigger
                  </Text>
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            05. LEVEL 01 FUNCTIONAL, CARD ICON CHOREOGRAPHY & MAGNETIC CTA
           ================================================================ */}
        <Section surface="light" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="05" marker="bar">
                    Level 01 · Functional &amp; Tactile
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    Native CSS handles buttons and links; GSAP adds optional
                    layered icon focus/hover feedback and fine-pointer CTA pull.
                  </Text>
                </div>
                <div className="space-y-3">
                  <Heading as="h2" size="h2">
                    Functional Hover, Keyboard Focus &amp; Magnetic Prototype
                  </Heading>
                </div>
              </EditorialGrid>

              {/* Full-card pointerenter + keyboard focus on real focusable controls */}
              <EditorialGrid variant="3-col" gap="default">
                {SAMPLE_INTERACTIVE_CARDS.map((card) => (
                  <InteractiveCardMotion
                    key={card.idx}
                    simulateReducedMotion={effectiveReducedMotion}
                  >
                    <article className="group flex h-full flex-col justify-between gap-5 rounded-frame border border-border bg-surface p-6 transition-colors duration-base ease-editorial hover:border-border-strong focus-within:border-foreground">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <SectionLabel index={card.idx} tone="secondary">
                            Interactive Rig
                          </SectionLabel>
                          <div className="text-foreground">{card.icon}</div>
                        </div>
                        <Heading as="h3" size="h4">
                          {card.title}
                        </Heading>
                        <Text variant="body-sm" tone="secondary">
                          {card.desc}
                        </Text>
                      </div>
                      <div>
                        <TextLink href={card.href} variant="editorial">
                          {card.linkLabel}
                        </TextLink>
                      </div>
                    </article>
                  </InteractiveCardMotion>
                ))}
              </EditorialGrid>

              {/* Isolated Magnetic CTA Prototype + Standard Phase 08 CSS Controls (Light Surface) */}
              <div className="rounded-frame border border-border bg-surface p-6 text-foreground md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-6">
                  <div className="max-w-xl space-y-2">
                    <SectionLabel tone="primary" marker="square">
                      Isolated Prototype · Magnetic CTA (Desktop Fine-Pointer &lt;= 5px)
                    </SectionLabel>
                    <Text variant="body-sm" tone="secondary">
                      Measures stationary outer bounds while transforming inner
                      button via{" "}
                      <code className="font-mono text-caption text-foreground">
                        gsap.quickTo
                      </code>{" "}
                      clamped to 5px. Touch devices and reduced-motion users
                      receive standard monochromatic CSS transitions.
                    </Text>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <MagneticCta
                      strength={5}
                      simulateReducedMotion={effectiveReducedMotion}
                    >
                      <Button variant="primary" size="lg" arrow="right">
                        Magnetic Primary CTA
                      </Button>
                    </MagneticCta>
                    <ButtonLink href="#prototypes" variant="secondary" size="md">
                      Standard Secondary CTA
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            06. NAVIGATION TIMELINE PROTOTYPE (PHASE 10 FOUNDATION)
           ================================================================ */}
        <Section id="navigation-prototype" surface="soft" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="06" marker="bar">
                    Phase 10 Foundation
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    Isolated light-only dialog prototype testing reversible
                    play/reverse, Tab focus containment, Escape dismissal, and
                    focus return.
                  </Text>
                </div>
                <div className="space-y-3">
                  <Heading as="h2" size="h2">
                    Navigation Overlay Timeline Prototype
                  </Heading>
                </div>
              </EditorialGrid>

              <NavigationTimelinePrototype
                durationScale={durationScale}
                ease={ease}
                simulateReducedMotion={effectiveReducedMotion}
              />
            </div>
          </Container>
        </Section>

        {/* ================================================================
            07. LEVEL 03 SIGNATURE MOTION PROTOTYPES (2 CONCEPTS FOR REVIEW)
           ================================================================ */}
        <Section id="prototypes" surface="light" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="07" marker="bar">
                    Level 03 · Signature Prototypes
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    Two original WAAW-informed monochromatic signature concepts
                    for review prior to production page builds.
                  </Text>
                </div>
                <div className="space-y-3">
                  <Heading as="h2" size="h2">
                    Signature Motion Concepts
                  </Heading>
                  <Text variant="lead" tone="secondary" measure="prose">
                    Zero scroll-hijacking, zero mobile scroll-pinning, 100% SSR
                    crawlable copy, and full keyboard &amp; reduced-motion
                    alternatives.
                  </Text>
                </div>
              </EditorialGrid>

              <div className="space-y-12">
                <SignatureEcosystemPrototype
                  durationScale={durationScale}
                  ease={ease}
                  simulateReducedMotion={effectiveReducedMotion}
                />

                <SignatureMonographPrototype
                  durationScale={durationScale}
                  ease={ease}
                  simulateReducedMotion={effectiveReducedMotion}
                  markers={showMarkers}
                />
              </div>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            08. REDUCED-MOTION ALTERNATIVES SUMMARY
           ================================================================ */}
        <Section
          id="reduced-motion-summary"
          surface="soft"
          spacing="compact"
          className="border-t border-divider"
        >
          <Container size="standard">
            <EditorialGrid variant="asymmetric-4-8" gap="editorial">
              <div className="space-y-2">
                <SectionLabel index="08" marker="square" tone="primary">
                  Accessibility Guarantee
                </SectionLabel>
                <Text variant="body-sm" tone="muted">
                  Toggle &ldquo;Reduced Motion: ON&rdquo; in the top control bar
                  or enable OS reduced motion to verify immediate static parity.
                </Text>
              </div>
              <div className="space-y-3">
                <Heading as="h2" size="h3">
                  Current Effective State:{" "}
                  <HeadingEmphasis tone="secondary" weight="semibold">
                    {effectiveReducedMotion
                      ? "Reduced Motion Active (Static Parity)"
                      : "Standard Motion Active"}
                  </HeadingEmphasis>
                </Heading>
                <Text variant="body-sm" tone="secondary" measure="prose">
                  When reduced motion is enabled, SplitText never splits DOM
                  nodes, parallax is removed completely, magnetic pointer pull
                  disconnects, navigation overlays snap instantaneously, and all
                  content renders at full opacity with zero spatial travel.
                </Text>
              </div>
            </EditorialGrid>
          </Container>
        </Section>
      </main>
    </div>
  );
}
