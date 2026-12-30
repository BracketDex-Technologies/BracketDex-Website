import type { NavigationItem } from "./marketing";
export const siteNavigation: readonly NavigationItem[] = [
  { label: "Home", href: "/" }, { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Projects", href: "/projects" }, { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" }, { label: "Contact", href: "/contact" },
];

/** The five pages in the top bar and phone menu. The logo is Home. "Work" keeps the live /projects address. */
export const primaryNavigation: readonly NavigationItem[] = [
  { label: "Services", href: "/services" }, { label: "Work", href: "/projects" },
  { label: "About", href: "/about" }, { label: "Contact", href: "/contact" },
];
