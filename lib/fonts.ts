import { Belleza, Inter, Montserrat } from "next/font/google";

/**
 * Primary display and major heading font.
 * Belleza is published strictly in Regular (400). Never synthesise bold weights;
 * pair with Montserrat when stronger typographic emphasis is required.
 */
export const belleza = Belleza({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-belleza",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

/**
 * Secondary heading, label, and typographic emphasis font.
 * Loaded as a Google variable font (wght 100-900) for a single compact payload.
 */
export const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

/**
 * Body, navigation, UI control, and long-form editorial prose font.
 * Loaded as a Google variable font (wght + opsz) for screen legibility.
 */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "-apple-system", "sans-serif"],
});

export const fontVariables = `${belleza.variable} ${montserrat.variable} ${inter.variable}`;
