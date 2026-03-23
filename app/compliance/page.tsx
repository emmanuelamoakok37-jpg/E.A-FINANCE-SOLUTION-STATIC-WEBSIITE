import { PageHeader } from "@/components/PageHeader/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import type { Metadata } from "next";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Compliance and policies",
  description:
    "Compliance statement, privacy, AML and KYC principles, and risk disclosures for E.A. Finance Solutions.",
  openGraph: {
    title: "Compliance | E.A. Finance Solutions",
    description:
      "How we align with Ghana financial regulations and protect client information.",
    url: "/compliance",
  },
};

export default function CompliancePage() {
  return (
    <>
      <PageHeader
        kicker="Governance"
        title="Compliance, privacy, and plain-spoken risk."
        subtitle="Documentation you can share with counsel, auditors, and regulators without rewrites."
      />
      <section className={styles.section}>
        <div className="container">
          <ScrollReveal variant="fadeUp">
            <div className={styles.innerWide}>
              <h2 className={styles.h2}>Compliance statement</h2>
              <p className={styles.p}>
                E.A. Finance Solutions operates in accordance with applicable
                financial regulations in Ghana and adheres to compliance and
                reporting standards required by law. We monitor updates from the
                Bank of Ghana, Securities and Exchange Commission, National
                Insurance Commission, Ghana Revenue Authority, and SSNIT (Social
                Security and National Insurance Trust), among others,
                when structuring client work.
              </p>
              <p className={styles.p}>
                We do not perform licensed activities outside our authorised
                scope. Where a mandate requires a regulated intermediary, we
                document the hand-off and cooperate with your appointed
                professionals.
              </p>
              <ul className={styles.list}>
                <li>Engagement letters describe deliverables and limitations.</li>
                <li>Files are organised for traceability and review.</li>
                <li>Conflicts of interest are surfaced before acceptance.</li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className="container">
          <ScrollReveal variant="fadeUp" delayMs={60}>
            <div className={styles.inner}>
              <h2 className={styles.h2}>Data protection and privacy</h2>
              <p className={styles.p}>
                We collect only the information required to respond to enquiries
                or execute a signed mandate. Data is stored with access
                controls appropriate to sensitivity. We do not sell personal
                data. Marketing communications require explicit opt-in.
              </p>
              <p className={styles.p}>
                You may request access, correction, or deletion of personal data
                we hold, subject to legal retention obligations. We will confirm
                timelines and any constraints in writing.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.section}>
        <div className="container">
          <ScrollReveal variant="fadeUp" delayMs={40}>
            <div className={styles.inner}>
              <h2 className={styles.h2}>AML and KYC principles</h2>
              <p className={styles.p}>
                We apply risk-based know-your-customer checks for engagements
                that warrant them, including verification of identity,
                beneficial ownership where relevant, and screening against
                sanctions lists commensurate with exposure.
              </p>
              <p className={styles.p}>
                Suspicious activity is escalated according to internal policy
                and, where required, to the Financial Intelligence Centre and
                other competent authorities. We do not facilitate transactions
                intended to conceal illicit origin or purpose.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className="container">
          <ScrollReveal variant="fadeUp" delayMs={40}>
            <div className={styles.inner}>
              <h2 className={styles.h2}>Risk disclosure</h2>
              <p className={styles.p}>
                Financial decisions carry inherent risk. Past performance of
                strategies, benchmarks, or comparables is not a reliable
                indicator of future results. Our materials highlight
                assumptions and sensitivities; they are not personal
                recommendations unless expressly stated and documented as such.
              </p>
              <p className={styles.p}>
                You should consult independent legal, tax, and investment
                advisers before acting on information that affects your legal
                obligations or risk exposure.
              </p>
              <div className={styles.callout}>
                <p className={styles.calloutTitle}>Visible assurance</p>
                <p className={styles.calloutBody}>
                  E.A. Finance Solutions operates in accordance with applicable
                  financial regulations in Ghana and adheres to all compliance
                  and reporting standards required by law.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
