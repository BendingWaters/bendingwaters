import Image, { type ImageProps } from "next/image";
import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";

export type MediaAspectRatio =
  | "16/9"
  | "4/3"
  | "3/2"
  | "4/5"
  | "3/4"
  | "1/1"
  | "21/9";

export type MediaRadius = "none" | "subtle" | "frame" | "panel";
export type MediaSurfaceMat = "none" | "surface" | "soft" | "muted";
export type MediaObjectFit = "cover" | "contain";
export type MediaObjectPosition =
  | "center"
  | "top"
  | "bottom"
  | "left"
  | "right";
export type MediaTone = "natural" | "monochrome";

const ASPECT_CLASSES: Record<MediaAspectRatio, string> = {
  "16/9": "aspect-video",
  "4/3": "aspect-editorial",
  "3/2": "aspect-photo",
  "4/5": "aspect-portrait",
  "3/4": "aspect-portrait-tall",
  "1/1": "aspect-square",
  "21/9": "aspect-panorama",
};

const RADIUS_CLASSES: Record<MediaRadius, string> = {
  none: "rounded-none",
  subtle: "rounded-subtle",
  frame: "rounded-frame",
  panel: "rounded-panel",
};

const MAT_CLASSES: Record<MediaSurfaceMat, string> = {
  none: "bg-surface",
  surface: "bg-surface p-4 md:p-6",
  soft: "bg-off-white p-4 md:p-6",
  muted: "bg-surface-muted p-4 md:p-6",
};

const OBJECT_FIT_CLASSES: Record<MediaObjectFit, string> = {
  cover: "object-cover",
  contain: "object-contain",
};

const OBJECT_POSITION_CLASSES: Record<MediaObjectPosition, string> = {
  center: "object-center",
  top: "object-top",
  bottom: "object-bottom",
  left: "object-left",
  right: "object-right",
};

export interface VideoPosterMeta {
  /** Optional formatted video duration (e.g., "01:15"). */
  duration?: string;
  /** Accessible label describing the future video resource. */
  label?: string;
}

export interface MediaFrameProps {
  src: ImageProps["src"];
  /** Meaningful alternative text. Pass empty string and decorative={true} for purely decorative media. */
  alt: string;
  aspectRatio?: MediaAspectRatio;
  sizes?: string;
  objectFit?: MediaObjectFit;
  objectPosition?: MediaObjectPosition;
  radius?: MediaRadius;
  /** Optional light greyscale studio mat framing (recommended for editorial mockups). */
  surfaceMat?: MediaSurfaceMat;
  /**
   * Non-destructive photographic presentation tone.
   * Defaults strictly to `"natural"` — apply `"monochrome"` selectively only where
   * black-and-white treatment strengthens art direction (never on logos or colour-dependent evidence).
   */
  tone?: MediaTone;
  /** Next.js 16 preload hint — reserve strictly for primary above-the-fold LCP media. */
  preload?: boolean;
  /** Explicit image loading override (omitted automatically when preload is true). */
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  quality?: number;
  unoptimized?: boolean;
  /** Marks media as purely decorative (renders alt="" and aria-hidden="true"). */
  decorative?: boolean;
  /** Optional editorial figcaption rendered below the media frame. */
  caption?: ReactNode;
  /** Optional static video poster overlay indicator (downloads zero video bytes). */
  videoPoster?: VideoPosterMeta;
  /** Optional responsive aspect/layout classes applied to the inner aspect box. */
  frameClassName?: string;
  /** Wraps the image in a relative `[data-motion-parallax-target]` layer for scroll parallax. */
  enableParallaxLayer?: boolean;
  className?: string;
  imageClassName?: string;
  ref?: Ref<HTMLElement>;
}

/**
 * Reusable CLS-safe Next.js Image presentation primitive.
 * Enforces explicit aspect ratios, responsive sizes, disciplined framing radii,
 * light monochromatic studio mats, selective non-destructive monochrome tone,
 * caption semantics, and Next.js 16 preload semantics.
 */
export function MediaFrame({
  src,
  alt,
  aspectRatio = "16/9",
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 660px",
  objectFit = "cover",
  objectPosition = "center",
  radius = "frame",
  surfaceMat = "none",
  tone = "natural",
  preload = false,
  loading,
  fetchPriority,
  quality = 75,
  unoptimized = false,
  decorative = false,
  caption,
  videoPoster,
  frameClassName,
  enableParallaxLayer = false,
  className,
  imageClassName,
  ref,
}: MediaFrameProps) {
  const imageAlt = decorative ? "" : alt;
  const resolvedLoading = preload ? undefined : (loading ?? "lazy");

  const renderedImage = (
    <Image
      src={src}
      alt={imageAlt}
      aria-hidden={decorative || undefined}
      fill
      sizes={sizes}
      preload={preload}
      loading={resolvedLoading}
      fetchPriority={fetchPriority}
      quality={quality}
      unoptimized={unoptimized}
      className={cn(
        OBJECT_FIT_CLASSES[objectFit],
        OBJECT_POSITION_CLASSES[objectPosition],
        tone === "monochrome" && "grayscale",
        imageClassName,
      )}
    />
  );

  const frame = (
    <div
      data-motion-media-frame=""
      className={cn(
        "relative w-full overflow-hidden border border-border",
        RADIUS_CLASSES[radius],
        MAT_CLASSES[surfaceMat],
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden",
          ASPECT_CLASSES[aspectRatio],
          surfaceMat !== "none" && "rounded-subtle",
          frameClassName,
        )}
      >
        {enableParallaxLayer ? (
          <div data-motion-parallax-target="" className="relative h-full w-full">
            {renderedImage}
          </div>
        ) : (
          renderedImage
        )}

        {videoPoster ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 border-t border-border bg-background/95 px-4 py-3 text-foreground"
          >
            <span className="inline-flex items-center gap-2 font-heading text-label font-semibold uppercase">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-subtle bg-action-primary text-action-primary-foreground">
                <svg viewBox="0 0 12 12" fill="none" className="h-3 w-3">
                  <path d="M3 2L10 6L3 10V2Z" fill="currentColor" />
                </svg>
              </span>
              <span>{videoPoster.label ?? "Video Poster"}</span>
            </span>
            {videoPoster.duration ? (
              <span className="font-heading text-meta font-semibold tabular-nums text-text-secondary">
                {videoPoster.duration}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );

  if (caption) {
    return (
      <figure ref={ref as Ref<HTMLElement>} className={cn("min-w-0", className)}>
        {frame}
        <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 font-body text-caption text-text-muted">
          {caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <div ref={ref as Ref<HTMLDivElement>} className={cn("min-w-0", className)}>
      {frame}
    </div>
  );
}
