import { Container } from "@/components/layout/container";
import { EditorialGrid } from "@/components/layout/editorial-grid";
import { Section } from "@/components/layout/section";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { Divider } from "@/components/ui/divider";
import { SectionLabel } from "@/components/ui/section-label";
import { TextLink } from "@/components/ui/text-link";

const VERIFICATION_ANCHORS = [
  { href: "#verify-white", label: "01 White Canvas (#FFFFFF)" },
  { href: "#verify-soft", label: "02 Off White Surface (#F5F5F5)" },
  { href: "#verify-inset", label: "03 Framed Tonal Inset" },
] as const;

export default function HomePage() {
  if (process.env.NODE_ENV !== "development") {
    return (
      <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col focus:outline-none">
        <Section
          surface="light"
          spacing="spacious"
          className="flex flex-1 items-center pt-header"
        >
          <Container size="narrow" className="py-section text-center">
            <div className="space-y-4">
              <Heading as="h1" size="h1">
                Bending Waters Africa
              </Heading>
              <Text variant="lead" tone="secondary">
                Our new website is currently under development.
              </Text>
            </div>
          </Container>
        </Section>
      </main>
    );
  }

  /**
   * Minimal development-only verification surface (light-only monochromatic amendment).
   * Intentionally NOT the production homepage hero or production page sections;
   * provides light (#FFFFFF) and off-white (#F5F5F5) bands and anchor targets to
   * validate the light-only global header, Services panel, and mobile sheet scroll lock.
   */
  return (
    <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col focus:outline-none">
      {/* 01: Pure White (#FFFFFF) Top-of-Page Surface */}
      <Section
        id="verify-white"
        surface="light"
        spacing="spacious"
        className="min-h-[82vh] pt-header"
      >
        <Container size="standard" className="py-section-compact">
          <div className="space-y-editorial">
            <SectionLabel index="01" marker="bar" tone="secondary">
              Development-Only Verification Surface · Not Production Homepage
            </SectionLabel>

            <EditorialGrid variant="asymmetric-4-8" gap="editorial" align="end">
              <Text variant="body-sm" tone="muted" measure="narrow">
                Light-only White (#FFFFFF) canvas verifying the transparent
                top-of-page header, verified Pure Black brand wordmark, and
                scrolled solid white bar with subtle #E5E5E5 bottom divider.
              </Text>

              <div className="space-y-6">
                <Heading as="h1" size="h1">
                  Light-Only Monochromatic Navigation Verification
                </Heading>
                <Text variant="lead" tone="secondary" measure="prose">
                  Scroll through the White and Off-White editorial surfaces
                  below to verify scrolled header borders, anchor-link offsets,
                  the desktop 3-zone Services descriptor panel, and the
                  full-screen light numbered mobile navigation overlay.
                </Text>
              </div>
            </EditorialGrid>

            <Divider />

            <nav
              aria-label="Verification band anchors"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {VERIFICATION_ANCHORS.map((anchor) => (
                <TextLink key={anchor.href} href={anchor.href} variant="nav">
                  {anchor.label}
                </TextLink>
              ))}
              <TextLink href="/design-system" variant="editorial">
                Design System Preview
              </TextLink>
              <TextLink href="/motion-playground" variant="editorial">
                Motion Playground
              </TextLink>
            </nav>
          </div>
        </Container>
      </Section>

      {/* 02: Off White (#F5F5F5) Supporting Surface */}
      <Section id="verify-soft" surface="soft" spacing="spacious" className="min-h-[75vh]">
        <Container size="standard">
          <EditorialGrid variant="asymmetric-4-8" gap="editorial">
            <SectionLabel index="02" marker="bar" tone="secondary">
              Off White Surface · #F5F5F5
            </SectionLabel>
            <div className="space-y-5">
              <Heading as="h2" size="h2">
                Consistent Light Header Over Off-White Bands
              </Heading>
              <Text variant="body" tone="secondary" measure="prose">
                Scrolling into supporting Off-White (#F5F5F5) editorial bands
                keeps the fixed global header cleanly anchored in Pure White
                (#FFFFFF) with Pure Black (#000000) wordmark, typography, and
                primary consultation CTA (21:1 AAA) — with zero dark-mode
                switching or coloured accents.
              </Text>
            </div>
          </EditorialGrid>
        </Container>
      </Section>

      {/* 03: White Canvas with Framed Off-White Inset */}
      <Section id="verify-inset" surface="light" spacing="spacious" className="min-h-[75vh]">
        <Container size="standard">
          <div className="rounded-panel border border-border bg-surface p-8 md:p-12">
            <EditorialGrid variant="asymmetric-4-8" gap="editorial">
              <SectionLabel index="03" marker="bar" tone="secondary">
                Scroll Lock &amp; Focus Restoration Check
              </SectionLabel>
              <div className="space-y-5">
                <Heading as="h2" size="h2">
                  Light Mobile Overlay &amp; Anchor Clearance
                </Heading>
                <Text variant="body" tone="secondary" measure="prose">
                  Open the full-screen white numbered navigation sheet while
                  scrolled here, expand nested service and insights groups, and
                  close via Escape or the Close button to verify exact scroll
                  restoration and focus return without horizontal layout shift.
                </Text>
              </div>
            </EditorialGrid>
          </div>
        </Container>
      </Section>
    </main>
  );
}
