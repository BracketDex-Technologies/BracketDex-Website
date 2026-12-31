import { notFound } from "next/navigation";

import { ContactForm } from "@/components/marketing/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { PageSections } from "@/components/site/page-sections";
import { PrivacyPolicy } from "@/components/site/privacy-policy";
import { minimalFaqs } from "@/content/minimal-faq";
import { routedPages } from "@/content/routed-pages";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { contactDetails } from "@/lib/site";

export const dynamicParams = false;

// Pages with their own design have their own folder under src/app.
export function generateStaticParams() {
  return Object.keys(routedPages)
    .filter((slug) => !["services", "projects", "about"].includes(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.hasOwn(routedPages, slug)) notFound();
  return buildPageMetadata(`/${slug}`);
}

// Plain layout for now. Each inner page gets its own design in a later phase.
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.hasOwn(routedPages, slug)) notFound();
  const page = routedPages[slug];

  return (
    <main className="min-h-svh px-[var(--gutter)] pt-36 pb-24" id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd(`/${slug}`)} />
      {slug === "privacy" ? (
        <PrivacyPolicy />
      ) : (
        <div className="mx-auto max-w-4xl">
          <h1 className="text-[clamp(2.5rem,6vw,5rem)]">{slug === "contact" ? "Contact us." : page.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            {slug === "contact" ? "Have a project in mind? Share a few details below." : page.description}
          </p>

          {slug === "contact" ? (
            <>
              <ContactForm className="mt-12" />
              <p className="mt-6">
                Prefer email?{" "}
                <a className="link" href={`mailto:${contactDetails.email}`}>
                  {contactDetails.email}
                </a>
              </p>
            </>
          ) : slug === "faq" ? (
            <>
              <JsonLd data={buildFaqJsonLd(minimalFaqs)} />
              <div className="mt-12 border-t border-border">
                {minimalFaqs.map((faq) => (
                  <details className="border-b border-border py-5" key={faq.question}>
                    <summary className="cursor-pointer text-xl">{faq.question}</summary>
                    <p className="mt-3 max-w-2xl text-muted-foreground">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </>
          ) : (
            <PageSections sections={page.sections} />
          )}
        </div>
      )}
    </main>
  );
}
