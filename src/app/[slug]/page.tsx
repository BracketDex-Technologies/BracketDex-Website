import { JsonLd } from "@/components/seo/json-ld";
import { PrivacyPolicy } from "@/components/site/privacy-policy";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

// Only the privacy page lives here. Every other page has its own folder under src/app.
export function generateStaticParams() {
  return [{ slug: "privacy" }];
}

export const metadata = buildPageMetadata("/privacy");

export default function Page() {
  return (
    <main className="min-h-svh px-[var(--gutter)] pt-36 pb-24" id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd("/privacy")} />
      <PrivacyPolicy />
    </main>
  );
}
