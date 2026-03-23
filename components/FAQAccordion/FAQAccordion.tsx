"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./FAQAccordion.module.css";

const faqs = [
  {
    q: "Do you provide regulated investment or insurance products?",
    a: "We provide guidance and education. Product distribution is referred to licensed institutions when it falls outside our authorised scope.",
  },
  {
    q: "How do you price engagements?",
    a: "We confirm scope, milestones, and fees in a written letter before substantive work. Variations are documented, not implied.",
  },
  {
    q: "Can you represent us before the Ghana Revenue Authority or SSNIT?",
    a: "We assist with documentation and preparation for GRA matters and with SSNIT (Social Security and National Insurance Trust) contribution schedules, reconciliations, and filing readiness tied to payroll. Formal representation before GRA or SSNIT is handled alongside registered counsel when required.",
  },
  {
    q: "What industries do you cover?",
    a: "We are sector-agnostic with depth in logistics, professional services, family holdings, and financial services support functions.",
  },
  {
    q: "How quickly can you start?",
    a: "After conflict checks and scope sign-off, most diagnostics begin within two weeks. Complex mandates may require longer mobilisation.",
  },
  {
    q: "Is my information kept confidential?",
    a: "Yes. We apply need-to-know access, secure file handling, and contractual confidentiality terms on every mandate.",
  },
];

export function FAQAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className={styles.section} aria-labelledby="faq-title">
      <div className="container">
        <ScrollReveal variant="fadeUp">
          <h2 id="faq-title" className={styles.title}>
            Frequently asked questions
          </h2>
        </ScrollReveal>
        <div className={styles.list}>
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <ScrollReveal key={item.q} variant="fadeUp" delayMs={(i % 4) * 70}>
                <div className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}>
                  <button
                    type="button"
                    className={styles.trigger}
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <span className={styles.icon} aria-hidden>
                      <svg width="12" height="12" viewBox="0 0 24 24">
                        <path fill="currentColor" d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7z" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`${styles.panelGrid} ${isOpen ? styles.panelOpen : ""}`}
                  >
                    <div className={styles.panelInner}>
                      <p className={styles.answer}>{item.a}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
