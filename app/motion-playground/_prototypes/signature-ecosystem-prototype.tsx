"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useRef, useState } from "react";
import { useMotionPreference } from "@/hooks/motion/use-motion-preference";
import { resolveEase } from "@/lib/motion/easings";
import { ensureGsapCoreRegistered, gsap, useGSAP } from "@/lib/motion/gsap";
import { MOTION_DURATIONS } from "@/lib/motion/tokens";
import { Heading } from "@/components/typography/heading";
import { Text } from "@/components/typography/text";
import { SectionLabel } from "@/components/ui/section-label";
import plateEditorial from "@/app/design-system/_placeholders/plate-editorial-4x3.png";
import plateLandscape from "@/app/design-system/_placeholders/plate-landscape-16x9.png";
import platePortrait from "@/app/design-system/_placeholders/plate-portrait-4x5.png";
import plateSquare from "@/app/design-system/_placeholders/plate-square-1x1.png";

interface SampleUnitNode {
  index: string;
  role: string;
  name: string;
  summary: string;
  svgPath: string;
  nodeY: number;
  plate: StaticImageData;
  plateAlt: string;
}

const SAMPLE_NODES: SampleUnitNode[] = [
  {
    index: "01",
    role: "CLIENT EXECUTION SAMPLE",
    name: "Sample Node Alpha",
    summary:
      "Demonstrates a coordinated Pure Black hairline conduit draw paired with a clip-path plate unveil on hover, focus, or click.",
    svgPath: "M 24 140 C 90 140, 110 40, 216 40",
    nodeY: 40,
    plate: plateLandscape,
    plateAlt: "Development placeholder plate for Sample Node Alpha",
  },
  {
    index: "02",
    role: "OWNED MEDIA SAMPLE",
    name: "Sample Node Beta",
    summary:
      "Preserves full SSR HTML visibility for every unit heading and description so search engines and keyboard users read all items without JS.",
    svgPath: "M 24 140 C 100 140, 120 90, 216 90",
    nodeY: 90,
    plate: plateEditorial,
    plateAlt: "Development placeholder plate for Sample Node Beta",
  },
  {
    index: "03",
    role: "DATA & AI SAMPLE",
    name: "Sample Node Gamma",
    summary:
      "Animates only GPU-composited clip-path, transform, opacity, and native SVG stroke-dashoffset (pathLength=1) with zero DrawSVGPlugin overhead.",
    svgPath: "M 24 140 L 216 140",
    nodeY: 140,
    plate: plateSquare,
    plateAlt: "Development placeholder plate for Sample Node Gamma",
  },
  {
    index: "04",
    role: "LEARNING SAMPLE",
    name: "Sample Node Delta",
    summary:
      "Runs post-commit inside useGSAP with revertOnUpdate so rapid pointer or keyboard transitions always animate the newly committed plate and clean up cleanly.",
    svgPath: "M 24 140 C 100 140, 120 190, 216 190",
    nodeY: 190,
    plate: platePortrait,
    plateAlt: "Development placeholder plate for Sample Node Delta",
  },
  {
    index: "05",
    role: "VENTURES SAMPLE",
    name: "Sample Node Epsilon",
    summary:
      "Degrades gracefully on mobile viewports to crisp vertical sibling disclosures and switches instantaneously under prefers-reduced-motion.",
    svgPath: "M 24 140 C 90 140, 110 240, 216 240",
    nodeY: 240,
    plate: plateLandscape,
    plateAlt: "Development placeholder plate for Sample Node Epsilon",
  },
];

export interface SignatureEcosystemPrototypeProps {
  durationScale?: number;
  ease?: string;
  simulateReducedMotion?: boolean;
}

/**
 * Signature Prototype 01 — "Kinetic Ecosystem Conduit & Plate Unveil" (Light-Only Monochromatic)
 *
 * Adapts WAAW Design's clip-path unveiling, SVG hairline drawing, and
 * pointerenter + focusin parity to Bending Spoons' structured parent-brand clarity.
 * Strictly isolated development prototype using sample nodes only.
 */
