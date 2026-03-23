"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./TestimonialsSection.module.css";

const items = [
  {
    quote:
      "They reframed our cash reporting so our board could make decisions in one sitting. The work was meticulous and regulator-aware.",
    name: "Kwame A.",
    role: "CFO, logistics SME, Tema",
    note: "Engagement included monthly management reporting and GRA- and SSNIT-aligned tax and payroll readiness.",
  },
  {
    quote:
      "No theatrical forecasts, just grounded scenarios and clean documentation we could hand to our auditors without rework.",
    name: "Ama S.",
    role: "Managing Director, professional services firm",
    note: "Advisory covered governance hygiene and working capital discipline.",
  },
  {
    quote:
      "The team respected our pace, explained trade-offs plainly, and kept everything within the compliance guardrails we required.",
    name: "Daniel O.",
    role: "Family office representative, Accra",
    note: "Mandate focused on investment education and portfolio reporting structure.",
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const last = items.length - 1;

  const prev = () => setIndex((i) => (i === 0 ? last : i - 1));
  const next = () => setIndex((i) => (i === last ? 0 : i + 1));

  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className="container">
        <ScrollReveal variant="fadeUp">
          <div className={styles.head}>
            <h2 id="testimonials-title" className={styles.title}>
              What clients say after the first ninety days.
            </h2>
            <div className={styles.controls}>
              <button
                type="button"
                className={styles.navBtn}
                aria-label="Previous testimonial"
                onClick={prev}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
                  <path fill="currentColor" d="M15.5 19 8 12l7.5-7L17 6.5 10.8 12 17 17.5z" />
                </svg>
              </button>
              <button
                type="button"
                className={styles.navBtn}
                aria-label="Next testimonial"
                onClick={next}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden>
                  <path fill="currentColor" d="M8.5 19 16 12 8.5 5 7 6.5 13.2 12 7 17.5z" />
                </svg>
              </button>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="scale" delayMs={80}>
          <div className={styles.window}>
            <div
              className={styles.track}
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {items.map((t) => (
                <article key={t.name} className={styles.slide} aria-hidden={false}>
                  <div>
                    <p className={styles.quote}>{t.quote}”</p>
                    <p className={styles.metaName}>{t.name}</p>
                    <p className={styles.metaRole}>{t.role}</p>
                  </div>
                  <aside className={styles.side}>
                    <p className={styles.sideLabel}>Engagement focus</p>
                    <p className={styles.sideText}>{t.note}</p>
                  </aside>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <div className={styles.dots} role="tablist" aria-label="Testimonial slides">
          {items.map((_, i) => (
            <button
              key={String(i)}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show testimonial ${i + 1}`}
              className={`${styles.dot} ${i === index ? styles.dotActive : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
