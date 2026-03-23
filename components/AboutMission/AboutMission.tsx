import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./AboutMission.module.css";

export function AboutMission() {
  return (
    <section className={styles.section} aria-labelledby="mission-title">
      <div className="container">
        <div className={styles.grid}>
          <ScrollReveal variant="fadeUp" delayMs={0}>
            <article className={styles.card}>
              <p className={styles.label}>Mission</p>
              <h2 id="mission-title" className={styles.title}>
                Judgment you can brief a regulator with.
              </h2>
              <p className={styles.body}>
                Equip leaders with financial insight, documentation, and
                processes that remain defensible under scrutiny in Ghana and in
                front of international partners.
              </p>
            </article>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delayMs={120}>
            <article className={styles.card}>
              <p className={styles.label}>Vision</p>
              <h2 className={styles.title}>Trusted finance partner for the real economy.</h2>
              <p className={styles.body}>
                Become the reference advisory practice for operators who value
                precision over promotion, and long-term relationships over
                transactional wins.
              </p>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
