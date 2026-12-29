import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bending Waters Africa",
  description: "Bending Waters Africa — New website under development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-neutral-950">
        {children}
      </body>
    </html>
  );
}
