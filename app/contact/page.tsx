import { ContactForm } from "@/components/ContactForm/ContactForm";
import { FAQAccordion } from "@/components/FAQAccordion/FAQAccordion";
import { PageHeader } from "@/components/PageHeader/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact E.A. Finance Solutions in Accra, Ghana for consultations and enquiries.",
  openGraph: {
    title: "Contact | E.A. Finance Solutions",
    description: "Reach our team by form, phone, email, or WhatsApp.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Speak with a principal, not a queue."
        subtitle="Share context in the form or message us directly. We reply during business hours in Ghana."
      />
      <section className={styles.section}>
        <div className="container">
          <div className={styles.grid}>
            <ScrollReveal variant="fadeLeft">
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>Send a message</h2>
                <ContactForm />
              </div>
            </ScrollReveal>
            <ScrollReveal variant="fadeRight" delayMs={80}>
              <div className={styles.card}>
                <h2 className={styles.cardTitle}>Office and channels</h2>
                <div className={styles.block}>
                  <p className={styles.blockTitle}>Location</p>
                  <p className={styles.blockBody}>
                    Ridge Tower, 8th Floor
                    <br />
                    Independence Avenue
                    <br />
                    Accra, Ghana
                  </p>
                </div>
                <div className={styles.block}>
                  <p className={styles.blockTitle}>Phone</p>
                  <p className={styles.blockBody}>
                    <a href="tel:+233302000000">+233 302 000 000</a>
                  </p>
                </div>
                <div className={styles.block}>
                  <p className={styles.blockTitle}>Email</p>
                  <p className={styles.blockBody}>
                    <a href="mailto:info@eafinancesolutions.com">
                      info@eafinancesolutions.com
                    </a>
                  </p>
                </div>
                <div className={styles.map}>
                  <iframe
                    title="Map of Accra, Ghana office vicinity"
                    src="https://www.google.com/maps?q=5.6037,-0.1870&z=13&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
      <FAQAccordion />
    </>
  );
}
