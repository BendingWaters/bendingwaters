import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { EditorialGrid, GridItem } from "@/components/layout/editorial-grid";
import { Section } from "@/components/layout/section";
import { MediaFrame } from "@/components/media/media-frame";
import { Heading, HeadingEmphasis } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { Button, ButtonLink } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import {
  CONTRAST_MATRIX,
  FUNCTIONAL_GREYSCALE_SWATCHES,
  MONOCHROMATIC_SWATCHES,
  SEMANTIC_LIGHT_TOKENS,
  SEMANTIC_SOFT_TOKENS,
  SPACING_TOKENS,
  TYPOGRAPHY_SCALE_SPECIMENS,
} from "./_data";
import plateEditorial from "./_placeholders/plate-editorial-4x3.png";
import plateLandscape from "./_placeholders/plate-landscape-16x9.png";
import platePortrait from "./_placeholders/plate-portrait-4x5.png";
import plateSquare from "./_placeholders/plate-square-1x1.png";

export const metadata: Metadata = {
  title: "Design System Preview (Development Only) — Bending Waters Africa",
  description:
    "Internal development-only visual verification for Bending Waters Africa's light-only monochromatic design system, semantic tokens, typography scale, layout grids, and UI primitives.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

const JUMP_LINKS = [
  { href: "#colours", label: "01 Colours" },
  { href: "#typography", label: "02 Typography" },
  { href: "#editorial", label: "03 Editorial" },
  { href: "#layout", label: "04 Layout" },
  { href: "#components", label: "05 Components" },
  { href: "#media", label: "06 Media" },
  { href: "#accessibility", label: "07 Accessibility" },
] as const;

export default function DesignSystemPreviewPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-text-primary">
      {/* Accessible Skip Link Verification */}
      <a href="#ds-main" className="skip-link">
        Skip to design system specification
      </a>

      {/* Development Masthead — Light-Only White (#FFFFFF) Canvas */}
      <Section
        as="header"
        surface="light"
        spacing="spacious"
        aria-label="Design system overview"
        className="border-b border-divider"
      >
        <Container size="standard">
          <div className="flex flex-col gap-editorial">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-6">
              <SectionLabel index="00" marker="square" tone="primary">
                Development-Only Design System Preview · Light-Only Monochromatic Amendment
              </SectionLabel>
              <div className="flex flex-wrap items-center gap-4">
                <TextLink href="/" variant="nav">
                  Header Verification
                </TextLink>
                <TextLink href="/motion-playground" variant="nav">
                  Motion Playground
                </TextLink>
                <Text as="span" variant="meta" tone="muted">
                  DEC-025 · WCAG 2.2 AA
                </Text>
              </div>
            </div>

            <EditorialGrid variant="asymmetric-4-8" gap="editorial" align="end">
              <div className="space-y-4">
                <Text
                  variant="meta"
                  tone="primary"
                  className="uppercase tracking-kicker"
                >
                  WAAW Monochromatic Direction
                </Text>
                <Text variant="body-sm" tone="secondary" measure="narrow">
                  Light-only monochromatic visual identity combining WAAW
                  Design&apos;s whitespace and editorial layout discipline with
                  Bending Spoons&apos; typographic and graphic clarity across
                  Belleza, Montserrat, and Inter.
                </Text>
              </div>

              <div className="space-y-6">
                <Heading as="h1" size="hero">
                  Global Design System{" "}
                  <HeadingEmphasis tone="secondary" weight="medium">
                    &amp; Typography
                  </HeadingEmphasis>
                </Heading>
                <Text variant="lead" tone="secondary" measure="prose">
                  Verification canvas validating the 7-stop monochromatic
                  palette, semantic light-only tokens, fluid typography scales,
                  WAAW editorial grids, monochromatic status states, and WCAG
                  2.2 AA accessibility with zero orange UI accents or dark
                  sections.
                </Text>
              </div>
            </EditorialGrid>

            <nav
              aria-label="Design system sections"
              className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-divider pt-4"
            >
              {JUMP_LINKS.map((item) => (
                <TextLink key={item.href} href={item.href} variant="nav">
                  {item.label}
                </TextLink>
              ))}
            </nav>
          </div>
        </Container>
      </Section>

      <main id="ds-main" tabIndex={-1} className="focus:outline-none">
        {/* ================================================================
            01. LIGHT-ONLY MONOCHROMATIC COLOUR SYSTEM
           ================================================================ */}
        <Section id="colours" surface="light" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="01" marker="bar">
                    Monochromatic Architecture
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    Single-source Tailwind CSS v4 tokens in `app/globals.css`.
                    White leads; Black is the primary visual accent; greyscale
                    provides hierarchy and restraint.
                  </Text>
                </div>
                <div className="space-y-4">
                  <Heading as="h2" size="h2">
                    Approved Monochromatic Palette &amp; Semantic Tokens
                  </Heading>
                  <Text variant="lead" tone="secondary" measure="prose">
                    All public-facing pages remain permanently light (`only
                    light`), even when a visitor&apos;s operating system prefers
                    dark mode. Previously approved orange UI tokens (`#FF5722`)
                    and dark section contexts are retired from the interface.
                  </Text>
                </div>
              </EditorialGrid>

              {/* Foundational 7-Stop Monochromatic Swatches */}
              <div className="space-y-content">
                <Heading as="h3" size="h4">
                  Foundational Monochromatic Palette (DEC-025 · 2026-12-31)
                </Heading>
                <EditorialGrid variant="auto-fit" gap="default">
                  {MONOCHROMATIC_SWATCHES.map((swatch) => (
                    <div
                      key={swatch.token}
                      className="flex flex-col overflow-hidden rounded-frame border border-border bg-background"
                    >
                      <div
                        className={`flex h-36 flex-col justify-between p-5 ${swatch.swatchClass} ${swatch.textClass} ${swatch.borderClass ?? ""}`}
                      >
                        <span className="font-heading text-label font-semibold uppercase">
                          {swatch.hex}
                        </span>
                        <span className="font-display text-subdisplay leading-none">
                          Aa
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col gap-2 p-5">
                        <Heading as="h4" size="h5">
                          {swatch.name}
                        </Heading>
                        <Text variant="meta" tone="muted">
                          {swatch.token} · RGB({swatch.rgb})
                        </Text>
                        <Text variant="body-sm" tone="secondary">
                          {swatch.role}
                        </Text>
                      </div>
                    </div>
                  ))}
                </EditorialGrid>
              </div>

              {/* Subordinate Functional Greyscale Helpers & Retired Orange Notice */}
              <EditorialGrid variant="asymmetric-5-7" gap="editorial">
                <div className="space-y-4">
                  <Heading as="h3" size="h4">
                    Subordinate WCAG 2.2 AA Greyscale Helpers
                  </Heading>
                  <div className="space-y-3">
                    {FUNCTIONAL_GREYSCALE_SWATCHES.map((swatch) => (
                      <div
                        key={swatch.token}
                        className="flex items-start gap-4 border-t border-divider pt-4"
                      >
                        <div
                          className={`h-14 w-14 shrink-0 rounded-subtle border border-border ${swatch.swatchClass}`}
                          aria-hidden="true"
                        />
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-baseline gap-x-3">
                            <Text
                              as="span"
                              variant="body-sm"
                              tone="primary"
                              className="font-semibold"
                            >
                              {swatch.name}
                            </Text>
                            <Text as="span" variant="meta" tone="muted">
                              {swatch.hex} · {swatch.token}
                            </Text>
                          </div>
                          <Text variant="caption" tone="secondary">
                            {swatch.role}
                          </Text>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Retired Orange UI Tokens + Monochromatic Functional Status States */}
                <div className="space-y-6">
                  <div className="space-y-3 rounded-frame border border-border bg-surface p-6">
                    <SectionLabel tone="primary" marker="square">
                      Retired UI Colours — Corporate vs. Interface Distinction
                    </SectionLabel>
                    <Text variant="body-sm" tone="secondary">
                      Previously approved UI accent{" "}
                      <span className="font-semibold text-foreground line-through">
                        #FF5722
                      </span>{" "}
                      along with legacy{" "}
                      <span className="font-semibold text-foreground line-through">
                        #FF5500
                      </span>
                      ,{" "}
                      <span className="font-semibold text-foreground line-through">
                        #C85C2A
                      </span>
                      , and Tailwind&apos;s default{" "}
                      <code className="font-mono text-caption">orange-*</code>{" "}
                      ramp are retired and disabled at the theme level. Dark
                      hero and dark section surfaces (
                      <span className="line-through">#0A0A0A</span>,{" "}
                      <span className="line-through">#1A1A1A</span>) are
                      removed. Historical corporate brand records and official
                      logo files remain preserved untouched.
                    </Text>
                  </div>

                  <div className="space-y-3">
                    <Heading as="h3" size="h4">
                      Monochromatic Functional Status Indicators (Icon + Border + Copy)
                    </Heading>
                    <EditorialGrid variant="3-col" gap="compact">
                      <div className="space-y-2 rounded-subtle border border-foreground bg-background p-4">
                        <div className="flex items-center gap-2 text-success">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="h-4 w-4 shrink-0"
                          >
                            <path
                              d="M3 8.5L6.5 12L13 4.5"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="square"
                            />
                          </svg>
                          <Text
                            as="span"
                            variant="meta"
                            tone="success"
                            className="uppercase tracking-kicker"
                          >
                            Success · 21:1 AAA
                          </Text>
                        </div>
                        <Text
                          variant="body-sm"
                          tone="primary"
                          className="font-medium"
                        >
                          Enquiry received cleanly.
                        </Text>
                      </div>

                      <div className="space-y-2 rounded-subtle border border-dashed border-border-strong bg-surface p-4">
                        <div className="flex items-center gap-2 text-warning">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="h-4 w-4 shrink-0"
                          >
                            <path
                              d="M8 2.5L14 13.5H2L8 2.5Z"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinejoin="miter"
                            />
                            <path
                              d="M8 6.5V9.5M8 11.25V11.5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="square"
                            />
                          </svg>
                          <Text
                            as="span"
                            variant="meta"
                            tone="warning"
                            className="uppercase tracking-kicker"
                          >
                            Warning · 16.44:1 AAA
                          </Text>
                        </div>
                        <Text
                          variant="body-sm"
                          tone="primary"
                          className="font-medium"
                        >
                          Confirmation pending review.
                        </Text>
                      </div>

                      <div className="space-y-2 rounded-subtle border-2 border-foreground bg-background p-4">
                        <div className="flex items-center gap-2 text-error">
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 16 16"
                            fill="none"
                            className="h-4 w-4 shrink-0"
                          >
                            <circle
                              cx="8"
                              cy="8"
                              r="6"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M8 4.75V8.5M8 10.75V11"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="square"
                            />
                          </svg>
                          <Text
                            as="span"
                            variant="meta"
                            tone="error"
                            className="uppercase tracking-kicker"
                          >
                            Error · 21:1 AAA
                          </Text>
                        </div>
                        <Text
                          variant="body-sm"
                          tone="primary"
                          className="font-medium"
                        >
                          Required field missing.
                        </Text>
                      </div>
                    </EditorialGrid>
                  </div>
                </div>
              </EditorialGrid>

              {/* Side-by-side Light (#FFFFFF) vs Soft (#F5F5F5) Semantic Token Tables */}
              <EditorialGrid variant="2-col" gap="default">
                <div
                  data-surface="light"
                  className="rounded-frame border border-border bg-background p-6 text-foreground"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-divider pb-3">
                    <Heading as="h3" size="h5">
                      Primary White Canvas (`data-surface=&quot;light&quot;`)
                    </Heading>
                    <Text as="span" variant="meta" tone="muted">
                      #FFFFFF
                    </Text>
                  </div>
                  <dl className="divide-y divide-divider">
                    {SEMANTIC_LIGHT_TOKENS.map((item) => (
                      <div
                        key={item.token}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5"
                      >
                        <dt className="flex items-center gap-2.5 font-mono text-caption text-foreground">
                          <span
                            aria-hidden="true"
                            className="inline-block h-3.5 w-3.5 rounded-xs border border-border-strong"
                            style={{
                              backgroundColor: item.value.split(" / ")[0],
                            }}
                          />
                          {item.token}
                        </dt>
                        <dd className="text-caption text-text-muted">
                          {item.value} · {item.usage}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div
                  data-surface="soft"
                  className="rounded-frame border border-border bg-background p-6 text-foreground"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-divider pb-3">
                    <Heading as="h3" size="h5">
                      Off-White Surface (`data-surface=&quot;soft&quot;`)
                    </Heading>
                    <Text as="span" variant="meta" tone="muted">
                      #F5F5F5
                    </Text>
                  </div>
                  <dl className="divide-y divide-divider">
                    {SEMANTIC_SOFT_TOKENS.map((item) => (
                      <div
                        key={item.token}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5"
                      >
                        <dt className="flex items-center gap-2.5 font-mono text-caption text-foreground">
                          <span
                            aria-hidden="true"
                            className="inline-block h-3.5 w-3.5 rounded-xs border border-border-strong"
                            style={{
                              backgroundColor: item.value.split(" / ")[0],
                            }}
                          />
                          {item.token}
                        </dt>
                        <dd className="text-caption text-text-muted">
                          {item.value} · {item.usage}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </EditorialGrid>

              {/* WCAG 2.2 AA Monochromatic Contrast Verification Matrix */}
              <div className="space-y-content">
                <Heading as="h3" size="h4">
                  Verified WCAG 2.2 AA Monochromatic Contrast Matrix
                </Heading>
                <EditorialGrid variant="2-col" gap="compact">
                  {CONTRAST_MATRIX.map((pair) => (
                    <div
                      key={pair.label}
                      className="flex flex-col justify-between gap-3 rounded-frame border border-border bg-background p-4"
                    >
                      <div
                        className={`flex items-center justify-between gap-4 rounded-subtle px-4 py-3 ${pair.sampleBgClass} ${pair.sampleTextClass}`}
                      >
                        <span className="font-body text-body-sm font-semibold">
                          {pair.label}
                        </span>
                        <span className="shrink-0 font-heading text-label font-semibold uppercase tabular-nums">
                          {pair.ratio} · {pair.grade}
                        </span>
                      </div>
                      <Text variant="caption" tone="secondary">
                        <strong className="text-foreground">
                          {pair.foregroundHex} on {pair.backgroundHex}:
                        </strong>{" "}
                        {pair.allowedUsage}
                      </Text>
                    </div>
                  ))}
                </EditorialGrid>
              </div>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            02. TYPOGRAPHY SYSTEM & FLUID SCALE (BENDING SPOONS TREATMENT)
           ================================================================ */}
        <Section id="typography" surface="soft" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="02" marker="bar">
                    Typography System
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    Bending Spoons typographic contrast in Belleza, Montserrat,
                    and Inter — driven by scale, weight, alignment, and
                    whitespace rather than colour accents.
                  </Text>
                </div>
                <div className="space-y-4">
                  <Heading as="h2" size="h2">
                    Three Disciplined Font Roles. Zero Faux Bold.
                  </Heading>
                  <Text variant="lead" tone="secondary" measure="prose">
                    Belleza commands display scale strictly at Regular 400 in
                    Pure Black (#000000). Montserrat anchors secondary headings,
                    uppercase labels, and inline emphasis. Inter delivers calm
                    legibility in Near Black (#171717) and Dark Grey (#525252).
                  </Text>
                </div>
              </EditorialGrid>

              {/* Font Family Role Specimens */}
              <EditorialGrid variant="3-col" gap="default">
                <div className="flex flex-col justify-between gap-6 rounded-frame border border-border bg-surface p-6">
                  <div className="space-y-2">
                    <SectionLabel tone="muted">
                      --font-display · font-display
                    </SectionLabel>
                    <p className="font-display text-h1 leading-none text-foreground">
                      Belleza
                    </p>
                  </div>
                  <div className="space-y-2 border-t border-divider pt-4">
                    <Text
                      variant="body-sm"
                      tone="primary"
                      className="font-semibold"
                    >
                      Weight 400 Regular Only (font-synthesis-weight: none)
                    </Text>
                    <Text variant="caption" tone="secondary">
                      Hero headlines, display statements, H1/H2, editorial
                      chapter titles, and proper business-unit names. Never
                      synthesised bold.
                    </Text>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 rounded-frame border border-border bg-surface p-6">
                  <div className="space-y-2">
                    <SectionLabel tone="muted">
                      --font-heading · font-heading
                    </SectionLabel>
                    <p className="font-heading text-h2 font-semibold leading-none tracking-tight text-foreground">
                      Montserrat
                    </p>
                  </div>
                  <div className="space-y-2 border-t border-divider pt-4">
                    <Text
                      variant="body-sm"
                      tone="primary"
                      className="font-semibold"
                    >
                      Variable Font (500 Medium, 600 SemiBold, 700 Bold)
                    </Text>
                    <Text variant="caption" tone="secondary">
                      Secondary headings (H3–H6), tracked uppercase kickers,
                      tabular numerals (01–06), and optically calibrated inline
                      emphasis.
                    </Text>
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-6 rounded-frame border border-border bg-surface p-6">
                  <div className="space-y-2">
                    <SectionLabel tone="muted">
                      --font-body · font-body
                    </SectionLabel>
                    <p className="font-body text-h2 font-normal leading-none tracking-tight text-foreground">
                      Inter
                    </p>
                  </div>
                  <div className="space-y-2 border-t border-divider pt-4">
                    <Text
                      variant="body-sm"
                      tone="primary"
                      className="font-semibold"
                    >
                      Variable Font (400 Regular, 500 Medium, 600 SemiBold)
                    </Text>
                    <Text variant="caption" tone="secondary">
                      Default document body, long-form Insights reading prose,
                      navigation, buttons, form controls, captions, and
                      metadata.
                    </Text>
                  </div>
                </div>
              </EditorialGrid>

              {/* Fluid Heading Scale Ladder */}
              <div className="rounded-frame border border-border bg-surface p-6 md:p-10">
                <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-divider pb-4">
                  <Heading as="h3" size="h4">
                    Responsive Fluid Typography Scale (rem-inclusive clamp)
                  </Heading>
                  <Text as="span" variant="meta" tone="muted">
                    Scales smoothly from 360px mobile to 1920px desktop &amp; 200% zoom
                  </Text>
                </div>

                <div className="divide-y divide-divider">
                  {TYPOGRAPHY_SCALE_SPECIMENS.map((item) => (
                    <div
                      key={item.role}
                      className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-baseline"
                    >
                      <div className="space-y-1">
                        <Text
                          variant="body-sm"
                          tone="primary"
                          className="font-semibold"
                        >
                          {item.role}
                        </Text>
                        <Text variant="meta" tone="secondary">
                          {item.fontLabel} · {item.range}
                        </Text>
                        <p className="break-all font-mono text-[11px] text-text-muted">
                          {item.formula}
                        </p>
                      </div>
                      <Heading as="p" size={item.size} balance={false}>
                        {item.sample}
                      </Heading>
                    </div>
                  ))}
                </div>

                {/* Supporting Body & Utility Typography Tiers */}
                <Divider tone="strong" className="my-8" />
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="space-y-5">
                    <div className="space-y-1">
                      <Text variant="meta" tone="muted">
                        Lead Paragraph · Inter 400 · 18px -&gt; 24px
                      </Text>
                      <Text variant="lead" tone="primary" measure="narrow">
                        Sample lead paragraph setting clear executive framing
                        before detailed narrative or architectural proof.
                      </Text>
                    </div>
                    <div className="space-y-1">
                      <Text variant="meta" tone="muted">
                        Large Body · Inter 400 · 17px -&gt; 20px
                      </Text>
                      <Text variant="body-lg" tone="secondary" measure="prose">
                        Sample large body copy tailored for prominent case-study
                        introductions and methodology thesis explanations.
                      </Text>
                    </div>
                    <div className="space-y-1">
                      <Text variant="meta" tone="muted">
                        Standard Body · Inter 400 · 16px -&gt; 18px
                      </Text>
                      <Text variant="body" tone="primary" measure="prose">
                        Sample standard body text rendered in Near Black
                        (#171717) for calm reading clarity across mobile and
                        desktop screens without visual fatigue.
                      </Text>
                    </div>
                  </div>

                  <div className="space-y-5">
                    <div className="space-y-1">
                      <Text variant="meta" tone="muted">
                        Small Body · Inter 400 · 14px -&gt; 15px
                      </Text>
                      <Text variant="body-sm" tone="secondary" measure="prose">
                        Sample small body copy rendered in Dark Grey (#525252)
                        for descriptors, tables, and supporting annotations.
                      </Text>
                    </div>
                    <div className="space-y-1">
                      <Text variant="meta" tone="muted">
                        Caption · Inter 400 · 13px
                      </Text>
                      <Text variant="caption" tone="muted">
                        Sample figure caption in accessible muted grey (#666666)
                        describing architectural framing or verified context.
                      </Text>
                    </div>
                    <div className="space-y-1">
                      <Text variant="meta" tone="muted">
                        Metadata · Inter 500 · 12px · Tabular Numerals
                      </Text>
                      <Text variant="meta" tone="muted">
                        SAMPLE METADATA · 08 MIN READ · UPDATED DEC 2026
                      </Text>
                    </div>
                    <div className="space-y-1">
                      <Text variant="meta" tone="muted">
                        Section Label · Montserrat 600 · 12px · +0.14em
                      </Text>
                      <div>
                        <SectionLabel index="03" marker="bar">
                          Sample Section Label &amp; Index
                        </SectionLabel>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </Section>

        {/* Mixed-Font & Editorial Composition Showcase inside Light Framed Tonal Inset Panel */}
        <Section
          surface="soft"
          inset
          spacing="default"
          className="my-section-compact border border-border"
        >
          <Container size="standard">
            <div className="space-y-editorial">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-divider pb-6">
                <SectionLabel index="02B" marker="square" tone="primary">
                  Typographic Composition · Framed Off-White Inset Panel
                </SectionLabel>
                <Text as="span" variant="meta" tone="muted">
                  WAAW Framed Panel (`surface=&quot;soft&quot; inset`) + Bending Spoons Type Contrast
                </Text>
              </div>

              <EditorialGrid variant="asymmetric-5-7" gap="editorial">
                <div className="space-y-4">
                  <Text
                    variant="meta"
                    tone="primary"
                    className="uppercase tracking-kicker"
                  >
                    Single-Element Mixed-Font Discipline
                  </Text>
                  <Text variant="body-sm" tone="secondary" measure="narrow">
                    Mixed-font headlines remain one semantic heading element.
                    Hierarchy is achieved purely through Belleza/Montserrat
                    contrast, weight, scale, and whitespace — zero coloured
                    emphasis accents.
                  </Text>
                </div>

                <div className="space-y-10">
                  <div className="space-y-3">
                    <Text variant="meta" tone="muted">
                      Example A — Pure Belleza Display Statement
                    </Text>
                    <Heading as="h3" size="statement">
                      Sample editorial statement composed solely in Belleza.
                    </Heading>
                  </div>

                  <Divider accent="start" />

                  <div className="space-y-3">
                    <Text variant="meta" tone="muted">
                      Example B — Single Heading with Inline Montserrat Emphasis
                    </Text>
                    <Heading as="h3" size="h1">
                      Building strategic growth{" "}
                      <HeadingEmphasis weight="semibold" tone="primary">
                        infrastructure
                      </HeadingEmphasis>{" "}
                      with editorial clarity.
                    </Heading>
                  </div>

                  <Divider />

                  <div className="space-y-3">
                    <Text variant="meta" tone="muted">
                      Example C — Proper Unit Title (Belleza) + Role Subtitle (Montserrat)
                    </Text>
                    <SectionLabel index="03" tone="secondary">
                      Sample Ecosystem Unit Format
                    </SectionLabel>
                    <Heading as="h3" size="subdisplay" font="display">
                      Sample Capability Unit
                    </Heading>
                    <Heading as="p" size="h4" font="heading" tone="secondary">
                      Supporting structural subtitle set in Montserrat SemiBold.
                    </Heading>
                    <Text variant="body" tone="secondary" measure="prose">
                      Sample explanatory paragraph in Inter ensuring strong
                      monochromatic contrast (7.17:1+ on Off White) and
                      effortless scannability below the display pairing.
                    </Text>
                  </div>
                </div>
              </EditorialGrid>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            03. EDITORIAL READING SYSTEM (FUTURE INSIGHTS & BLOG PROSE)
           ================================================================ */}
        <Section id="editorial" surface="light" spacing="default">
          <Container size="standard">
            <EditorialGrid variant="asymmetric-4-8" gap="editorial">
              <div className="space-y-4">
                <SectionLabel index="03" marker="bar">
                  Editorial Reading System
                </SectionLabel>
                <Heading as="h2" size="h3">
                  Long-Form Article Foundations
                </Heading>
                <Text variant="body-sm" tone="secondary" measure="narrow">
                  Defined via `.editorial-prose` for future `/blog/[slug]`
                  articles: 66ch comfortable reading measure, Inter 17px–18px
                  Near Black prose at 1.72 leading, Belleza H2 chapters,
                  Montserrat H3 subheads, and crisp underlined black links.
                </Text>
                <Divider />
                <div className="space-y-1">
                  <Text variant="meta" tone="primary">
                    SAMPLE ARTICLE METADATA
                  </Text>
                  <Text variant="caption" tone="muted">
                    Development Sample · 6 min read · Measure 66ch
                  </Text>
                </div>
              </div>

              <div>
                <article className="editorial-prose">
                  <p>
                    <strong>Sample Editorial Copy:</strong> Long-form insights
                    require calm visual rhythm rather than decorative clutter.
                    Setting standard reading prose in <strong>Inter</strong> at
                    a fluid 17px–18px scale with generous 1.72 line height
                    allows senior buyers and property developers to read complex
                    strategy guides comfortably across desktop and mobile
                    viewports.
                  </p>

                  <h2>Belleza Section Headings Anchor Long-Form Depth</h2>

                  <p>
                    Inline hyperlinks are never distinguished by colour alone;
                    they pair high-contrast{" "}
                    <a href="#colours">Pure Black typography (#000000)</a> with
                    a crisp 1.5px underline so readers immediately spot internal
                    bridges to pillar pages and related guides at 21:1 WCAG AAA
                    contrast.
                  </p>

                  <h3>Montserrat Subheadings Structure Practical Takeaways</h3>

                  <ul>
                    <li>
                      Comfortable measure capped around 66 characters to prevent
                      eye-tracking fatigue on 1440px and 1920px monitors.
                    </li>
                    <li>
                      Clean Pure Black list markers provide quiet editorial
                      structure without icon clutter or coloured accents.
                    </li>
                    <li>
                      Zero scroll-triggered animations inside article prose so
                      reading comfort stays uninterrupted.
                    </li>
                  </ul>

                  <blockquote>
                    Typography is the architectural backbone of executive
                    credibility—scale, contrast, and whitespace do the work
                    before a single ornament appears.
                    <cite>Sample Editorial Pull-Quote Specification</cite>
                  </blockquote>

                  <div className="editorial-table-wrap">
                    <table>
                      <caption>Sample Editorial Specification Table</caption>
                      <thead>
                        <tr>
                          <th scope="col">Element</th>
                          <th scope="col">Font Family</th>
                          <th scope="col">Line Height</th>
                          <th scope="col">Target Measure</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Article H2</td>
                          <td>Belleza 400</td>
                          <td>1.16</td>
                          <td>Balanced wrap</td>
                        </tr>
                        <tr>
                          <td>Article H3</td>
                          <td>Montserrat 600</td>
                          <td>1.30</td>
                          <td>Balanced wrap</td>
                        </tr>
                        <tr>
                          <td>Body Prose</td>
                          <td>Inter 400</td>
                          <td>1.72</td>
                          <td>60ch–70ch (66ch default)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p>
                    Technical notes use restrained inline{" "}
                    <code>clamp(1.0625rem, 1.02rem + 0.16vw, 1.125rem)</code>{" "}
                    snippets and bordered code blocks when documenting digital
                    infrastructure or SEO standards:
                  </p>

                  <pre>
                    <code>{`// Sample semantic container & prose pairing\n<Container size="narrow">\n  <article className="editorial-prose">{content}</article>\n</Container>`}</code>
                  </pre>
                </article>
              </div>
            </EditorialGrid>
          </Container>
        </Section>

        {/* ================================================================
            04. SPACING, CONTAINERS & WAAW EDITORIAL GRIDS
           ================================================================ */}
        <Section id="layout" surface="soft" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="04" marker="bar">
                    Spacing &amp; Layout System
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    WAAW Design layout philosophy: generous section whitespace,
                    fluid gutters, asymmetric splits, and tight curated media
                    gaps.
                  </Text>
                </div>
                <div className="space-y-4">
                  <Heading as="h2" size="h2">
                    Containers, Fluid Gutters &amp; Editorial Grids
                  </Heading>
                  <Text variant="lead" tone="secondary" measure="prose">
                    Every layout primitive builds directly on native CSS Grid
                    and Flexbox with zero horizontal overflow down to 360px.
                  </Text>
                </div>
              </EditorialGrid>

              {/* Semantic Spacing Scale Visualiser */}
              <div className="space-y-6 rounded-frame border border-border bg-surface p-6 md:p-8">
                <Heading as="h3" size="h4">
                  Semantic Fluid Spacing Tokens
                </Heading>
                <div className="divide-y divide-divider">
                  {SPACING_TOKENS.map((item) => (
                    <div
                      key={item.token}
                      className="grid grid-cols-1 gap-3 py-3.5 md:grid-cols-[15rem_9rem_minmax(0,1fr)] md:items-center"
                    >
                      <div className="space-y-0.5">
                        <p className="font-mono text-caption text-foreground">
                          {item.token}
                        </p>
                        <p className="font-mono text-[11px] text-text-muted">
                          {item.utility}
                        </p>
                      </div>
                      <Text variant="meta" tone="muted">
                        {item.range}
                      </Text>
                      <div className="flex items-center gap-4">
                        <div
                          aria-hidden="true"
                          className={`h-3 shrink-0 rounded-xs bg-foreground ${item.widthClass}`}
                        />
                        <Text variant="caption" tone="secondary">
                          {item.role}
                        </Text>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>

          {/* Container Width Comparison */}
          <div className="mt-editorial space-y-4">
            <Container size="wide">
              <div className="rounded-subtle border border-border-strong bg-surface p-4">
                <Text variant="meta" tone="primary">
                  WIDE CONTAINER · max-w-wide (1536px / 96rem) + px-gutter
                </Text>
              </div>
            </Container>
            <Container size="standard">
              <div className="rounded-subtle border border-border-strong bg-surface p-4">
                <Text variant="meta" tone="primary">
                  STANDARD CONTAINER · max-w-page (1320px / 82.5rem) + px-gutter
                </Text>
              </div>
            </Container>
            <Container size="narrow">
              <div className="rounded-subtle border border-border-strong bg-surface p-4">
                <Text variant="meta" tone="primary">
                  NARROW READING CONTAINER · max-w-narrow (768px / 48rem) + px-gutter
                </Text>
              </div>
            </Container>
            <Container size="full">
              <div className="rounded-subtle border border-dashed border-border-strong bg-surface p-4">
                <Text variant="meta" tone="primary">
                  FULL CONTAINER · 100% width with fluid px-gutter (16px -&gt; 80px)
                </Text>
              </div>
            </Container>
            <Container size="bleed">
              <div className="border-y border-border-strong bg-surface-muted px-gutter py-4 text-foreground">
                <Text variant="meta" tone="primary">
                  BLEED CONTAINER · Edge-to-edge full-bleed band (zero outer gutter)
                </Text>
              </div>
            </Container>
          </div>

          {/* Editorial Grid Compositions */}
          <Container size="standard" className="mt-editorial space-y-10">
            <div className="space-y-3">
              <Heading as="h3" size="h4">
                12-Column Responsive Grid (4 Mobile · 8 Tablet · 12 Desktop) with Offset
              </Heading>
              <EditorialGrid variant="12" gap="compact">
                <GridItem span={4} mdSpan={8} lgSpan={4}>
                  <div className="rounded-subtle border border-border bg-surface p-5">
                    <Text variant="meta" tone="primary">
                      4 COLS (1-4)
                    </Text>
                    <Text variant="body-sm" tone="secondary" className="mt-1">
                      Sticky anchor rail or editorial index column.
                    </Text>
                  </div>
                </GridItem>
                <GridItem span={4} mdSpan={8} lgSpan={7} lgStart={6}>
                  <div className="rounded-subtle border border-border bg-surface p-5">
                    <Text variant="meta" tone="primary">
                      7 COLS OFFSET AT TRACK 6 (6-12)
                    </Text>
                    <Text variant="body-sm" tone="secondary" className="mt-1">
                      Intentional 1-column whitespace pause before wide narrative
                      or media frame.
                    </Text>
                  </div>
                </GridItem>
              </EditorialGrid>
            </div>

            <div className="space-y-3">
              <Heading as="h3" size="h4">
                WAAW Index-Anchored Split (`56px / 5fr / 9fr`)
              </Heading>
              <div className="border-y border-divider py-6">
                <EditorialGrid
                  variant="index-split"
                  gap="default"
                  align="baseline"
                >
                  <Text
                    variant="meta"
                    tone="primary"
                    className="font-heading font-semibold"
                  >
                    01
                  </Text>
                  <Heading as="h4" size="h4">
                    Sample Capability Discipline
                  </Heading>
                  <Text variant="body" tone="secondary" measure="prose">
                    Replaces repetitive boxed card walls with crisp numbered
                    hairline ledgers—delivering executive scannability across
                    Services, Ecosystem, and Real Estate chapters.
                  </Text>
                </EditorialGrid>
              </div>
            </div>

            <div className="space-y-3">
              <Heading as="h3" size="h4">
                Asymmetric Editorial Spread (`1.3fr : 1fr`) &amp; Three-Column Grid
              </Heading>
              <EditorialGrid variant="asymmetric-13-10" gap="default">
                <div className="rounded-frame border border-foreground bg-surface p-6">
                  <Text variant="meta" tone="primary">
                    1.3FR LEAD SPREAD
                  </Text>
                  <Heading
                    as="p"
                    size="h3"
                    font="display"
                    className="mt-2"
                  >
                    Featured Monograph or Editorial Lead Story
                  </Heading>
                </div>
                <div className="rounded-frame border border-border bg-surface p-6">
                  <Text variant="meta" tone="muted">
                    1FR SUPPORTING COLUMN
                  </Text>
                  <Heading as="p" size="h4" className="mt-2">
                    Paired Secondary Narrative or Proof Block
                  </Heading>
                </div>
              </EditorialGrid>

              <EditorialGrid variant="3-col" gap="default">
                {["01 Foundation", "02 Process", "03 Flight"].map((stage) => (
                  <div
                    key={stage}
                    className="space-y-2 border-t border-border-strong pt-4"
                  >
                    <SectionLabel tone="primary">{stage}</SectionLabel>
                    <Text variant="body-sm" tone="secondary">
                      Sample three-column editorial pacing collapsing cleanly to
                      two columns on tablet and single column on mobile.
                    </Text>
                  </div>
                ))}
              </EditorialGrid>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            05. REUSABLE UI PRIMITIVES (BUTTONS, LINKS, GRAPHIC LANGUAGE)
           ================================================================ */}
        <Section id="components" surface="light" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="05" marker="bar">
                    Interactive &amp; Graphic Primitives
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    Minimal, accessible controls using native buttons for
                    actions and Next.js links for navigation.
                  </Text>
                </div>
                <div className="space-y-4">
                  <Heading as="h2" size="h2">
                    Buttons, Links, Dividers &amp; Graphic Rules
                  </Heading>
                  <Text variant="lead" tone="secondary" measure="prose">
                    Every interactive primitive maintains a minimum 44px touch
                    target, crisp 4px architectural corners, high-contrast Pure
                    Black / Pure White treatments, and accessible focus rings.
                  </Text>
                </div>
              </EditorialGrid>

              {/* White vs Off-White Surface Interactive Component Showcase */}
              <EditorialGrid variant="2-col" gap="default">
                {/* Primary White Surface Panel */}
                <div
                  data-surface="light"
                  className="space-y-8 rounded-frame border border-border bg-background p-6 text-foreground md:p-8"
                >
                  <div className="flex items-center justify-between border-b border-divider pb-4">
                    <SectionLabel tone="primary">
                      White Canvas Controls (#FFFFFF)
                    </SectionLabel>
                    <Text as="span" variant="meta" tone="muted">
                      Focus: #000000 (21:1)
                    </Text>
                  </div>

                  <div className="space-y-4">
                    <Text variant="meta" tone="muted">
                      Button Variants (Native &lt;button&gt; &amp; &lt;ButtonLink&gt;)
                    </Text>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="primary" arrow="right">
                        Primary Action
                      </Button>
                      <Button variant="secondary" arrow="right">
                        Secondary Action
                      </Button>
                      <Button variant="outline">Outline Action</Button>
                      <ButtonLink
                        href="#media"
                        variant="editorial"
                        arrow="right"
                      >
                        Editorial Link Action
                      </ButtonLink>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Text variant="meta" tone="muted">
                      Sizes (sm 44px · md 48px · lg 56px) &amp; States
                    </Text>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="primary" size="sm">
                        Small
                      </Button>
                      <Button variant="primary" size="md">
                        Medium
                      </Button>
                      <Button variant="primary" size="lg" arrow="right">
                        Large CTA
                      </Button>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="primary" disabled>
                        Disabled Primary
                      </Button>
                      <Button variant="secondary" disabled>
                        Disabled Secondary
                      </Button>
                      <Button variant="outline" loading>
                        Submitting…
                      </Button>
                    </div>
                  </div>

                  <Divider />

                  <div className="space-y-4">
                    <Text variant="meta" tone="muted">
                      Link System (White Surface)
                    </Text>
                    <Text variant="body-sm" tone="secondary">
                      Inline links stay clearly{" "}
                      <TextLink href="#colours" variant="inline">
                        underlined at 21:1 AAA
                      </TextLink>{" "}
                      inside body paragraphs.
                    </Text>
                    <div className="flex flex-wrap items-center gap-6">
                      <TextLink href="#typography" variant="editorial">
                        Editorial link
                      </TextLink>
                      <TextLink href="#layout" variant="nav" active>
                        Active nav link
                      </TextLink>
                      <TextLink
                        href="https://bendingwaters.africa/"
                        variant="cta"
                        external
                      >
                        External reference
                      </TextLink>
                    </div>
                  </div>
                </div>

                {/* Supporting Off-White Surface Panel */}
                <div
                  data-surface="soft"
                  className="space-y-8 rounded-frame border border-border bg-background p-6 text-foreground md:p-8"
                >
                  <div className="flex items-center justify-between border-b border-divider pb-4">
                    <SectionLabel tone="primary">
                      Off-White Surface Controls (#F5F5F5)
                    </SectionLabel>
                    <Text as="span" variant="meta" tone="muted">
                      Focus: #000000 (19.26:1)
                    </Text>
                  </div>

                  <div className="space-y-4">
                    <Text variant="meta" tone="muted">
                      Same Components — Consistent Light Monochromatic Contrast
                    </Text>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="primary" arrow="right">
                        Primary Action
                      </Button>
                      <Button variant="secondary" arrow="right">
                        Secondary Action
                      </Button>
                      <Button variant="outline">Outline Action</Button>
                      <ButtonLink
                        href="#media"
                        variant="editorial"
                        arrow="right"
                      >
                        Editorial Link Action
                      </ButtonLink>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Text variant="meta" tone="muted">
                      Sizes (sm 44px · md 48px · lg 56px) &amp; States
                    </Text>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="secondary" size="sm">
                        Small
                      </Button>
                      <Button variant="secondary" size="md">
                        Medium
                      </Button>
                      <Button variant="secondary" size="lg" arrow="right">
                        Large Secondary
                      </Button>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <Button variant="primary" disabled>
                        Disabled Primary
                      </Button>
                      <Button variant="outline" loading>
                        Loading…
                      </Button>
                    </div>
                  </div>

                  <Divider />

                  <div className="space-y-4">
                    <Text variant="meta" tone="muted">
                      Link System (Off-White Surface)
                    </Text>
                    <Text variant="body-sm" tone="secondary">
                      Inline links retain crisp{" "}
                      <TextLink href="#colours" variant="inline">
                        Pure Black contrast (19.26:1 AAA)
                      </TextLink>{" "}
                      on supporting surfaces.
                    </Text>
                    <div className="flex flex-wrap items-center gap-6">
                      <TextLink href="#typography" variant="editorial">
                        Editorial link
                      </TextLink>
                      <TextLink href="#layout" variant="nav" active>
                        Active nav link
                      </TextLink>
                      <TextLink
                        href="https://bendingwaters.africa/"
                        variant="cta"
                        external
                      >
                        External reference
                      </TextLink>
                    </div>
                  </div>
                </div>
              </EditorialGrid>

              {/* Graphic Language Foundations: Rules, Labels & Restrained Radii */}
              <EditorialGrid variant="2-col" gap="editorial">
                <div className="space-y-5">
                  <Heading as="h3" size="h4">
                    Dividers, Editorial Rules &amp; Section Labels
                  </Heading>
                  <div className="space-y-5 rounded-frame border border-border p-6">
                    <div className="space-y-2">
                      <Text variant="meta" tone="muted">
                        Hairline Subtle (`#E5E5E5`)
                      </Text>
                      <Divider tone="subtle" />
                    </div>
                    <div className="space-y-2">
                      <Text variant="meta" tone="muted">
                        Control Strong (`#737373`)
                      </Text>
                      <Divider tone="strong" />
                    </div>
                    <div className="space-y-2">
                      <Text variant="meta" tone="muted">
                        Pure Black Architectural Anchor (`accent=&quot;start&quot;`)
                      </Text>
                      <Divider accent="start" />
                    </div>
                    <div className="space-y-2">
                      <Text variant="meta" tone="muted">
                        Section Labels &amp; Coordinates
                      </Text>
                      <div className="flex flex-wrap items-center gap-5 pt-1">
                        <SectionLabel index="01" marker="bar">
                          Bar Marker
                        </SectionLabel>
                        <SectionLabel index="02" marker="square">
                          Square Marker
                        </SectionLabel>
                        <SectionLabel tone="muted">Muted Label</SectionLabel>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <Heading as="h3" size="h4">
                    Restrained Geometric Border Radii
                  </Heading>
                  <EditorialGrid variant="2-col" gap="compact">
                    {[
                      {
                        label: "None · 0px",
                        cls: "rounded-none",
                        desc: "Tight monograph galleries",
                      },
                      {
                        label: "Subtle · 4px",
                        cls: "rounded-subtle",
                        desc: "Buttons, inputs & badges",
                      },
                      {
                        label: "Frame · 8px",
                        cls: "rounded-frame",
                        desc: "Editorial media frames",
                      },
                      {
                        label: "Panel · 20px",
                        cls: "rounded-panel",
                        desc: "WAAW framed tonal inset panels",
                      },
                    ].map((r) => (
                      <div
                        key={r.label}
                        className={`border border-border-strong bg-surface p-5 ${r.cls}`}
                      >
                        <Text
                          variant="body-sm"
                          tone="primary"
                          className="font-semibold"
                        >
                          {r.label}
                        </Text>
                        <Text variant="caption" tone="muted" className="mt-1">
                          {r.desc}
                        </Text>
                      </div>
                    ))}
                  </EditorialGrid>
                </div>
              </EditorialGrid>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            06. MEDIA PRESENTATION FOUNDATIONS
           ================================================================ */}
        <Section id="media" surface="soft" spacing="default">
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="06" marker="bar">
                    Media Presentation
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    Monochromatic development placeholder plates exercising
                    Next.js Image fill, aspect ratios, light studio mats, and
                    selective non-destructive `tone=&quot;monochrome&quot;`.
                  </Text>
                </div>
                <div className="space-y-4">
                  <Heading as="h2" size="h2">
                    Disciplined Framing, Aspect Ratios &amp; Selective Tone
                  </Heading>
                  <Text variant="lead" tone="secondary" measure="prose">
                    Standardised across 16:9, 4:3, 4:5, and 1:1 frames with
                    light Off-White and Muted Grey studio mats. Authentic logos,
                    portfolio evidence, and colour-dependent photography stay
                    natural by default (`tone=&quot;natural&quot;`).
                  </Text>
                </div>
              </EditorialGrid>

              {/* 16:9 Video Poster & 4:3 Studio Mat */}
              <EditorialGrid variant="asymmetric-13-10" gap="default">
                <MediaFrame
                  src={plateLandscape}
                  alt="Development placeholder plate illustrating a 16:9 monochromatic architectural frame with a static video poster bar"
                  aspectRatio="16/9"
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  videoPoster={{ label: "Sample Video Poster", duration: "01:15" }}
                  caption={
                    <>
                      <span>16:9 Landscape · Light Video Poster Mode (0 video bytes)</span>
                      <span className="tabular-nums">DEV PLACEHOLDER</span>
                    </>
                  }
                />

                <MediaFrame
                  src={plateEditorial}
                  alt="Development placeholder plate illustrating a 4:3 case study frame seated on a light muted studio mat"
                  aspectRatio="4/3"
                  surfaceMat="muted"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  caption={
                    <>
                      <span>4:3 Case Study · Muted Studio Mat (`#EBEBEB`)</span>
                      <span className="tabular-nums">DEV PLACEHOLDER</span>
                    </>
                  }
                />
              </EditorialGrid>

              {/* Tight 6px-8px WAAW Monograph Gallery Strip */}
              <div className="space-y-3">
                <Text
                  variant="meta"
                  tone="primary"
                  className="uppercase tracking-kicker"
                >
                  Tight Gallery Gutter (`gap-media`: 6px–8px) · Sharp Monograph Radii (`radius=&quot;none&quot;`)
                </Text>
                <EditorialGrid variant="3-col" gap="media">
                  <MediaFrame
                    src={platePortrait}
                    alt="Development placeholder plate demonstrating a 4:5 portrait frame"
                    aspectRatio="4/5"
                    radius="none"
                    tone="monochrome"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    caption="4:5 Portrait · Opt-In Non-Destructive Monochrome"
                  />
                  <MediaFrame
                    src={plateSquare}
                    alt="Development placeholder plate demonstrating a 1:1 square frame"
                    aspectRatio="1/1"
                    radius="none"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    caption="1:1 Square Frame · Default Natural Tone"
                  />
                  <MediaFrame
                    src={plateEditorial}
                    alt="Development placeholder plate demonstrating a 4:3 landscape frame on an Off White studio mat"
                    aspectRatio="4/3"
                    radius="none"
                    surfaceMat="soft"
                    objectPosition="top"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    caption="4:3 Soft Mat · objectPosition='top'"
                  />
                </EditorialGrid>
              </div>
            </div>
          </Container>
        </Section>

        {/* ================================================================
            07. ACCESSIBILITY & MOTION-READINESS FOUNDATIONS
           ================================================================ */}
        <Section
          id="accessibility"
          surface="light"
          spacing="default"
          className="border-t border-divider"
        >
          <Container size="standard">
            <div className="space-y-editorial">
              <EditorialGrid variant="asymmetric-4-8" gap="editorial">
                <div className="space-y-3">
                  <SectionLabel index="07" marker="bar">
                    Accessibility &amp; Motion Readiness
                  </SectionLabel>
                  <Text variant="body-sm" tone="muted" measure="narrow">
                    WCAG 2.2 AA baseline verified across monochromatic contrast,
                    keyboard focus, reduced-motion preferences, 200% zoom, and
                    OS dark-mode resistance (`color-scheme: only light`).
                  </Text>
                </div>
                <div className="space-y-4">
                  <Heading as="h2" size="h2">
                    Accessible by Default. Monochromatic Without Compromise.
                  </Heading>
                  <Text variant="lead" tone="secondary" measure="prose">
                    All semantic content renders visibly at opacity 1 with zero
                    JavaScript required. Interactive states communicate clearly
                    through typography, borders, icons, and 21:1 focus rings.
                  </Text>
                </div>
              </EditorialGrid>

              <EditorialGrid variant="3-col" gap="default">
                <div className="space-y-3 rounded-frame border border-border bg-surface p-6">
                  <SectionLabel tone="primary" marker="square">
                    Keyboard Focus Verification
                  </SectionLabel>
                  <Text variant="body-sm" tone="secondary">
                    Press{" "}
                    <kbd className="rounded-xs border border-border-strong bg-background px-1.5 py-0.5 font-mono text-caption text-foreground">
                      Tab
                    </kbd>{" "}
                    through these controls to verify the 2px solid Pure Black
                    (`#000000`) focus ring with 3px offset (21:1 AAA):
                  </Text>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button variant="primary" size="sm">
                      Tab Stop 1
                    </Button>
                    <Button variant="secondary" size="sm">
                      Tab Stop 2
                    </Button>
                    <TextLink href="#colours" variant="editorial">
                      Tab Stop 3
                    </TextLink>
                  </div>
                </div>

                <div className="space-y-3 rounded-frame border border-border bg-surface p-6">
                  <SectionLabel tone="primary" marker="square">
                    Reduced-Motion Preference
                  </SectionLabel>
                  <Text variant="body-sm" tone="secondary">
                    Global CSS honours `prefers-reduced-motion: reduce` by
                    collapsing transition durations to 0.01ms without hiding
                    content.
                  </Text>
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 rounded-subtle border border-border-strong bg-background px-3 py-1.5 font-heading text-label font-semibold uppercase text-foreground motion-reduce:hidden">
                      <span
                        className="h-2 w-2 rounded-full bg-foreground"
                        aria-hidden="true"
                      />
                      Standard Motion Active
                    </span>
                    <span className="hidden items-center gap-2 rounded-subtle border-2 border-foreground bg-background px-3 py-1.5 font-heading text-label font-semibold uppercase text-foreground motion-reduce:inline-flex">
                      <span
                        className="h-2 w-2 bg-foreground"
                        aria-hidden="true"
                      />
                      Reduced Motion Active
                    </span>
                  </div>
                </div>

                <div className="space-y-3 rounded-frame border border-border bg-surface p-6">
                  <SectionLabel tone="primary" marker="square">
                    Screen-Reader &amp; Target Discipline
                  </SectionLabel>
                  <Text variant="body-sm" tone="secondary">
                    Every interactive button and navigation link meets a minimum
                    44px height (48px default).{" "}
                    <VisuallyHidden>
                      This hidden text verifies the VisuallyHidden utility for
                      screen readers.
                    </VisuallyHidden>
                    A `VisuallyHidden` span is embedded in this paragraph for
                    assistive technology verification.
                  </Text>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Text as="span" variant="meta" tone="primary">
                      PASS: 44px–56px targets
                    </Text>
                    <Text as="span" variant="meta" tone="muted">
                      HOLD: Dev-only route (404 in prod)
                    </Text>
                  </div>
                </div>
              </EditorialGrid>
            </div>
          </Container>
        </Section>
      </main>
    </div>
  );
}
