import Link from "next/link";

import { siteNavigation } from "@/content/site-navigation";
import { contactDetails } from "@/lib/site";

export function Footer() {
  return (
    <footer className="flex flex-wrap items-end justify-between gap-8 bg-[var(--ink)] px-[var(--gutter)] py-14 text-[var(--white)]" data-tone="dark">
      <div className="flex flex-col gap-2 text-lg">
        <a className="link" href={`mailto:${contactDetails.email}`}>
          {contactDetails.email}
        </a>
        <a href={contactDetails.phoneHref}>{contactDetails.phone}</a>
      </div>
      <address className="max-w-sm text-sm leading-6 not-italic opacity-70">{contactDetails.location}</address>
      <nav aria-label="Footer" className="flex w-full flex-wrap gap-x-6 gap-y-2 text-sm">
        {siteNavigation.map((item) => (
          <Link href={item.href} key={item.href}>
            {item.label === "Projects" ? "Work" : item.label}
          </Link>
        ))}
      </nav>
      <div className="flex gap-6 text-sm">
        <Link href="/privacy">Privacy</Link>
        <span className="opacity-70">© BracketDex Technologies</span>
      </div>
    </footer>
  );
}
