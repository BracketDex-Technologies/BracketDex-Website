"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { primaryNavigation } from "@/content/site-navigation";

import styles from "./nav.module.css";

export function Nav() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const [tone, setTone] = useState<"light" | "dark">("light");
  const [scrolled, setScrolled] = useState(false);

  // The bar takes its colour from whatever section sits under it.
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const header = headerRef.current;
      if (!header) return;
      setScrolled(window.scrollY > 8);
      const under = document
        .elementsFromPoint(window.innerWidth / 2, header.offsetHeight / 2)
        .find((element) => !header.contains(element) && !element.closest(".bd-site-loader"));
      setTone(under?.closest("[data-tone]")?.getAttribute("data-tone") === "dark" ? "dark" : "light");
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(read);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  const closeMenu = () => menuRef.current?.close();

  return (
    <>
      <header className={styles.header} data-nav-tone={tone} data-scrolled={scrolled || undefined} ref={headerRef}>
        {/* The site loader docks its wordmark onto the visible image in this link. */}
        <Link aria-label="BracketDex Technologies home" className={styles.wordmark} data-navbar-wordmark href="/">
          <Image alt="" className={styles.logoDark} height={104} priority src="/media/brand/bracketdex-logo-regular-dark.svg" width={572} />
          <Image alt="" className={styles.logoLight} height={104} priority src="/media/brand/bracketdex-logo-regular-light.svg" width={572} />
        </Link>
        <div className={styles.actions}>
          <nav aria-label="Primary" className={styles.inline}>
            {primaryNavigation
              .filter((item) => item.href !== "/contact")
              .map((item) => (
                <Link aria-current={pathname === item.href ? "page" : undefined} href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
          </nav>
          <Link className={`btn ${styles.cta}`} href="/contact">
            Start a project
          </Link>
          <button aria-haspopup="dialog" aria-label="Open menu" className={styles.toggle} onClick={() => menuRef.current?.showModal()} type="button">
            <span />
            <span />
          </button>
        </div>
      </header>

      <dialog aria-label="Site menu" className={styles.menu} data-lenis-prevent ref={menuRef}>
        <div className={styles.menuTop}>
          <Link aria-label="BracketDex Technologies home" className={styles.wordmark} href="/" onClick={closeMenu}>
            <Image alt="" height={104} src="/media/brand/bracketdex-logo-regular-dark.svg" width={572} />
          </Link>
          <button className="btn" onClick={closeMenu} type="button">
            Close
          </button>
        </div>
        <nav aria-label="Menu" className={styles.menuBody}>
          <ul className={styles.links}>
            {primaryNavigation.map((item, index) => (
              <li key={item.href} style={{ "--i": index } as React.CSSProperties}>
                <Link aria-current={pathname === item.href ? "page" : undefined} href={item.href} onClick={closeMenu}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link className={`btn btn-solid ${styles.menuCta}`} href="/contact" onClick={closeMenu}>
            Start a project
          </Link>
        </nav>
      </dialog>
    </>
  );
}
