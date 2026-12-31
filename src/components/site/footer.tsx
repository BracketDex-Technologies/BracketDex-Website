"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { HomeClose } from "@/components/site/home-close";
import { siteNavigation } from "@/content/site-navigation";
import { contactDetails } from "@/lib/site";

function FooterLinks({ className }: { className?: string }) {
  return (
    <nav aria-label="Footer" className={className}>
      {siteNavigation.map((item) => (
        <Link href={item.href} key={item.href}>
          {item.label === "Projects" ? "Work" : item.label}
        </Link>
      ))}
      <Link href="/privacy">Privacy</Link>
      <span>© BracketDex Technologies</span>
    </nav>
  );
}

export function Footer() {
  // Home ends on its own closing screen; every other page keeps the plain footer.
  if (usePathname() === "/") return <HomeClose links={<FooterLinks />} />;

  return (
    <footer className="flex flex-wrap items-end justify-between gap-8 bg-[var(--ink)] px-[var(--gutter)] py-14 text-[var(--white)]" data-tone="dark">
      <div className="flex flex-col gap-2 text-lg">
        <a className="link" href={`mailto:${contactDetails.email}`}>
          {contactDetails.email}
        </a>
        <a href={contactDetails.phoneHref}>{contactDetails.phone}</a>
      </div>
      <address className="max-w-sm text-sm leading-6 not-italic opacity-70">{contactDetails.location}</address>
      <FooterLinks className="flex w-full flex-wrap gap-x-6 gap-y-2 text-sm" />
    </footer>
  );
}
