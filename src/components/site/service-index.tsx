"use client";

import { useEffect, useState } from "react";

import styles from "./services-page.module.css";

/** The four names that stay beside the page and mark the part being read. */
export function ServiceIndex({ items }: { items: readonly { id: string; name: string }[] }) {
  const [current, setCurrent] = useState(items[0].id);

  useEffect(() => {
    let frame = 0;
    const mark = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // The part being read is the last one whose top has passed the middle of the screen.
        const passed = items.filter((item) => (document.getElementById(item.id)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.45);
        setCurrent((passed.at(-1) ?? items[0]).id);
      });
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", mark);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", mark);
    };
  }, [items]);

  return (
    <nav aria-label="Services on this page" className={styles.index}>
      {items.map((item) => (
        <a aria-current={current === item.id ? "true" : undefined} href={`#${item.id}`} key={item.id}>
          {item.name}
        </a>
      ))}
    </nav>
  );
}
