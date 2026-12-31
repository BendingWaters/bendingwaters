import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MotionPlaygroundClient } from "@/app/motion-playground/_playground-client";

export const metadata: Metadata = {
  title: "Motion Playground (Development Only) — Bending Waters Africa",
  description:
    "Internal development-only GSAP motion design system playground validating timing tokens, easings, text/image reveals, ScrollTrigger lifecycle, reduced motion, and signature prototypes.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function MotionPlaygroundPage() {
  if (process.env.NODE_ENV !== "development") {
    notFound();
  }

  return <MotionPlaygroundClient />;
}
