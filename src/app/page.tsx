import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { Hero } from "@/components/site/hero";
import { HomeWork } from "@/components/site/home-work";
import { HowItRuns } from "@/components/site/how-it-runs";
import { OneOrder } from "@/components/site/one-order";
import { Questions } from "@/components/site/questions";
import { Services } from "@/components/site/services";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("/");

// Built scene by scene. Each new one is planned first (see DESIGN.md).
export default function Home() {
  return (
    <main id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd("/")} />
      <Hero />
      <OneOrder />
      <Services />
      <HowItRuns />
      <HomeWork />
      <Questions />
    </main>
  );
}
