import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/seo/json-ld";
import styles from "@/components/site/about-page.module.css";
import { aboutPage } from "@/content/about-page";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/about");

const { headline, story, team, workHeading, principles, aside, close } = aboutPage;

export default function AboutPage() {
  return (
    <main className={styles.page} id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd("/about")} />
      <h1 className={styles.headline}>{headline}</h1>
      <p className={styles.story}>{story}</p>

      {team.length > 0 && (
        <ul className={styles.team}>
          {team.map((member) => (
            <li key={member.name}>
              <Image
                alt={member.name}
                height={member.photo.height}
                sizes="(min-width: 761px) 33vw, 100vw"
                src={member.photo.src}
                width={member.photo.width}
              />
              <h2>{member.name}</h2>
              <p>{member.role}</p>
            </li>
          ))}
        </ul>
      )}

      <section aria-labelledby="how" className={styles.work}>
        <h2 id="how">{workHeading}</h2>
        <ul>
          {principles.map((principle) => (
            <li key={principle.title}>
              <h3>{principle.title}</h3>
              <p>{principle.line}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className={styles.aside}>{aside}</p>

      <section aria-labelledby="talk" className={styles.close}>
        <h2 id="talk">{close.heading}</h2>
        <Link className="btn btn-solid" href="/contact">
          {close.action}
        </Link>
      </section>
    </main>
  );
}