export function SignatureEcosystemPrototype({
  durationScale = 1,
  ease = "easeEditorial",
  simulateReducedMotion = false,
}: SignatureEcosystemPrototypeProps) {
  const scopeRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);
  const baseId = useId();

  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useMotionPreference();
  const isReduced = prefersReducedMotion || simulateReducedMotion;

  const activeNode = SAMPLE_NODES[activeIndex];

  const selectNode = (nextIndex: number) => {
    if (nextIndex === activeIndex) {
      return;
    }
    hasInteractedRef.current = true;
    setActiveIndex(nextIndex);
  };

  // Run GSAP transition strictly AFTER React commits the newly selected node & image,
  // with automatic revertOnUpdate preventing stale SVG stroke-dashoffset or reduced-motion leaks.
  useGSAP(
    () => {
      ensureGsapCoreRegistered();
      if (!hasInteractedRef.current || isReduced || !scopeRef.current) {
        return;
      }

      const root = scopeRef.current;
      const plateWrap = root.querySelector<HTMLElement>("[data-sig-plate-wrap]");
      const plateImg = root.querySelector<HTMLElement>("[data-sig-plate-img]");
      const activeConduit = root.querySelector<SVGPathElement>(
        `[data-sig-conduit="${activeIndex}"]`,
      );
      const metaBlock = root.querySelector<HTMLElement>("[data-sig-meta]");

      const resolvedEase = resolveEase(ease);

      if (activeConduit) {
        gsap.fromTo(
          activeConduit,
          { strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            duration: MOTION_DURATIONS.editorial * durationScale,
            ease: resolvedEase,
            clearProps: "strokeDashoffset",
          },
        );
      }

      if (plateWrap) {
        gsap.fromTo(
          plateWrap,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: MOTION_DURATIONS.editorial * durationScale,
            ease: resolvedEase,
            clearProps: "clipPath",
          },
        );
      }

      if (plateImg) {
        gsap.fromTo(
          plateImg,
          { scale: 1.07 },
          {
            scale: 1,
            duration: MOTION_DURATIONS.extended * durationScale,
            ease: resolvedEase,
            clearProps: "transform",
          },
        );
      }

      if (metaBlock) {
        gsap.fromTo(
          metaBlock,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: MOTION_DURATIONS.standard * durationScale,
            ease: resolvedEase,
            clearProps: "transform,opacity",
          },
        );
      }
    },
    {
      scope: scopeRef,
      dependencies: [activeIndex, isReduced, durationScale, ease],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={scopeRef}
      data-surface="soft"
      className="rounded-panel border border-border bg-background p-6 text-foreground md:p-10"
    >
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-divider pb-6">
        <div className="space-y-2">
          <SectionLabel index="S01" marker="bar" tone="primary">
            Signature Prototype 01 · Kinetic Conduit &amp; Plate Unveil
          </SectionLabel>
          <Heading as="h3" size="h2">
            Five nodes. One kinetic system.
          </Heading>
        </div>
        <Text variant="meta" tone="muted">
          Hover, click, or Tab across 01–05 · Zero scroll pinning
        </Text>
      </div>

      <div className="grid grid-cols-1 gap-editorial lg:grid-asymmetric-5-7 lg:items-start">
        {/* Left Asymmetric 5fr Interactive Ledger */}
        <ol className="divide-y divide-divider border-y border-divider">
          {SAMPLE_NODES.map((node, idx) => {
            const isActive = idx === activeIndex;
            const mobilePanelId = `${baseId}-mobile-${idx}`;
            const desktopPanelId = `${baseId}-stage`;

            return (
              <li key={node.index} className="py-4">
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={`${mobilePanelId} ${desktopPanelId}`}
                  onClick={() => selectNode(idx)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") {
                      selectNode(idx);
                    }
                  }}
                  onFocus={() => selectNode(idx)}
                  className="group flex min-h-11 w-full cursor-pointer items-baseline justify-between gap-4 text-left transition-colors"
                >
                  <span className="flex items-baseline gap-4">
                    <span
                      className={`font-heading text-label font-semibold tabular-nums transition-colors ${
                        isActive ? "text-foreground" : "text-text-muted"
                      }`}
                    >
                      {node.index}
                    </span>
                    <span
                      className={`font-display text-subdisplay leading-tight transition-colors ${
                        isActive
                          ? "text-foreground"
                          : "text-text-secondary group-hover:text-foreground"
                      }`}
                    >
                      {node.name}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 transition-colors ${
                      isActive ? "bg-foreground" : "bg-medium-grey"
                    }`}
                  />
                </button>

                {/* Valid HTML5 Sibling Disclosure Panel for Mobile (< 1024px) */}
                <div
                  id={mobilePanelId}
                  aria-hidden={!isActive}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-editorial lg:hidden ${
                    isActive
                      ? "visible grid-rows-[1fr] opacity-100"
                      : "invisible grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pt-2 pl-8 text-body-sm text-text-secondary">
                      {node.summary}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Right Asymmetric 7fr Conduit SVG + Architectural Plate */}
        <div
          id={`${baseId}-stage`}
          role="region"
          aria-live="polite"
          aria-label="Selected ecosystem sample node details"
          className="grid grid-cols-1 gap-6 md:grid-cols-[12rem_minmax(0,1fr)] md:items-center"
        >
          {/* Geometric Hairline Conduit SVG (Desktop / Tablet Visual) */}
          <div className="hidden flex-col items-center justify-center rounded-frame border border-border bg-surface p-4 md:flex">
            <svg
              aria-hidden="true"
              viewBox="0 0 240 280"
              fill="none"
              className="h-64 w-full"
            >
              <circle cx="24" cy="140" r="6" fill="var(--color-foreground)" />
              <circle
                cx="24"
                cy="140"
                r="13"
                stroke="var(--color-foreground)"
                strokeOpacity="0.25"
                strokeWidth="1"
              />

              {SAMPLE_NODES.map((node, idx) => (
                <g key={node.index}>
                  <path
                    d={node.svgPath}
                    stroke="var(--color-border)"
                    strokeWidth="1.25"
                    fill="none"
                  />
                  <path
                    data-sig-conduit={idx}
                    d={node.svgPath}
                    stroke="var(--color-foreground)"
                    strokeWidth="2"
                    fill="none"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={idx === activeIndex ? 0 : 1}
                    style={{ opacity: idx === activeIndex ? 1 : 0 }}
                  />
                  <circle
                    cx="216"
                    cy={node.nodeY}
                    r={idx === activeIndex ? 5 : 3.5}
                    fill={
                      idx === activeIndex
                        ? "var(--color-foreground)"
                        : "var(--color-medium-grey)"
                    }
                  />
                </g>
              ))}
            </svg>
            <Text variant="meta" tone="muted" className="mt-2">
              SVG pathLength=1 · &lt;2 KB
            </Text>
          </div>

          {/* Synchronised Editorial Plate & Detail Panel */}
          <div className="space-y-4">
            <div
              data-sig-plate-wrap=""
              className="relative aspect-editorial w-full overflow-hidden rounded-frame border border-border bg-surface"
            >
              <div data-sig-plate-img="" className="relative h-full w-full">
                <Image
                  src={activeNode.plate}
                  alt={activeNode.plateAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
            </div>

            <div data-sig-meta="" className="space-y-2">
              <SectionLabel index={activeNode.index} tone="secondary">
                {activeNode.role}
              </SectionLabel>
              <Heading as="h4" size="h4">
                {activeNode.name}
              </Heading>
              <Text variant="body-sm" tone="secondary" measure="prose">
                {activeNode.summary}
              </Text>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
