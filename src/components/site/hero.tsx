"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef } from "react";

import { hero, samplePipeline, sampleToday } from "@/content/hero";

import styles from "./hero.module.css";

// Keep in step with the media query that pins the stage in hero.module.css.
const PINNED = "(prefers-reduced-motion: no-preference) and (min-height: 35rem)";

const order = (index: number) => ({ "--i": index }) as React.CSSProperties;

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();

      media.add(PINNED, () => {
        const q = gsap.utils.selector(rootRef);
        const screen = q("[data-screen]")[0] as HTMLElement;
        const header = document.querySelector("header");
        // Distance from where the screen rests to just under the top bar.
        const lift = () => (header?.offsetHeight ?? 76) + 16 - screen.offsetTop;

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .to(q("[data-fade]"), { autoAlpha: 0, y: -24, duration: 0.22 }, 0)
          .to(q("[data-lead]"), { autoAlpha: 0, y: -56, duration: 0.42 }, 0)
          .to(q("[data-left]"), { x: () => -0.62 * window.innerWidth, duration: 0.62 }, 0)
          .to(q("[data-right]"), { x: () => 0.62 * window.innerWidth, duration: 0.62 }, 0)
          .fromTo(screen, { scale: () => (window.innerWidth > 760 ? 0.8 : 0.94), y: 0 }, { scale: 1, y: lift, duration: 0.74, ease: "power1.inOut" }, 0)
          // Hold the full screen for a moment before the page moves on.
          .to({}, { duration: 0.26 }, 0.74);

        // Web fonts can move the screen's resting place.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });
    },
    { scope: rootRef },
  );

  return (
    <section className={styles.hero} ref={rootRef}>
      <div className={styles.stage}>
        <h1 className={styles.title}>
          <span className={styles.lead} data-lead>
            <span className={styles.enter} style={order(0)}>
              {hero.lead}
            </span>
          </span>{" "}
          <span className={`display ${styles.loud}`}>
            <span data-left>
              <span className={styles.enter} style={order(1)}>
                {hero.loud[0]}
              </span>
            </span>{" "}
            <span data-right>
              <span className={styles.enter} style={order(2)}>
                {hero.loud[1]}
                <span className={styles.stop}>.</span>
              </span>
            </span>
          </span>
        </h1>

        <div className={styles.support} data-fade>
          <p className={`${styles.line} ${styles.enter}`} style={order(3)}>
            {hero.line}
          </p>
          <div className={`${styles.actions} ${styles.enter}`} style={order(4)}>
            <Link className="btn btn-solid" href={hero.primary.href}>
              {hero.primary.label}
            </Link>
            <Link className={`link ${styles.secondary}`} href={hero.secondary.href}>
              {hero.secondary.label}
            </Link>
          </div>
          <p className={`${styles.trust} ${styles.enter}`} style={order(5)}>
            {hero.trust}
          </p>
        </div>

        <div className={styles.screen} data-screen>
          <div aria-label="Sample sales pipeline and task list" className={`${styles.window} ${styles.enter}`} role="img" style={order(6)}>
            <div aria-hidden="true">
              <div className={styles.bar}>
                <strong>Sales pipeline</strong>
                <span>Sample</span>
              </div>
              <div className={styles.board}>
                {samplePipeline.map((column) => (
                  <div className={styles.column} key={column.stage}>
                    <p>{column.stage}</p>
                    {column.cards.map(([name, note]) => (
                      <div className={styles.card} key={name}>
                        {name}
                        <small>{note}</small>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className={styles.today}>
                <p>Today</p>
                {sampleToday.map(([task, owner, time]) => (
                  <div className={styles.task} key={task}>
                    <span>{task}</span>
                    <span>{owner}</span>
                    <span>{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
