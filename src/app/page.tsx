import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { Hero } from "@/components/site/hero";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata("/");

// Hero only for now. The next scenes are planned first (see DESIGN.md).
export default function Home() {
  return (
    <main id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd("/")} />
      <Hero />
    </main>
  );
}
