"use client";

import Link from "next/link";
import { useConsultation } from "@/components/ConsultationModal/ConsultationContext";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./HomeCTA.module.css";

export function HomeCTA() {
  const { openConsultation } = useConsultation();

  return (
    <section className={styles.section} aria-labelledby="home-cta-title">
      <div className="container">
        <ScrollReveal variant="fadeUp">
          <div className={styles.banner}>
            <div className={styles.inner}>
              <div>
                <h2 id="home-cta-title" className={styles.title}>
                  Ready for a disciplined second opinion?
                </h2>
                <p className={styles.body}>
                  Tell us what you are trying to solve. We will confirm fit,
                  outline scope, and propose a realistic timeline before any
                  commitment.
                </p>
              </div>
              <div className={styles.actions}>
                <button type="button" className={styles.primary} onClick={openConsultation}>
                  Book consultation
                </button>
                <Link href="/contact" className={styles.secondary}>
                  Contact the team
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
