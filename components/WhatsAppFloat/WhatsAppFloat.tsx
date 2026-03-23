"use client";

import styles from "./WhatsAppFloat.module.css";

const WHATSAPP_URL =
  "https://wa.me/233240000000?text=Hello%20E.A.%20Finance%20Solutions%2C%20I%20would%20like%20to%20inquire%20about%20your%20services.";

export function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      className={styles.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden>
        <path
          fill="currentColor"
          d="M20.5 11.4A8.5 8.5 0 0 0 4.8 19L3 23l4.2-1.7a8.4 8.4 0 0 0 4.5 1.3h.4a8.5 8.5 0 0 0 5.4-15.2ZM12 20.2h-.3a7 7 0 0 1-3.6-1l-.3-.2-2 .8.7-2-.2-.3a7 7 0 1 1 5.7 2.7Zm3.9-5.3c-.2-.1-1.2-.6-1.4-.7s-.3-.1-.5.1-.6.7-.7.8-.3.2-.5.1-1-.4-1.9-1.2a7.1 7.1 0 0 1-1.3-1.6c-.1-.3 0-.5.1-.6l.3-.3.1-.5c0-.2 0-.3-.1-.4s-.5-1.2-.7-1.6-.3-.4-.5-.4h-.4a.9.9 0 0 0-.6.3 2 2 0 0 0-.6 1.4 3.5 3.5 0 0 0 .8 1.9 8 8 0 0 0 3 2.8 10.4 10.4 0 0 0 1 .4 2.4 2.4 0 0 0 1.1.1 1.8 1.8 0 0 0 1.2-.6 1.4 1.4 0 0 0 .3-.8c0-.3 0-.5-.2-.6Z"
        />
      </svg>
      <span className={styles.label}>WhatsApp</span>
    </a>
  );
}
