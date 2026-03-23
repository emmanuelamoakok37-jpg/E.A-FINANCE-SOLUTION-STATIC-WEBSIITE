import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./PageHeader.module.css";

type PageHeaderProps = {
  kicker?: string;
  title: string;
  subtitle?: string;
};

export function PageHeader({ kicker, title, subtitle }: PageHeaderProps) {
  return (
    <header className={styles.wrap}>
      <div className="container">
        <ScrollReveal variant="fadeUp">
          <div>
            {kicker ? <p className={styles.kicker}>{kicker}</p> : null}
            <h1 className={styles.title}>{title}</h1>
            {subtitle ? <p className={styles.sub}>{subtitle}</p> : null}
          </div>
        </ScrollReveal>
      </div>
    </header>
  );
}
