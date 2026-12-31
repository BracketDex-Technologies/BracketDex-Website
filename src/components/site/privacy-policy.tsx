import { contactDetails } from "@/lib/site";

const sections = [
  ["Information we process", "Our contact form validates your name, email, optional phone number, optional company name, and message on the website server, then submits those details from your browser to our email delivery provider, Web3Forms, so we can receive your enquiry. Technical details, including your IP address, may be processed to deliver the site and prevent abuse."],
  ["How we use it", "We use enquiries to respond to your questions and discuss your project. The form validates your entries without saving them to an enquiry database. Messages you send are kept as email correspondence for the enquiry, any resulting work, and applicable record-keeping needs."],
  ["Cookies and external services", "When configured, optional Google Analytics loads only after you accept analytics cookies. It helps us understand page visits, including visits to our enquiry confirmation page. Your choice is saved in your browser; use Cookie settings to change it. Hosting, Web3Forms, and email providers process information to operate their services. External websites have their own privacy policies."],
  ["Your choices", "You can ask about information you have shared or request a correction or deletion. We may need to verify your identity; applicable legal requirements may affect what we can delete. Please avoid sending passwords or sensitive information."],
];

export function PrivacyPolicy() {
  return (
    <article aria-labelledby="privacy-title" className="mx-auto max-w-3xl">
      <h1 className="text-[clamp(2.5rem,6vw,5rem)]" id="privacy-title">
        Privacy Policy.
      </h1>
      <p className="mt-6 text-lg">How BracketDex Technologies handles information shared through this website.</p>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: 31 December 2026</p>
      {sections.map(([title, description]) => (
        <section className="mt-12" key={title}>
          <h2 className="text-2xl">{title}</h2>
          <p className="mt-3 leading-7">{description}</p>
        </section>
      ))}
      <section className="mt-12 space-y-3 leading-7">
        <h2 className="text-2xl">Contact us</h2>
        <p>
          For privacy requests, email{" "}
          <a className="link" href={`mailto:${contactDetails.email}`}>
            {contactDetails.email}
          </a>
          .
        </p>
        <p>BracketDex Technologies · {contactDetails.location}</p>
        <p>We update this policy when our practices change and show the revision date above.</p>
      </section>
    </article>
  );
}
