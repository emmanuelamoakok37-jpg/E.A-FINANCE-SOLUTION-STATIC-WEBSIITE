import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./AboutValues.module.css";

const values = [
  {
    title: "Integrity",
    body: "We decline engagements where independence or disclosure standards would be compromised.",
  },
  {
    title: "Compliance",
    body: "We map work to applicable Ghanaian law, sector guidance, and reporting obligations from day one.",
  },
  {
    title: "Transparency",
    body: "Fees, deliverables, and limitations are confirmed in writing before material work begins.",
  },
];

export function AboutValues() {
  return (
    <section className={styles.section} aria-labelledby="values-title">
      <div className="container">
        <ScrollReveal variant="blur">
          <h2 id="values-title" className={styles.title}>
            Core values that govern every file we open.
          </h2>
        </ScrollReveal>
        <div className={styles.grid}>
          {values.map((v, i) => (
            <ScrollReveal key={v.title} variant="fadeUp" delayMs={i * 100}>
              <article className={styles.item}>
                <h3 className={styles.itemTitle}>{v.title}</h3>
                <p className={styles.itemBody}>{v.body}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal variant="fadeUp" delayMs={120}>
          <div className={styles.compliance}>
            <h3 className={styles.complianceTitle}>Regulatory alignment</h3>
            <p className={styles.complianceBody}>
              E.A. Finance Solutions structures its advisory practice to respect
              the Bank of Ghana, Securities and Exchange Commission, National
              Insurance Commission, Ghana Revenue Authority, and SSNIT
              (Social Security and National Insurance Trust) frameworks
              where relevant to client engagements. We do not provide licensed
              services outside our authorised scope and will refer specialised
              matters to appropriate regulated professionals when required.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
