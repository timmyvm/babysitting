import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { AttributionCapture } from "@/components/AttributionCapture";
import { Footer } from "@/components/Footer";
import { MobileBookBar } from "@/components/MobileBookBar";
import { Nav, NavWithPathname } from "@/components/Nav";
import { enforceLaunchChecks } from "@/lib/launch-checks";
import { brand, homeSeo } from "@/site.config";
import "./globals.css";

// Prints launch warnings once per build/server process, and stops a Vercel
// production build while a blocker remains (see README "Before launch").
enforceLaunchChecks();

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: {
    default: `${homeSeo.title}${brand.titleSuffix}`,
    // Pages set a short title; this adds the brand. Guides use `title.absolute`.
    template: `%s${brand.titleSuffix}`,
  },
  description: homeSeo.description,
  applicationName: brand.name,
  // Canonical and Open Graph URLs are set per page with pageMetadata() (src/lib/metadata.ts)
  // so a page can never inherit the homepage's canonical.
  openGraph: { type: "website", locale: "en_AU", siteName: brand.name },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-AU">
      <body className="flex min-h-dvh flex-col bg-canvas text-label">
        <a
          href="#main"
          className="sr-only z-[60] rounded-full bg-accent px-5 py-3 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <Suspense fallback={<Nav pathname={null} />}>
          <NavWithPathname />
        </Suspense>
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <Suspense fallback={null}>
          <MobileBookBar />
        </Suspense>
        <AttributionCapture />
      </body>
    </html>
  );
}
