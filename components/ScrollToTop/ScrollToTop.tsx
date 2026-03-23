"use client";

import { useEffect, useState } from "react";
import styles from "./ScrollToTop.module.css";

export function ScrollToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`${styles.btn} ${show ? styles.visible : ""}`}
      aria-label="Scroll to top"
      onClick={() =>
        window.scrollTo({ top: 0, behavior: "smooth" })
      }
    >
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden>
        <path
          fill="currentColor"
          d="M12 5.5 4 13.5l1.4 1.4L11 9.3V22h2V9.3l5.6 5.6L20 13.5z"
        />
      </svg>
    </button>
  );
}
