import Link from "next/link";
import { CopyrightYear } from "@/components/CopyrightYear/CopyrightYear";
import { SITE_SLOGAN } from "@/lib/brand";
import styles from "./Footer.module.css";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/compliance", label: "Compliance" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brandBlock}>
            <p className={styles.brandName}>E.A. Finance Solutions</p>
            <p className={styles.tagline}>{SITE_SLOGAN}</p>
            <p className={styles.taglineSecondary}>
              Financial advisory and support for individuals, SMEs, and
              corporate clients in Ghana.
            </p>
            <p className={styles.disclaimer}>
              E.A. Finance Solutions operates in accordance with applicable
              financial regulations in Ghana and adheres to all compliance and
              reporting standards required by law.
            </p>
          </div>
          <div>
            <p className={styles.columnTitle}>Explore</p>
            <ul className={styles.list}>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={styles.columnTitle}>Contact</p>
            <p className={styles.contactLine}>
              <a href="mailto:info@eafinancesolutions.com">
                info@eafinancesolutions.com
              </a>
            </p>
            <p className={styles.contactLine}>
              <a href="tel:+233302000000">+233 302 000 000</a>
            </p>
            <p className={styles.contactLine}>Accra, Ghana</p>
            <div className={styles.socialRow}>
              <a
                href="https://www.linkedin.com"
                className={styles.social}
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path
                    fill="currentColor"
                    d="M6.5 8.8V21H2.6V8.8h3.9ZM4.5 3.3a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm15.7 7.7c-2.5 0-4.1 1.4-4.7 2.4h-.1V8.8H11v12.2h3.7v-6.1c0-1.6.3-3.1 2.2-3.1 1.9 0 2 1.8 2 3.2V21H21v-7.5c0-3.2-.7-5.5-4.8-5.5Z"
                  />
                </svg>
              </a>
              <a
                href="https://www.x.com"
                className={styles.social}
                aria-label="X"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path
                    fill="currentColor"
                    d="M18.2 3H21l-6.9 7.9L22 21h-6.3l-4.9-6.4L5.5 21H2.2l7.4-8.5L2 3h6.5l4.4 5.8L18.2 3Z"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className={styles.bottom}>
          <div className={styles.badgeRow}>
            <span className={styles.badge}>Ghana regulatory alignment</span>
            <span className={styles.badge}>Privacy-first intake</span>
            <span className={styles.badge}>AML / KYC aware</span>
          </div>
          <p>
            &copy; <CopyrightYear /> E.A. Finance Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
