"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { homeClose } from "@/content/questions";
import { contactDetails } from "@/lib/site";

import styles from "./home-close.module.css";

// Extra copies only fill the moving rows; they are hidden when the words stand still.
const COPIES = [1, 2, 3];

export function HomeClose({ links }: { links: React.ReactNode }) {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const root = rootRef.current!;
        root.dataset.live = "";
        const [first, second] = gsap.utils.toArray<HTMLElement>("[data-row]", root);
        const scrollTrigger = { trigger: root, start: "top bottom", end: "bottom bottom", scrub: true, refreshPriority: -1 };
        // The two rows cross each other; the second one only shows on phones.
        gsap.fromTo(first, { xPercent: -4 }, { xPercent: -34, ease: "none", scrollTrigger });
        gsap.fromTo(second, { xPercent: -34 }, { xPercent: -4, ease: "none", scrollTrigger });

        return () => {
          delete root.dataset.live;
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <footer className={styles.close} data-tone="accent" ref={rootRef}>
      <h2 className={`display ${styles.words}`}>
        <span className={styles.row} data-row>
          <span>{homeClose.words}</span>
          {COPIES.map((copy) => (
            <span aria-hidden="true" className={styles.copy} key={copy}>
              {homeClose.words}
            </span>
          ))}
        </span>
        <span aria-hidden="true" className={`${styles.row} ${styles.second}`} data-row>
          {[0, ...COPIES].map((copy) => (
            <span key={copy}>{homeClose.words}</span>
          ))}
        </span>
      </h2>

      <Link className={`btn ${styles.action}`} href="/contact">
        {homeClose.action}
      </Link>

      <Image alt="BracketDex" className={styles.mark} height={104} src="/media/brand/bracketdex-logo-regular-dark.svg" width={572} />

      <div className={styles.contact}>
        <a className="link" href={`mailto:${contactDetails.email}`}>
          {contactDetails.email}
        </a>
        <a className="link" href={contactDetails.phoneHref}>
          {contactDetails.phone}
        </a>
      </div>

      <div className={styles.foot}>
        {links}
        <address>{contactDetails.location}</address>
      </div>
    </footer>
  );
}
