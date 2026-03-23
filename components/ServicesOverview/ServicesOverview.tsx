import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ServicesOverview.module.css";

const items = [
  {
    title: "Financial Consulting",
    body: "Structured reviews, scenario planning, and board-ready summaries grounded in Ghana market realities.",
  },
  {
    title: "Business Advisory",
    body: "Operating models, cash discipline, and governance hygiene for SMEs scaling with confidence.",
  },
  {
    title: "Tax & SSNIT Assistance",
    body: "GRA- and SSNIT-aligned documentation, contribution schedules, and filing readiness without aggressive positions.",
  },
  {
    title: "Payroll Preparation",
    body: "Pay runs, payslips, and reconciliations with statutory deductions tied cleanly to your books.",
  },
  {
    title: "Accounting Software Setup",
    body: "Chart of accounts, workflows, and user roles configured so your team posts cleanly from day one.",
  },
  {
    title: "Investment Guidance",
    body: "Education-first conversations on risk, liquidity, and suitability, not product hype.",
  },
];

export function ServicesOverview() {
  return (
    <section className={styles.section} aria-labelledby="services-overview-title">
      <div className="container">
        <div className={styles.header}>
          <ScrollReveal variant="fadeLeft">
            <h2 id="services-overview-title" className={styles.title}>
              Advisory that respects regulation and your time.
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="fadeRight" delayMs={80}>
            <p className={styles.lead}>
              We work with founders, finance leads, and family offices who need
              steady judgment, clear documentation, and pragmatic next steps.
            </p>
          </ScrollReveal>
        </div>
        <div className={styles.grid}>
          {items.map((item, i) => (
            <ScrollReveal key={item.title} variant="scale" delayMs={i * 120}>
              <article className={styles.card}>
                <span className={styles.cardIndex}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.body}</p>
                <Link href="/services" className={styles.cardLink}>
                  Details
                  <span aria-hidden>→</span>
                </Link>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
