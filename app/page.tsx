import type { Metadata } from "next";
import { Suspense } from "react";
import { ScrollRefreshCoordinator } from "@/components/motion/scroll-refresh-coordinator";
import { HomeHero } from "@/components/sections/home-hero";
import { HomeCapabilitiesSection } from "@/components/sections/home/capabilities-section";
import { HomeConversionSection } from "@/components/sections/home/conversion-section";
import { HomeEcosystemSection } from "@/components/sections/home/ecosystem-section";
import { HomeInsightsSection } from "@/components/sections/home/insights-section";
import { HomeRealEstateSection } from "@/components/sections/home/real-estate-section";
import { HomeSelectedWorkSection } from "@/components/sections/home/selected-work-section";
import { HomeThesisSection } from "@/components/sections/home/thesis-section";

export const metadata: Metadata = {
  title: {
    absolute: "Bending Waters Africa | Strategic Growth & Marketing Agency",
  },
  description:
    "Bending Waters Africa builds strategic growth infrastructure—brand strategy, conversion websites, real estate marketing, SEO, and BW Labs—across Africa.",
  openGraph: {
    title: "Bending Waters Africa | Strategic Growth & Marketing Agency",
    description:
      "Bending Waters Africa builds strategic growth infrastructure—brand strategy, conversion websites, real estate marketing, SEO, and BW Labs—across Africa.",
    type: "website",
    siteName: "Bending Waters Africa",
    locale: "en_NG",
  },
  twitter: {
    card: "summary",
    title: "Bending Waters Africa | Strategic Growth & Marketing Agency",
    description:
      "Bending Waters Africa builds strategic growth infrastructure—brand strategy, conversion websites, real estate marketing, SEO, and BW Labs—across Africa.",
  },
};

export default function HomePage() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex flex-1 flex-col bg-background focus:outline-none"
    >
      <Suspense fallback={null}>
        <ScrollRefreshCoordinator />
      </Suspense>
      <HomeHero />
      <HomeThesisSection />
      <HomeEcosystemSection />
      <HomeCapabilitiesSection />
      <HomeSelectedWorkSection />
      <HomeRealEstateSection />
      <HomeInsightsSection />
      <HomeConversionSection />
    </main>
  );
}
