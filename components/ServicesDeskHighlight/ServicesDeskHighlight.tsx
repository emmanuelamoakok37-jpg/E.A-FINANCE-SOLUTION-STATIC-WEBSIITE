import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ServicesDeskHighlight.module.css";

export function ServicesDeskHighlight() {
  return (
    <section className={styles.section} aria-labelledby="services-desk-title">
      <div className="container">
        <div className={styles.grid}>
          <ScrollReveal variant="fadeLeft">
            <div className={styles.copy}>
              <p className={styles.kicker}>How we work</p>
              <h2 id="services-desk-title" className={styles.title}>
                Evidence-led files, not slide-deck fiction.
              </h2>
              <p className={styles.body}>
                Whether we are supporting an audit trail, a management report, or
                a regulatory submission, the underlying principle is the same:
                defensible numbers, reconciled sources, and narratives that
                match the data. The desk you see here is the texture of that
                work—charts, statements, and instruments laid out for scrutiny,
                not decoration.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="fadeRight" delayMs={100}>
            <figure className={styles.figure}>
              <span className={styles.tag}>Audit-ready mindset</span>
              <Image
                className={styles.image}
                src="/images/services-desk.png"
                alt="Top-down view of financial statements, charts, calculator, magnifying glass, and notebooks arranged on a wooden desk."
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                priority
              />
            </figure>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
