"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef } from "react";

import { services } from "@/content/services";

import styles from "./services.module.css";

// Motion at all, and panels that slide over each other (needs width and height).
const MOVING = "(prefers-reduced-motion: no-preference)";
const STACKED = "(min-width: 761px) and (min-height: 37.5rem)";

const { crm, erp, ai, custom, href } = services;

function Intro({ name, line, link, part }: { name: string | readonly string[]; line: string; link: string; part: string }) {
  return (
    <>
      <h2 className={`display ${styles.name}`}>
        {typeof name === "string" ? (
          name
        ) : (
          <>
            <span>{name[0]}</span> <span>{name[1]}</span>
          </>
        )}
      </h2>
      <div className={styles.copy}>
        <p>{line}</p>
        <Link className="link" data-panel-link href={`${href}#${part}`}>
          {link}
        </Link>
      </div>
    </>
  );
}

function Panel({ kind, tone, children }: { kind: string; tone?: string; children: React.ReactNode }) {
  return (
    <article className={`${styles.panel} ${styles[kind]}`} data-panel={kind} data-tone={tone}>
      {children}
      <span className={styles.sample}>Sample</span>
    </article>
  );
}

export function Services() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();

      media.add({ moving: MOVING, stacked: STACKED }, (context) => {
        const { moving, stacked } = context.conditions as { moving: boolean; stacked: boolean };
        if (!moving) return;
        const root = rootRef.current!;
        if (stacked) root.dataset.stack = "";

        const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", root);
        const gap = () => window.innerHeight * 0.7;

        panels.forEach((panel, index) => {
          const q = gsap.utils.selector(panel);
          const visual = q("[data-visual]")[0];
          // A sticky panel cannot be its own trigger, so its place is worked out from the list.
          const rest = () => index * (panel.offsetHeight + gap());
          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              // Plain scroll follows the picture itself, so each step happens on screen.
              trigger: stacked ? root : visual,
              start: stacked ? () => `top+=${rest() - panel.offsetHeight * 0.3} top` : "top 75%",
              end: stacked ? () => `top+=${rest() + gap() * 0.75} top` : "bottom 45%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          if (panel.dataset.panel === "crm") {
            const card = q("[data-card]")[0] as HTMLElement;
            const slots = q("[data-slot]") as HTMLElement[];
            const next = q("[data-next]");
            // The card rests in the middle slot; move it from the first to the last.
            const shift = (to: number) => ({
              x: () => slots[to].offsetLeft - slots[1].offsetLeft,
              y: () => slots[to].offsetTop - slots[1].offsetTop,
            });
            gsap.set(card, { x: shift(0).x(), y: shift(0).y() });
            gsap.set(next, { opacity: (i: number) => (i === 0 ? 1 : 0) });
            timeline
              .fromTo(card, shift(0), { x: 0, y: 0, duration: 0.25, ease: "power2.inOut", immediateRender: false }, 0.2)
              .to(next[0], { opacity: 0, duration: 0.05 }, 0.28)
              .to(next[1], { opacity: 1, duration: 0.05 }, 0.33)
              .to(card, { ...shift(2), duration: 0.25, ease: "power2.inOut" }, 0.62)
              .to(next[1], { opacity: 0, duration: 0.05 }, 0.7)
              .to(next[2], { opacity: 1, duration: 0.05 }, 0.75)
              .to({}, { duration: 0.13 }, 0.87);
          }

          if (panel.dataset.panel === "erp") {
            const ticks = q("[data-tick]");
            gsap.set(ticks, { opacity: 0, scale: 0.5 });
            gsap.set(q("[data-result]"), { opacity: 0, y: 16 });
            timeline
              .to(ticks, { opacity: 1, scale: 1, duration: 0.08, stagger: 0.16 }, 0.2)
              .to(q("[data-result]"), { opacity: 1, y: 0, duration: 0.14, ease: "power1.out" }, 0.8)
              .to({}, { duration: 0.06 }, 0.94);
          }

          if (panel.dataset.panel === "ai") {
            gsap.set(q("[data-mark]"), { backgroundColor: "rgba(242, 86, 35, 0)" });
            gsap.set(q("[data-field]"), { opacity: 0, x: -12 });
            gsap.set(q("[data-poster]"), { opacity: 0, y: 40 });
            gsap.set(q("[data-line]"), { scaleX: 0 });
            timeline
              .to(q("[data-line]"), { scaleX: 0.5, duration: 0.16 }, 0.28)
              .to(q("[data-line]"), { scaleX: 1, duration: 0.16 }, 0.6)
              .to(q("[data-mark]"), { backgroundColor: "rgba(242, 86, 35, 0.25)", duration: 0.08, stagger: 0.07 }, 0.18)
              .to(q("[data-field]"), { opacity: 1, x: 0, duration: 0.1, stagger: 0.08 }, 0.42)
              .to(q("[data-poster]"), { opacity: 1, y: 0, duration: 0.18, ease: "power1.out" }, 0.72)
              .to({}, { duration: 0.1 }, 0.9);
          }

          if (panel.dataset.panel === "custom") {
            gsap.set(q("[data-done]"), { opacity: 0 });
            gsap.set(q("[data-before]"), { opacity: 1 });
            timeline
              .to(q("[data-press]"), { scale: 0.94, duration: 0.06 }, 0.36)
              .to(q("[data-press]"), { scale: 1, duration: 0.06 }, 0.42)
              .to(q("[data-before]"), { opacity: 0, duration: 0.08 }, 0.44)
              .to(q("[data-done]"), { opacity: 1, duration: 0.08 }, 0.5)
              .to({}, { duration: 0.42 }, 0.58);
          }
        });

        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        return () => {
          delete root.dataset.stack;
        };
      });
    },
    { scope: rootRef },
  );

  // A keyboard user must not land on a link hidden under a later panel.
  const revealFocused = (event: React.FocusEvent<HTMLElement>) => {
    const root = rootRef.current;
    const panel = (event.target as HTMLElement).closest<HTMLElement>("[data-panel]");
    if (!root || !panel || !("stack" in root.dataset) || !event.target.matches(":focus-visible")) return;
    const index = Array.from(root.querySelectorAll("[data-panel]")).indexOf(panel);
    const top = root.getBoundingClientRect().top + window.scrollY;
    window.scrollTo(0, top + index * (panel.offsetHeight + window.innerHeight * 0.7));
  };

  return (
    <section aria-label="Services" className={styles.services} onFocus={revealFocused} ref={rootRef}>
      <Panel kind="crm">
        <Intro line={crm.line} link={crm.link} name={crm.name} part="crm" />
        <div aria-label={crm.picture} className={`${styles.window} ${styles.visual}`} data-visual role="img">
          <div aria-hidden="true">
            <div className={styles.bar}>
              <strong>One enquiry</strong>
              <span>from first call to won</span>
            </div>
            <div className={styles.lanes}>
              {crm.stages.map((stage, index) => (
                <div className={styles.lane} key={stage}>
                  <p>{stage}</p>
                  <div className={styles.slot} data-slot>
                    {index === 1 && (
                      <div className={styles.card} data-card>
                        <strong>{crm.customer}</strong>
                        <small>{crm.about}</small>
                        <span className={styles.next}>
                          {crm.next.map((action, step) => (
                            <span className={step === 1 ? undefined : styles.hidden} data-next key={action}>
                              {action}
                            </span>
                          ))}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      <Panel kind="erp" tone="accent">
        <Intro line={erp.line} link={erp.link} name={erp.name} part="erp" />
        <div aria-label={erp.picture} className={styles.visual} data-visual role="img">
          <div aria-hidden="true">
            <div className={styles.window}>
              <div className={styles.bar}>
                <strong>{erp.order}</strong>
                <span>{erp.about}</span>
              </div>
              {erp.steps.map((step) => (
                <div className={styles.step} key={step}>
                  <span className={styles.dot}>
                    <span className={styles.tick} data-tick />
                  </span>
                  {step}
                </div>
              ))}
              <div className={styles.result} data-result>
                <strong>{erp.result}</strong>
                <small>{erp.resultNote}</small>
              </div>
            </div>
          </div>
        </div>
      </Panel>

      <Panel kind="ai" tone="dark">
        <Intro line={ai.line} link={ai.link} name={ai.name} part="ai" />
        <div aria-label={ai.picture} className={`${styles.flow} ${styles.visual}`} data-visual role="img">
          <span aria-hidden="true" className={styles.line} data-line />
          <div aria-hidden="true" className={styles.window}>
            <div className={styles.bar}>
              <strong>{ai.source}</strong>
              <span>uploaded</span>
            </div>
            <div className={styles.document}>
              <p>{ai.heading}</p>
              {ai.fields.map(([label, value]) => (
                <p key={label}>
                  {label}: <span data-mark>{value}</span>
                </p>
              ))}
            </div>
          </div>
          <div aria-hidden="true" className={styles.window}>
            <div className={styles.bar}>
              <strong>{ai.reading}</strong>
            </div>
            <dl className={styles.fields}>
              {ai.fields.map(([label, value]) => (
                <div data-field key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div aria-hidden="true" className={styles.poster} data-poster>
            <p className="display">{ai.heading}</p>
            <p>
              {ai.fields[1][1]}, {ai.fields[2][1]}
              <br />
              {ai.fields[0][1]}
            </p>
            <small>{ai.poster}</small>
          </div>
        </div>
      </Panel>

      <Panel kind="custom" tone="white">
        <Intro line={custom.line} link={custom.link} name={custom.name} part="custom" />
        <div aria-label={custom.picture} className={`${styles.phones} ${styles.visual}`} data-visual role="img">
          <div aria-hidden="true" className={styles.phone}>
            <div>
              <strong>{custom.customer.title}</strong>
              <p>{custom.customer.job}</p>
              <p className={styles.pair}>
                <span>{custom.customer.when[0]}</span>
                <b>{custom.customer.when[1]}</b>
              </p>
              <span className={styles.press} data-press>
                <span className={styles.swapBefore} data-before>
                  {custom.customer.action}
                </span>
                <span data-done>{custom.customer.done}</span>
              </span>
            </div>
          </div>
          <div aria-hidden="true" className={styles.phone}>
            <div>
              <strong>{custom.team.title}</strong>
              <p className={styles.swap}>
                <span className={styles.swapBefore} data-before>
                  {custom.team.waiting}
                </span>
                <span className={styles.allowed} data-done>
                  {custom.team.done}
                </span>
              </p>
              {[custom.team.who, custom.team.when].map(([label, value]) => (
                <p className={styles.pair} key={label}>
                  <span>{label}</span>
                  <b data-done>{value}</b>
                </p>
              ))}
            </div>
          </div>
        </div>
      </Panel>

      <div aria-hidden="true" className={styles.hold} />
    </section>
  );
}
