"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

import { oneOrder } from "@/content/one-order";

import styles from "./one-order.module.css";

// Without this the section stays a still, readable page.
const PINNED = "(prefers-reduced-motion: no-preference) and (min-height: 37.5rem)";

const name = (
  <b className={styles.name} data-name>
    {oneOrder.customer}
  </b>
);

// Listed in the order the joining line visits them.
const pieces = [
  {
    key: "call",
    source: "Phone",
    meta: "10:12",
    body: (
      <p className={styles.text}>
        Missed call
        <br />
        {name}
        <br />
        <span className={styles.quiet}>Call back about the quote</span>
      </p>
    ),
  },
  {
    key: "sheet",
    source: "Excel sheet",
    meta: "orders-final-2",
    body: (
      <div className={styles.rows}>
        <p>
          <span>Sharma wardrobe</span>
          <span>Paid</span>
        </p>
        <p>
          {name}
          <span>Quote?</span>
        </p>
        <p>
          <span>Desai office</span>
          <span>Pending</span>
        </p>
      </div>
    ),
  },
  {
    key: "old",
    source: "Old software",
    meta: "Stock",
    body: (
      <div className={styles.text}>
        Plywood: 4 sheets left
        <p className={styles.field}>Job: {name}</p>
      </div>
    ),
  },
  {
    key: "bill",
    source: "Paper bill",
    meta: "No. 184",
    body: (
      <p className={styles.text}>
        Advance received
        <br />
        {name}
        <br />
        <span className={styles.quiet}>Balance not written</span>
      </p>
    ),
  },
  {
    key: "chat",
    source: "Team chat",
    meta: "Yesterday",
    body: (
      <div className={styles.text}>
        <p className={styles.message}>Did we send the {name} quote?</p>
        <p className={`${styles.message} ${styles.reply}`}>Not sure. Check the sheet.</p>
      </div>
    ),
  },
];

/** A loop through the highlighted names, bowed away from the headline in the middle. */
function loopThrough(points: { x: number; y: number }[], centre: { x: number; y: number }) {
  return points.reduce((path, from, index) => {
    const to = points[(index + 1) % points.length];
    const mid = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
    const bow = { x: mid.x + (mid.x - centre.x) * 0.16, y: mid.y + (mid.y - centre.y) * 0.16 };
    return `${path} Q ${bow.x} ${bow.y} ${to.x} ${to.y}`;
  }, `M ${points[0].x} ${points[0].y}`);
}

export function OneOrder() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();

      media.add(PINNED, () => {
        const root = rootRef.current!;
        root.dataset.live = "";
        const q = gsap.utils.selector(rootRef);
        const stage = q("[data-stage]")[0] as HTMLElement;
        const record = q("[data-record]")[0] as HTMLElement;
        const cards = q("[data-piece]") as HTMLElement[];
        const line = q("[data-line]")[0] as unknown as SVGPathElement;

        // offsetLeft and offsetTop ignore transforms, so these hold at any scroll position.
        const toRecord = (card: HTMLElement) => ({
          x: record.offsetLeft + record.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2),
          y: record.offsetTop + record.offsetHeight / 2 - (card.offsetTop + card.offsetHeight / 2),
        });
        const drawLine = () => {
          const points = cards
            .filter((card) => card.offsetParent)
            .map((card) => {
              const mark = card.querySelector<HTMLElement>("[data-name]")!;
              let x = mark.offsetWidth / 2;
              let y = mark.offsetHeight / 2;
              for (let node: HTMLElement | null = mark; node && node !== stage; node = node.offsetParent as HTMLElement | null) {
                x += node.offsetLeft;
                y += node.offsetTop;
              }
              return { x, y };
            });
          line.setAttribute("d", loopThrough(points, { x: stage.offsetWidth / 2, y: stage.offsetHeight / 2 }));
        };
        drawLine();
        ScrollTrigger.addEventListener("refreshInit", drawLine);

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
        });

        const ticks = q("[data-tick]");
        gsap.set(ticks, { opacity: 0, scale: 0.5 });

        timeline
          // 1. The same name is joined up.
          .fromTo(line, { strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, duration: 0.2 }, 0.08)
          .fromTo(q("[data-before]"), { opacity: 1 }, { opacity: 0.35, duration: 0.08 }, 0.12)
          .to(line, { opacity: 0, duration: 0.04 }, 0.3)
          // 2. The headline clears, then every piece heads for the same place, together.
          .to(q("[data-before]"), { opacity: 0, duration: 0.06 }, 0.32)
          .to(
            cards,
            {
              x: (_, card) => toRecord(card).x,
              y: (_, card) => toRecord(card).y,
              rotation: 0,
              duration: 0.24,
              ease: "power2.inOut",
            },
            0.36,
          )
          // 3. They hand over to one record, with as little overlap as possible.
          .to(cards, { opacity: 0, scale: 0.85, duration: 0.08 }, 0.52)
          .fromTo(record, { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.09, ease: "power1.out" }, 0.57)
          .fromTo(q("[data-after]"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.1, ease: "power1.out" }, 0.6)
          // 4. The steps tick in the order the work happens.
          .to(ticks, { opacity: 1, scale: 1, duration: 0.04, stagger: 0.055 }, 0.72)
          .to({}, { duration: 0.06 }, 0.94);

        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", drawLine);
          delete root.dataset.live;
        };
      });
    },
    { scope: rootRef },
  );

  return (
    <section aria-label="One order, from five places to one" className={styles.scene} data-tone="dark" ref={rootRef}>
      <div className={styles.stage} data-stage>
        <h2 className={`${styles.heading} ${styles.before}`} data-before>
          <span>{oneOrder.before[0]}</span> <span>{oneOrder.before[1]}</span>
        </h2>

        <svg aria-hidden="true" className={styles.line}>
          <path data-line pathLength={1} />
        </svg>

        <ul aria-label="Where the order is written today" className={styles.pieces}>
          {pieces.map((piece) => (
            <li className={`${styles.card} ${styles[piece.key]}`} data-piece key={piece.key}>
              <p className={styles.source}>
                <span>{piece.source}</span>
                <span className={styles.quiet}>{piece.meta}</span>
              </p>
              {piece.body}
            </li>
          ))}
        </ul>

        <h2 className={`${styles.heading} ${styles.after}`} data-after>
          <span>{oneOrder.after[0]}</span> <span>{oneOrder.after[1]}</span>
        </h2>

        <div className={styles.record} data-record>
          <p className={styles.recordTop}>
            <strong>{oneOrder.customer}</strong>
            <span className={styles.quiet}>One record</span>
          </p>
          <ol>
            {oneOrder.steps.map((step) => (
              <li className={styles.step} key={step.title}>
                <span aria-hidden="true" className={styles.dot}>
                  {step.state !== "Next" && <span className={styles.tick} data-tick />}
                </span>
                <span>
                  <b>{step.title}</b>
                  <small>{step.note}</small>
                </span>
                <em>{step.state}</em>
              </li>
            ))}
          </ol>
        </div>

        <p className={styles.sample}>Sample</p>
      </div>
    </section>
  );
}
