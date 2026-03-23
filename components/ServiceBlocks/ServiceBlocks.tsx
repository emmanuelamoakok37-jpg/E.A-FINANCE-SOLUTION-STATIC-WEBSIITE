import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ServiceBlocks.module.css";

const services = [
  {
    id: "financial-consulting",
    title: "Financial Consulting",
    description:
      "Diagnostic reviews of performance, capital structure, and reporting quality with board-ready outputs.",
    benefits: [
      "Scenario models tied to documented assumptions",
      "Management reporting packs with variance narratives",
      "Liquidity and covenant monitoring templates",
    ],
  },
  {
    id: "business-advisory",
    title: "Business Advisory",
    description:
      "Operating cadence design for SMEs scaling past informal finance habits into disciplined routines.",
    benefits: [
      "Cash conversion cycle visibility",
      "Role charters between founder and finance",
      "KPI sets aligned to strategy, not vanity metrics",
    ],
  },
  {
    id: "tax-assistance",
    title: "Tax & SSNIT Assistance",
    description:
      "Preparation support and documentation alignment with Ghana Revenue Authority and SSNIT (Social Security and National Insurance Trust) expectations, without aggressive structuring.",
    benefits: [
      "Filing readiness reviews and checklist handover for GRA obligations",
      "SSNIT contribution schedules, reconciliations, and filing readiness tied to payroll records",
      "Liaison scripts for GRA and SSNIT enquiries",
      "Clear escalation paths to registered tax and social security counsel when required",
    ],
  },
  {
    id: "payroll-preparation",
    title: "Payroll Preparation",
    description:
      "End-to-end payroll runs, payslips, and reconciliations so salaries, statutory deductions, and cost allocations stay accurate month to month.",
    benefits: [
      "Pay calendars, pay components, and approval workflows documented for your team",
      "GRA and SSNIT-ready summaries aligned to each pay run",
      "Variance checks between payroll, general ledger, and bank payments",
      "Handover packs for internal audit or external review when required",
    ],
  },
  {
    id: "accounting-software-setup",
    title: "Accounting Software Setup",
    description:
      "Implementation and configuration of cloud or on-premise accounting platforms so bookkeeping, approvals, and reporting match how you operate.",
    benefits: [
      "Tailored chart of accounts and cost centres aligned to your entity structure",
      "Bank feeds, invoicing, and approval rules mapped to internal controls",
      "Handover sessions and quick-reference guides for your finance users",
    ],
  },
  {
    id: "investment-guidance",
    title: "Investment Guidance",
    description:
      "Education-first conversations on risk, liquidity horizons, and suitability, especially for first-time institutional allocators.",
    benefits: [
      "Plain-language policy statements",
      "Benchmark selection with limitations spelled out",
      "Quarterly review agendas you can reuse",
    ],
  },
];

export function ServiceBlocks() {
  return (
    <section className={styles.section} aria-label="Service details">
      <div className="container">
        <div className={styles.list}>
          {services.map((s, i) => (
            <ScrollReveal key={s.title} variant="fadeUp" delayMs={(i % 3) * 90}>
              <article id={s.id} className={styles.article}>
                <div className={styles.index} aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div>
                  <h2 className={styles.title}>{s.title}</h2>
                  <p className={styles.desc}>{s.description}</p>
                  <p className={styles.benefitsTitle}>What you receive</p>
                  <ul className={styles.benefits}>
                    {s.benefits.map((b) => (
                      <li key={b}>
                        <span className={styles.marker} aria-hidden />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
