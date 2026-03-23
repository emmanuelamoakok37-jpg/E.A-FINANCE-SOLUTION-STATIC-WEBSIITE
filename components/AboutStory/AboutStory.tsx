import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./AboutStory.module.css";

export function AboutStory() {
  return (
    <section className={styles.section} aria-labelledby="about-story-title">
      <div className="container">
        <div className={styles.grid}>
          <ScrollReveal variant="fadeLeft">
            <figure className={styles.figure}>
              <Image
                className={styles.image}
                src="/images/advisory-professional.png"
                alt="Financial professional reviewing notes and figures at a desk with a calculator and spreadsheet on screen in a modern office."
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                priority
              />
              <figcaption className={styles.caption}>
                Field-led advisory: documentation, calculation, and review in
                real client contexts.
              </figcaption>
            </figure>
          </ScrollReveal>
          <ScrollReveal variant="fadeRight" delayMs={90}>
            <div>
              <h2 id="about-story-title" className={styles.title}>
                A practice shaped by Ghana&apos;s commercial rhythm.
              </h2>
              <p className={styles.lead}>
                E.A. Finance Solutions began as a response to recurring gaps we
                saw between ambitious operators and the quality of financial
                judgment available to them.
              </p>
              <div className={styles.body}>
                <p>
                  Our engagements are built around disciplined diagnostics,
                  plain-language reporting, and a respect for the regulatory
                  obligations that govern financial work in Ghana. We serve
                  founders tightening their first finance function, SMEs
                  professionalising for growth, and corporate teams needing an
                  external eye that will not shortcut compliance.
                </p>
                <p>
                  We do not market speculative returns or guaranteed outcomes.
                  We document assumptions, stress-test scenarios, and align
                  recommendations to the risk appetite you define.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
