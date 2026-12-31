import Image from "next/image";
import Link from "next/link";

import { homeWork } from "@/content/home-work";

import styles from "./home-work.module.css";

export function HomeWork() {
  const { headline, all, projects } = homeWork;
  // Phones swipe sideways only when every project has a screen. Words alone stay stacked.
  const hasScreens = projects.every((project) => project.screen);

  return (
    <section aria-labelledby="home-work" className={styles.section}>
      <h2 className={styles.headline} id="home-work">
        {headline}
      </h2>
      <ul className={styles.list} data-screens={hasScreens ? "" : undefined}>
        {projects.map((project) => (
          <li key={project.name}>
            {project.screen && (
              <Image
                alt={project.screen.alt}
                height={project.screen.height}
                sizes="(min-width: 761px) 33vw, 85vw"
                src={project.screen.src}
                width={project.screen.width}
              />
            )}
            <h3>{project.name}</h3>
            <p className={styles.category}>{project.category}</p>
            <p className={styles.line}>{project.line}</p>
          </li>
        ))}
      </ul>
      <Link className={`link ${styles.all}`} href={all.href}>
        {all.label}
      </Link>
    </section>
  );
}
