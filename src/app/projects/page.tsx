import Image from "next/image";

import { JsonLd } from "@/components/seo/json-ld";
import styles from "@/components/site/work-page.module.css";
import { workPage } from "@/content/work-page";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/projects");

const { headline, problemHeading, builtHeading, moreHeading, featured, more } = workPage;

export default function WorkPage() {
  return (
    <main className={styles.page} id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd("/projects")} />
      <h1 className={styles.headline}>{headline}</h1>

      {featured.map((project) => (
        <article className={styles.project} data-screen={project.screen ? "" : undefined} key={project.name}>
          <header>
            <h2>{project.name}</h2>
            <p>{project.category}</p>
          </header>
          <div className={styles.story}>
            <div>
              <h3>{problemHeading}</h3>
              <p>{project.problem}</p>
            </div>
            <div>
              <h3>{builtHeading}</h3>
              <p>{project.built}</p>
            </div>
          </div>
          {project.screen && (
            <Image
              alt={project.screen.alt}
              className={styles.screen}
              height={project.screen.height}
              sizes="(min-width: 761px) 60vw, 100vw"
              src={project.screen.src}
              width={project.screen.width}
            />
          )}
        </article>
      ))}

      <section aria-labelledby="more" className={styles.more}>
        <h2 id="more">{moreHeading}</h2>
        <ul>
          {more.map((study) => (
            <li key={study.name}>
              <h3>{study.name}</h3>
              <p>{study.category}</p>
              <p>{study.benefit}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
