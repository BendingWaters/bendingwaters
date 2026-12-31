"use client";

import { useRef, useState } from "react";
import { useMotionPreference } from "@/hooks/motion/use-motion-preference";
import { resolveEase } from "@/lib/motion/easings";
import { gsap, useGSAP } from "@/lib/motion/gsap";
import { ensureScrollTriggerRegistered } from "@/lib/motion/scroll-trigger";
import { ensureSplitTextRegistered, SplitText } from "@/lib/motion/split-text";
import {
  MOTION_DURATIONS,
  MOTION_MEDIA_QUERIES,
  MOTION_STAGGERS,
  resolveDevMarkers,
  SCROLL_TRIGGER_DEFAULTS,
} from "@/lib/motion/tokens";
import { EditorialGrid } from "@/components/layout/editorial-grid";
import { MediaFrame } from "@/components/media/media-frame";
import { Parallax } from "@/components/motion/parallax";
import { Heading, HeadingEmphasis } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { Button } from "@/components/ui/button";
import { SectionLabel } from "@/components/ui/section-label";
import plateEditorial from "@/app/design-system/_placeholders/plate-editorial-4x3.png";
import plateLandscape from "@/app/design-system/_placeholders/plate-landscape-16x9.png";

export interface SignatureMonographPrototypeProps {
  durationScale?: number;
  ease?: string;
  simulateReducedMotion?: boolean;
  markers?: boolean;
}

/**
 * Signature Prototype 02 — "Coordinated Typographic & Monograph Curtain Sequence"
 *
 * Synthesises Bending Spoons monumental display typography with WAAW Design's
 * masked line reveals, Pure Black hairline draws, alternating 1.3:1 monograph
 * clip-path curtains, and bounded desktop-only scroll parallax.
 *
 * Decouples SplitText from the media/hairline timeline so responsive text re-splits
 * never tear down or reset unrelated media curtains.
 */
