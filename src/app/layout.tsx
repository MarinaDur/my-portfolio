import type { Metadata } from "next";
import { ViewTransition } from "react";
import { Bricolage_Grotesque, IBM_Plex_Mono } from "next/font/google";
import { site } from "@/data/site";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TiltEffect } from "@/components/TiltEffect";
import { WinToast } from "@/components/bug-hunt/WinToast";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  // Optical size: large headings switch to the tighter display cut, as in the design.
  axes: ["opsz"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Web developer, automation & QA`,
    template: `%s · ${site.name}`,
  },
  description:
    "I build websites, automate the busywork, and test that it all works — WordPress & WooCommerce, React, n8n automations and Playwright test automation.",
  openGraph: {
    siteName: site.name,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${plexMono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only rounded-full bg-ink px-5 py-3 font-bold text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>
        <Header />
        {/* Crossfades page content on navigation (browsers without View Transitions just switch) */}
        <ViewTransition>{children}</ViewTransition>
        <Footer />
        <WinToast />
        <TiltEffect />
      </body>
    </html>
  );
}
