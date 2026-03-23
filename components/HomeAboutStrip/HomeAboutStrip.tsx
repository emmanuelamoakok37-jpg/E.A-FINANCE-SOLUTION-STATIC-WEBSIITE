import Link from "next/link";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./HomeAboutStrip.module.css";

const bullets = [
  "Documented processes with audit-friendly trails.",
  "Transparent scopes, fees, and engagement letters.",
  "Compliance-first posture across advisory touchpoints.",
];

export function HomeAboutStrip() {
  return (
    <section className={styles.section} aria-labelledby="home-about-title">
      <div className="container">
        <div className={styles.layout}>
          <ScrollReveal variant="fadeLeft">
            <div className={styles.rail}>
              <p className={styles.label}>Credibility</p>
              <h2 id="home-about-title" className={styles.title}>
                Built for Ghana&apos;s regulatory context.
              </h2>
              <Link href="/about" className={styles.link}>
                Read our story
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="fadeUp" delayMs={100}>
            <div>
              <p className={styles.body}>
                E.A. Finance Solutions partners with clients who expect
                precision, discretion, and straight answers. We emphasize
                integrity, compliance, and transparency in every mandate, from
                short diagnostic reviews to longer advisory relationships.
              </p>
              <ul className={styles.list}>
                {bullets.map((t) => (
                  <li key={t}>
                    <span className={styles.dot} aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