export function SignatureMonographPrototype({
  durationScale = 1,
  ease = "easeEditorial",
  simulateReducedMotion = false,
  markers = false,
}: SignatureMonographPrototypeProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const [replaySeed, setReplaySeed] = useState(0);
  const prefersReducedMotion = useMotionPreference();
  const isReduced = prefersReducedMotion || simulateReducedMotion;

  useGSAP(
    () => {
      ensureScrollTriggerRegistered();
      ensureSplitTextRegistered();

      const root = scopeRef.current;
      if (!root || isReduced) {
        return;
      }

      const headline = root.querySelector<HTMLElement>("[data-mono-headline]");
      const hairline = root.querySelector<SVGLineElement>("[data-mono-hairline]");
      const frames = root.querySelectorAll<HTMLElement>("[data-motion-media-frame]");
      const images = root.querySelectorAll<HTMLElement>("img");
      const meta = root.querySelector<HTMLElement>("[data-mono-meta]");

      const mm = gsap.matchMedia();

      mm.add(
        {
          allowMotion: MOTION_MEDIA_QUERIES.allowMotion,
          isCompact: MOTION_MEDIA_QUERIES.compact,
          reduceMotion: MOTION_MEDIA_QUERIES.reduceMotion,
        },
        (context) => {
          const isCompact = Boolean(context.conditions?.isCompact);
          if (context.conditions?.reduceMotion) {
            return;
          }

          const resolvedEase = resolveEase(ease);
          const scale = (isCompact ? 0.8 : 1) * durationScale;
          const isManualReplay = replaySeed > 0;

          const scrollTriggerOpts = isManualReplay
            ? undefined
            : {
                trigger: root,
                start: SCROLL_TRIGGER_DEFAULTS.startFocused,
                once: true,
                markers: resolveDevMarkers(markers),
                invalidateOnRefresh: true,
              };

          // 1. Independent media, hairline & caption choreography (unaffected by text resizes)
          const mediaTl = gsap.timeline({ scrollTrigger: scrollTriggerOpts });

          if (hairline) {
            mediaTl.fromTo(
              hairline,
              { strokeDashoffset: 1 },
              {
                strokeDashoffset: 0,
                duration: MOTION_DURATIONS.extended * scale,
                ease: resolvedEase,
                clearProps: "strokeDashoffset",
              },
              0.14 * scale,
            );
          }

          if (frames.length > 0) {
            mediaTl.fromTo(
              frames,
              { clipPath: "inset(0% 0% 100% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: MOTION_DURATIONS.editorial * scale,
                stagger: MOTION_STAGGERS.editorial * scale,
                ease: resolvedEase,
                clearProps: "clipPath",
              },
              0.22 * scale,
            );
          }

          if (images.length > 0) {
            mediaTl.from(
              images,
              {
                scale: isCompact ? 1.04 : 1.08,
                duration: MOTION_DURATIONS.extended * scale,
                stagger: MOTION_STAGGERS.editorial * scale,
                ease: resolvedEase,
                clearProps: "transform",
              },
              0.22 * scale,
            );
          }

          if (meta) {
            mediaTl.from(
              meta,
              {
                opacity: 0,
                y: 12,
                duration: MOTION_DURATIONS.standard * scale,
                ease: resolvedEase,
                clearProps: "transform,opacity",
              },
              0.42 * scale,
            );
          }

          // 2. Masked Belleza + Montserrat line reveal reverting cleanly on completion
          if (headline) {
            let textCompleted = false;

            SplitText.create(headline, {
              type: "lines",
              mask: "lines",
              linesClass: "split-line-mask",
              aria: "auto",
              deepSlice: true,
              autoSplit: true,
              onSplit(self) {
                if (textCompleted || self.lines.length === 0) {
                  return;
                }

                return gsap.from(self.lines, {
                  yPercent: 108,
                  opacity: 0,
                  duration: MOTION_DURATIONS.editorial * scale,
                  stagger: MOTION_STAGGERS.line * scale,
                  ease: resolvedEase,
                  scrollTrigger: scrollTriggerOpts,
                  onComplete: () => {
                    textCompleted = true;
                    self.revert();
                  },
                });
              },
            });
          }
        },
      );
    },
    {
      scope: scopeRef,
      dependencies: [durationScale, ease, isReduced, markers, replaySeed],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={scopeRef}
      className="space-y-8 rounded-panel border border-border bg-background p-6 md:p-10"
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-3xl space-y-3">
          <SectionLabel index="S02" marker="bar" tone="primary">
            Signature Prototype 02 · Monograph Typographic &amp; Curtain Sequence
          </SectionLabel>
          <Heading as="h3" size="h1" data-mono-headline="">
            Architecture that frames{" "}
            <HeadingEmphasis weight="semibold" tone="secondary">
              every monograph
            </HeadingEmphasis>{" "}
            with deliberate restraint.
          </Heading>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => setReplaySeed((prev) => prev + 1)}
        >
          Replay Sequence
        </Button>
      </div>

      {/* Synchronised Pure Black Hairline SVG */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 2"
        preserveAspectRatio="none"
        className="block h-0.5 w-full text-foreground"
      >
        <line
          data-mono-hairline=""
          x1="0"
          y1="1"
          x2="1000"
          y2="1"
          stroke="currentColor"
          strokeWidth="2"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={0}
        />
      </svg>

      {/* Alternating 1.3fr : 1fr WAAW Monograph Spread */}
      <EditorialGrid variant="asymmetric-13-10" gap="default">
        <figure className="min-w-0">
          <Parallax
            distance={34}
            simulateReducedMotion={isReduced}
            markers={markers}
            className="rounded-frame"
          >
            <MediaFrame
              src={plateLandscape}
              alt="Development placeholder plate illustrating a 16:9 lead monograph frame"
              aspectRatio="16/9"
              radius="frame"
              sizes="(max-width: 1024px) 100vw, 56vw"
            />
          </Parallax>
          <figcaption className="mt-3 font-body text-caption text-text-muted">
            Lead Monograph Frame (1.3fr) · Clip-Path Curtain + Bounded Desktop Parallax (Caption Fixed)
          </figcaption>
        </figure>

        <div className="flex flex-col justify-between gap-6">
          <MediaFrame
            src={plateEditorial}
            alt="Development placeholder plate illustrating a 4:3 paired monograph detail frame"
            aspectRatio="4/3"
            surfaceMat="muted"
            sizes="(max-width: 1024px) 100vw, 38vw"
            caption="Supporting Detail Plate (1fr) · Muted Grey Studio Mat"
          />
          <div data-mono-meta="" className="space-y-2 border-t border-divider pt-4">
            <Text variant="meta" tone="primary">
              COORDINATED TIMELINE NOTES
            </Text>
            <Text variant="body-sm" tone="secondary">
              Decoupled masked Belleza + Montserrat lines revert cleanly on
              completion while synchronized Pure Black SVG hairline and media
              curtains clear inline props for zero idle overhead.
            </Text>
          </div>
        </div>
      </EditorialGrid>
    </div>
  );
}
