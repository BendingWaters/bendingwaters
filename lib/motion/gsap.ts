"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { BW_EDITORIAL_BEZIER, BW_EDITORIAL_EASE_ID } from "@/lib/motion/easings";

let isCoreRegistered = false;

/**
 * Lean client-only core GSAP registration (gsap + @gsap/react + CustomEase).
 * Keeps ScrollTrigger and SplitText out of lightweight interactive leaves
 * such as MagneticCta and InteractiveCardMotion.
 */
export function ensureGsapCoreRegistered(): void {
  if (isCoreRegistered || typeof window === "undefined") {
    return;
  }

  gsap.registerPlugin(useGSAP, CustomEase);
  CustomEase.create(BW_EDITORIAL_EASE_ID, BW_EDITORIAL_BEZIER);

  isCoreRegistered = true;
}

export { CustomEase, gsap, useGSAP };
