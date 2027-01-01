import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { SiteHeader } from "@/components/navigation/site-header";
import { SiteHeaderStaticFallback } from "@/components/navigation/site-header-fallback";
import { fontVariables } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Bending Waters Africa",
    template: "%s | Bending Waters Africa",
  },
  description:
    "Bending Waters Africa is a strategic growth and marketing agency building brand identity, digital platforms, SEO, real estate marketing, and technology systems across Africa.",
};

export const viewport: Viewport = {
  colorScheme: "only light",
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontVariables} h-full`}>
      <body className="flex min-h-full flex-col bg-background font-body text-text-primary antialiased">
        <Suspense fallback={<SiteHeaderStaticFallback />}>
          <SiteHeader />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
