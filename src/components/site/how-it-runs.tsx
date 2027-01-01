"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { howItRuns } from "@/content/how-it-runs";

import styles from "./how-it-runs.module.css";

// One screen that stays put needs motion, width and height. Otherwise: a plain list.
const PINNED = "(prefers-reduced-motion: no-preference) and (min-width: 761px) and (min-height: 37.5rem)";

const { headline, youGet, weNeed, steps, today, orders } = howItRuns;

function Screen({ step }: { step: number }) {
  if (step === 0) {
    return (
      <>
        <div className={styles.bar}>
          <strong>{today.title}</strong>
          <span>{today.note}</span>
        </div>
        {today.rows.map(([what, where]) => (
          <div className={styles.today} key={what}>
            <span>{what}</span>
            <strong>{where}</strong>
          </div>
        ))}
      </>
    );
  }

  return (
    <>
      <div className={styles.bar}>
        <strong>{orders.title}</strong>
        <span>{orders.states[step - 1]}</span>
      </div>
      <div className={`${styles.row} ${styles.head}`}>
        {orders.columns.map((column) => (
          <span key={column}>{column}</span>
        ))}
      </div>
      {orders.rows.map((row) => (
        <div className={styles.row} key={row[0]}>
          {row.map((value, index) =>
            step === 1 ? <span className={styles.blank} key={value} /> : <span className={index ? undefined : styles.strong} key={value}>{value}</span>,
          )}
        </div>
      ))}
      {step === 1 && (
        <div className={styles.draft}>
          <span className={styles.comment}>{orders.comment}</span>
        </div>
      )}
      {step === 2 && <p className={styles.done}>{orders.done}</p>}
      {step === 3 && (
        <p className={styles.request}>
          <span>{orders.request}</span>
          <strong>{orders.requestState}</strong>
        </p>
      )}
    </>
  );
}

export function HowItRuns() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();

      media.add(PINNED, () => {
        const root = rootRef.current!;
        const show = (progress: number) => {
          root.dataset.step = String(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
        };
        root.dataset.live = "";
        show(0);
        ScrollTrigger.create({
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          onUpdate: (self) => show(self.progress),
          onRefresh: (self) => show(self.progress),
        });

        return () => {
          delete root.dataset.live;
          delete root.dataset.step;
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <section aria-labelledby="how-it-runs" className={styles.section} ref={rootRef}>
      <div className={styles.stage}>
        <h2 className={styles.headline} id="how-it-runs">
          {headline}
        </h2>
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li className={styles.step} key={step.name} style={{ "--i": index } as React.CSSProperties}>
              <h3>{step.name}</h3>
              <div className={styles.detail}>
                <p>{step.line}</p>
                <dl>
                  <dt>{youGet}</dt>
                  <dd>{step.get}</dd>
                  <dt>{weNeed}</dt>
                  <dd>{step.need}</dd>
                </dl>
              </div>
              <div aria-label={step.picture} className={styles.window} role="img">
                <div aria-hidden="true">
                  <Screen step={index} />
                </div>
              </div>
            </li>
          ))}
        </ol>
        <span className={styles.sample}>Sample</span>
      </div>
    </section>
  );
}
