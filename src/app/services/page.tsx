import Link from "next/link";

import { JsonLd } from "@/components/seo/json-ld";
import { ServiceIndex } from "@/components/site/service-index";
import styles from "@/components/site/services-page.module.css";
import { servicesPage } from "@/content/services-page";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/services");

const { headline, needHeading, buildHeading, services, also, close } = servicesPage;

export default function ServicesPage() {
  return (
    <main className={styles.page} id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd("/services")} />
      <h1 className={styles.headline}>{headline}</h1>

      <div className={styles.body}>
        <ServiceIndex items={services} />
        <div>
          {services.map((service) => (
            <section aria-labelledby={`${service.id}-name`} className={styles.chapter} id={service.id} key={service.id}>
              <h2 id={`${service.id}-name`}>{service.name}</h2>
              <div className={styles.lists}>
                <div>
                  <h3>{needHeading}</h3>
                  <ul>
                    {service.need.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>{buildHeading}</h3>
                  <ul>
                    {service.build.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section aria-labelledby="also" className={styles.also}>
        <h2 id="also">{also.heading}</h2>
        <div>
          {also.items.map((item) => (
            <div key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.line}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="which" className={styles.close}>
        <h2 id="which">{close.heading}</h2>
        <Link className="btn btn-solid" href="/contact">
          {close.action}
        </Link>
      </section>
    </main>
  );
}
