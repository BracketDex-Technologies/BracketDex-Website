import { ContactForm } from "@/components/marketing/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import styles from "@/components/site/contact-page.module.css";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { contactDetails } from "@/lib/site";

export const metadata = buildPageMetadata("/contact");

export default function ContactPage() {
  return (
    <main className={styles.page} id="main-content">
      <JsonLd data={buildBreadcrumbJsonLd("/contact")} />
      <h1 className={styles.headline}>Tell us what slows you down.</h1>

      <div className={styles.direct}>
        <a className={styles.dial} href={contactDetails.phoneHref}>
          <span className={styles.action}>Call us</span>
          <span className={styles.value}>{contactDetails.phone}</span>
        </a>
        <a className={styles.dial} href={`mailto:${contactDetails.email}`}>
          <span className={styles.action}>Email us</span>
          <span className={styles.value}>{contactDetails.email}</span>
        </a>
      </div>

      <section aria-labelledby="write" className={styles.write}>
        <h2 id="write">Or write here</h2>
        <ContactForm className={styles.form} />
      </section>
    </main>
  );
}
