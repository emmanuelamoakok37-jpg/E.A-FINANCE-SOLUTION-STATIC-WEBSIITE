import Link from "next/link";
import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested could not be found.",
};

export default function NotFound() {
  return (
    <div className={styles.wrap}>
      <div className="container">
        <ScrollReveal variant="fadeUp">
          <p className={styles.code}>404</p>
          <h1 className={styles.title}>This page is not on the ledger.</h1>
          <p className={styles.body}>
            The address may have changed or the link may be outdated. Use the
            navigation to continue.
          </p>
          <Link href="/" className={styles.link}>
            Return home
          </Link>
        </ScrollReveal>
      </div>
    </div>
  );
}
