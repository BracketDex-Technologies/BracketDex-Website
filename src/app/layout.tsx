import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { AgentationToolbar } from "@/components/dev/agentation-toolbar";
import { AnalyticsConsent } from "@/components/marketing/analytics-consent";
import { SiteLoader } from "@/components/marketing/site-loader";
import { SITE_LOADER_BOOTSTRAP } from "@/components/marketing/site-loader-bootstrap";
import { JsonLd } from "@/components/seo/json-ld";
import { Footer } from "@/components/site/footer";
import { Nav } from "@/components/site/nav";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

import "./globals.css";
import "./loader.css";

const schibsted = localFont({
  src: "../assets/fonts/schibsted-grotesk/schibsted-grotesk-latin-wght-normal.woff2",
  display: "swap",
  variable: "--font-schibsted",
  weight: "400 900",
});

const bigShoulders = localFont({
  src: "../assets/fonts/big-shoulders-display/big-shoulders-display-latin-wght-normal.woff2",
  display: "swap",
  variable: "--font-big-shoulders",
  weight: "100 900",
});

export const metadata: Metadata = {
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || undefined },
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "BracketDex Technologies | Engineering Solutions For Growing Businesses",
    template: "%s | BracketDex Technologies",
  },
  description: siteConfig.description,
  openGraph: {
    title: "BracketDex Technologies | Engineering Solutions For Growing Businesses",
    description: siteConfig.description,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} brand image`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BracketDex Technologies | Engineering Solutions For Growing Businesses",
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html className={`${schibsted.variable} ${bigShoulders.variable}`} lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SITE_LOADER_BOOTSTRAP }} />
      </head>
      <body>
        <SiteLoader />
        <AnalyticsConsent />
        <div id="site-content">
          <SmoothScroll />
          <a className="skip-link" href="#main-content">
            Skip to main content
          </a>
          <JsonLd data={organizationJsonLd} />
          <JsonLd data={websiteJsonLd} />
          <Nav />
          {children}
          <Footer />
          <AgentationToolbar />
        </div>
      </body>
    </html>
  );
}
