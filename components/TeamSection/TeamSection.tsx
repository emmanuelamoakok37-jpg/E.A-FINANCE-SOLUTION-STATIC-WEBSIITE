import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./TeamSection.module.css";

const team = [
  {
    initials: "EA",
    name: "Emmanuel Asante",
    role: "Managing Principal",
    bio: "Former corporate finance lead with a focus on governance, reporting, and regulated-sector engagements across West Africa.",
  },
  {
    initials: "KA",
    name: "Kofi Adom",
    role: "Head of Advisory",
    bio: "Specialises in SME operating models, management reporting design, and GRA- and SSNIT-aligned tax and payroll documentation reviews.",
  },
  {
    initials: "MN",
    name: "Maame Nyarko",
    role: "Compliance Counsel Liaison",
    bio: "Coordinates external counsel on licensing questions, AML policy alignment, and client onboarding standards.",
  },
];

export function TeamSection() {
  return (
    <section className={styles.section} aria-labelledby="team-title">
      <div className="container">
        <ScrollReveal variant="fadeUp">
          <h2 id="team-title" className={styles.title}>
            Leadership you will meet on day one.
          </h2>
          <p className={styles.sub}>
            A compact senior team keeps continuity high and hand-offs low. We
            expand with vetted associates when mandates require deeper bench
            strength.
          </p>
        </ScrollReveal>
        <div className={styles.grid}>
          {team.map((m, i) => (
            <ScrollReveal key={m.name} variant="scale" delayMs={i * 110}>
              <article className={styles.card}>
                <div className={styles.avatar} aria-hidden>
                  {m.initials}
                </div>
                <div>
                  <h3 className={styles.name}>{m.name}</h3>
                  <p className={styles.role}>{m.role}</p>
                </div>
                <p className={styles.bio}>{m.bio}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
