"use client";

import { SplitText } from "gsap/SplitText";
import { ensureGsapCoreRegistered, gsap } from "@/lib/motion/gsap";

let isSplitTextRegistered = false;

/**
 * Idempotently registers GSAP 3.15.1 SplitText on the client.
 * Isolated from core GSAP so non-text animation modules never pull SplitText into their bundle.
 */
export function ensureSplitTextRegistered(): void {
  if (isSplitTextRegistered || typeof window === "undefined") {
    return;
  }

  ensureGsapCoreRegistered();
  gsap.registerPlugin(SplitText);
  isSplitTextRegistered = true;
}

export { SplitText };
