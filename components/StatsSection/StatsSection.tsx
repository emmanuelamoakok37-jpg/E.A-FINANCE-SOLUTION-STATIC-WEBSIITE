"use client";

import revealStyles from "@/components/ScrollReveal/ScrollReveal.module.css";
import { useCountUp } from "@/hooks/useCountUp";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./StatsSection.module.css";

function StatCard({
  end,
  suffix,
  label,
  delayMs,
}: {
  end: number;
  suffix: string;
  label: string;
  delayMs: number;
}) {
  const { ref, visible } = useScrollReveal({ threshold: 0.35 });
  const value = useCountUp(end, visible);

  return (
    <div
      ref={ref}
      className={`${revealStyles.reveal} ${revealStyles.fadeUp} ${visible ? revealStyles.visible : ""} ${styles.stat}`.trim()}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      <p className={styles.value}>
        {value}
        {suffix}
      </p>
      <p className={styles.label}>{label}</p>
    </div>
  );
}

export function StatsSection() {
  return (
    <section className={styles.section} aria-labelledby="stats-title">
      <div className={`container ${styles.inner}`}>
        <RevealHeader />
        <div className={styles.grid}>
          <StatCard
            end={120}
            suffix="+"
            label="Mandates and retainers completed across SMEs and corporates."
            delayMs={0}
          />
          <StatCard
            end={15}
            suffix="+"
            label="Years of collective experience on the core team."
            delayMs={110}
          />
          <StatCard
            end={98}
            suffix="%"
            label="Clients who cite clarity of reporting as a primary outcome."
            delayMs={220}
          />
        </div>
      </div>
    </section>
  );
}

function RevealHeader() {
  const { ref, visible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`${revealStyles.reveal} ${revealStyles.blur} ${visible ? revealStyles.visible : ""} ${styles.top}`.trim()}
    >
      <p className={styles.kicker}>Evidence of depth</p>
      <h2 id="stats-title" className={styles.title}>
        Numbers we stand behind, without theatrics.
      </h2>
    </div>
  );
}
