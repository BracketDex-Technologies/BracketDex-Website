import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { Hero } from "@/components/site/hero";
import { OneOrder } from "@/components/site/one-order";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("/");

// Built scene by scene. Each new one is planned first (see DESIGN.md).
export default function Home() {
  return (
    <main id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd("/")} />
      <Hero />
      <OneOrder />
    </main>
  );
}
